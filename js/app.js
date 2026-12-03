/*!
 * Plan de Cuentas · interfaz
 * Depende de core.js y templates.js. Sin frameworks ni dependencias externas.
 */
(function () {
  "use strict";

  var C = window.CoaCore;
  var T = window.CoaTemplates;
  var STORAGE_KEY = "coa-editor.v1";
  var APP_VERSION = "1.0.0";

  var $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  var state = {
    store: null,
    ui: {
      query: "",
      selectedId: null,
      expanded: new Set(),
      accountMode: "new",
      editingAccountId: null,
      metaPlanId: null,
      importParsed: null,
      confirmSettled: false,
    },
  };

  var storageOk = true;
  var saveTimer = null;
  var toastTimer = 0;

  var SOURCE_LABELS = {
    "json-editor": "Respaldo del editor",
    "json-chart": "Chart JSON de ERPNext",
    "json-array": "Lista JSON de cuentas",
    "csv-coa": "CSV Chart of Accounts Importer",
    "csv-accounts": "Exportación de cuentas ERPNext",
  };

  var ROOT_COLORS = {
    Asset: "var(--asset)",
    Liability: "var(--liability)",
    Equity: "var(--equity)",
    Income: "var(--income)",
    Expense: "var(--expense)",
  };

  var dateFmt = new Intl.DateTimeFormat("es", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  var dateTimeFmt = new Intl.DateTimeFormat("es", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function icon(name, className) {
    return '<svg class="icon ' + (className || "") + '" aria-hidden="true" focusable="false"><use href="#i-' +
      name + '"></use></svg>';
  }

  function fold(value) {
    return String(value == null ? "" : value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function highlight(value, query) {
    var safe = esc(value);
    if (!query) return safe;
    var needle = String(value);
    var index = fold(needle).indexOf(fold(query));
    if (index === -1) return safe;
    var before = esc(needle.slice(0, index));
    var match = esc(needle.slice(index, index + query.length));
    var after = esc(needle.slice(index + query.length));
    return before + "<mark>" + match + "</mark>" + after;
  }

  function field(form, name) {
    return form.elements[name];
  }

  function fieldValue(form, name) {
    var element = form.elements[name];
    return element ? element.value : "";
  }

  function fieldChecked(form, name) {
    var element = form.elements[name];
    return !!(element && element.checked);
  }

  function showModal(id) {
    var dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }

  function closeModal(id) {
    var dialog = document.getElementById(id);
    if (dialog && dialog.open) dialog.close();
  }

  function setError(element, message) {
    if (!element) return;
    if (!message) {
      element.hidden = true;
      element.textContent = "";
      return;
    }
    element.textContent = message;
    element.hidden = false;
  }

  function toast(message, type) {
    var wrap = $("#toasts");
    var el = document.createElement("div");
    el.className = "toast " + (type || "success");
    var iconName = type === "error" ? "alert-circle" : type === "info" ? "info" : "check";
    el.innerHTML = icon(iconName) + "<span></span>";
    el.querySelector("span").textContent = message;
    wrap.appendChild(el);
    while (wrap.children.length > 3) {
      wrap.removeChild(wrap.firstElementChild);
    }
    window.setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      el.style.transition = "opacity .2s ease, transform .2s ease";
      window.setTimeout(function () { el.remove(); }, 220);
    }, 4600);
  }

  function formatDate(iso) {
    if (!iso) return "—";
    var date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "—";
    return dateFmt.format(date);
  }

  function formatDateTime(iso) {
    if (!iso) return "—";
    var date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "—";
    return dateTimeFmt.format(date);
  }

  function formatRelative(iso) {
    if (!iso) return "sin fecha";
    var date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "sin fecha";
    var diff = Date.now() - date.getTime();
    if (diff < 45000) return "hace un momento";
    if (diff < 3600000) return "hace " + Math.max(1, Math.floor(diff / 60000)) + " min";
    if (diff < 86400000) return "hace " + Math.max(1, Math.floor(diff / 3600000)) + " h";
    return "el " + formatDate(iso);
  }

  function initials(name) {
    var parts = String(name || "").trim().split(/[\s\-_/]+/).filter(function (part) {
      return part && !/^\d+$/.test(part);
    });
    if (!parts.length) return "PC";
    return (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : "")).toUpperCase();
  }

  function currencyName(code) {
    try {
      return new Intl.DisplayNames(["es"], { type: "currency" }).of(code);
    } catch (error) {
      return code;
    }
  }

  function fileName(plan, suffix, extension) {
    var date = new Date().toISOString().slice(0, 10);
    return C.slugify(plan.name) + "-" + date + (suffix ? "-" + suffix : "") + "." + extension;
  }

  function download(content, name, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
  }

  function activePlan() {
    if (!state.store) return null;
    return state.store.plans.find(function (plan) { return plan.id === state.store.activeId; }) || null;
  }

  function planIndex(planId) {
    return state.store.plans.findIndex(function (plan) { return plan.id === planId; });
  }

  function statsText(stats) {
    return stats.total + " cuenta" + (stats.total === 1 ? "" : "s");
  }

  /* ------------------------------------------------------------------ */
  /* Almacenamiento                                                      */
  /* ------------------------------------------------------------------ */

  function emptyStore() {
    return { version: 1, activeId: null, plans: [] };
  }

  function loadStore() {
    var raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyStore();
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.plans)) throw new Error("Estructura inválida");
      parsed.plans = parsed.plans.filter(function (plan) {
        return plan && typeof plan.id === "string" && Array.isArray(plan.accounts);
      });
      parsed.plans.forEach(function (plan) {
        if (!plan.name) plan.name = "Plan de Cuentas";
        if (!plan.currency) plan.currency = "";
        if (!plan.createdAt) plan.createdAt = C.nowIso();
        if (!plan.updatedAt) plan.updatedAt = plan.createdAt;
      });
      if (parsed.plans.length && !parsed.plans.some(function (p) { return p.id === parsed.activeId; })) {
        parsed.activeId = parsed.plans[0].id;
      }
      if (!parsed.plans.length) parsed.activeId = null;
      return parsed;
    } catch (error) {
      try {
        if (raw) localStorage.setItem(STORAGE_KEY + ".broken." + Date.now(), raw);
      } catch (ignored) { /* sin espacio o sin permisos */ }
      storageOk = false;
      return emptyStore();
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store));
      storageOk = true;
    } catch (error) {
      storageOk = false;
    }
    updateStorageNote();
  }

  function scheduleSave() {
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      persist();
    }, 180);
  }

  function flushSave() {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    persist();
  }

  function updateStorageNote() {
    var note = document.getElementById("storageNote");
    if (!note) return;
    var plan = activePlan();
    if (!storageOk) {
      note.className = "side-foot-note error";
      note.innerHTML = '<span class="dot"></span><span>No se pudo guardar automáticamente. Descarga un respaldo JSON.</span>';
      return;
    }
    note.className = "side-foot-note";
    note.innerHTML = '<span class="dot"></span><span>Guardado en este navegador · ' +
      esc(plan ? formatRelative(plan.updatedAt) : "sin plan") + "</span>";
  }

  /* ------------------------------------------------------------------ */
  /* Render principal                                                    */
  /* ------------------------------------------------------------------ */

  function expandRoots(plan) {
    state.ui.expanded = new Set(
      plan.accounts.filter(function (account) { return !account.parentId; }).map(function (account) { return account.id; })
    );
  }

  function renderAll() {
    var plan = activePlan();
    var welcome = $("#welcomeScreen");
    var body = $("#appBody");
    if (!plan) {
      welcome.hidden = false;
      body.hidden = true;
      $("#topbarPlan").innerHTML = '<span class="plan-switcher plan-switcher-empty">Sin plan abierto</span>';
      $("#exportBtn").disabled = true;
      $("#sidebarInner").innerHTML = "";
      return;
    }
    welcome.hidden = true;
    body.hidden = false;
    $("#exportBtn").disabled = false;
    renderTopbar(plan);
    renderSidebar(plan);
    renderTree(plan);
  }

  function renderTopbar(plan) {
    var stats = C.planStats(plan);
    $("#topbarPlan").innerHTML =
      '<button type="button" class="plan-switcher" data-action="open-plans" aria-label="Cambiar de plan" title="' +
        esc(plan.name + (plan.company ? " · " + plan.company : "")) + '">' +
        '<span class="plan-avatar">' + esc(initials(plan.name)) + "</span>" +
        '<span class="plan-switcher-text">' +
          "<strong>" + esc(plan.name) + "</strong>" +
          "<small>" + esc(plan.company || "Sin empresa") + " · " + statsText(stats) + "</small>" +
        "</span>" +
        icon("chevron-down") +
      "</button>";
  }

  function collectIssues(plan, validation, readiness) {
    var items = [];
    var seen = new Set();

    function push(issue) {
      var key = issue.message;
      if (seen.has(key)) return;
      seen.add(key);
      items.push(issue);
    }

    validation.errors.forEach(function (issue) {
      push({ severity: "error", message: issue.message, accountId: issue.accountId });
    });

    readiness.issues.forEach(function (issue) {
      push({
        severity: issue.severity === "error" ? "error" : "warning",
        message: issue.message,
        accountId: issue.accountId,
      });
    });

    validation.warnings.forEach(function (issue) {
      if (issue.code === "missing-roots" && !readiness.ready) return;
      push({ severity: "warning", message: issue.message, accountId: issue.accountId });
    });

    return items;
  }

  function validationStatus(plan, validation, readiness) {
    if (!plan.accounts.length) return { className: "neutral", text: "Plan vacío" };
    if (validation.errors.length) {
      return { className: "bad", text: validation.errors.length + " error" + (validation.errors.length === 1 ? "" : "es") };
    }
    if (!readiness.ready) return { className: "warn", text: "Faltan requisitos ERPNext" };
    if (validation.warnings.length) {
      return { className: "warn", text: validation.warnings.length + " aviso" + (validation.warnings.length === 1 ? "" : "s") };
    }
    return { className: "ok", text: "Listo para ERPNext" };
  }

  function renderSidebar(plan) {
    var stats = C.planStats(plan);
    var validation = C.validatePlan(plan);
    var readiness = C.erpnextReadiness(plan);
    var status = validationStatus(plan, validation, readiness);
    var issues = collectIssues(plan, validation, readiness);
    var canExport = validation.errors.length === 0 && readiness.ready;

    var barSegments = C.ROOT_TYPES.map(function (rootType) {
      var count = stats.byRootType[rootType] || 0;
      if (!count) return "";
      var width = stats.total ? (count / stats.total) * 100 : 0;
      return '<span class="composition-seg" style="width:' + width.toFixed(2) + "%;background:" +
        ROOT_COLORS[rootType] + '" title="' + esc(C.rootTypeLabel(rootType) + ": " + count) + '"></span>';
    }).join("");

    var legend = C.ROOT_TYPES.map(function (rootType) {
      var count = stats.byRootType[rootType] || 0;
      return '<div class="legend-row"><span class="legend-dot" style="background:' + ROOT_COLORS[rootType] +
        '"></span><span>' + esc(C.rootTypeLabel(rootType)) + '</span><span class="legend-count">' + count + "</span></div>";
    }).join("");
    if (stats.untypedRoots) {
      legend += '<div class="legend-row"><span class="legend-dot" style="background:var(--faint)"></span>' +
        '<span>Sin tipo raíz</span><span class="legend-count">' + stats.untypedRoots + "</span></div>";
    }

    var composition = stats.total
      ? '<div class="composition-bar">' + barSegments + "</div>" +
        '<div class="composition-legend">' + legend + "</div>"
      : '<p class="form-hint" style="margin-top:2px">Agrega cuentas para ver la composición por tipo raíz.</p>';

    var visibleIssues = issues.slice(0, 4).map(function (issue) {
      var iconName = issue.severity === "error" ? "alert-circle" : "alert-triangle";
      var tag = issue.accountId ? "button" : "div";
      var attrs = issue.accountId
        ? 'type="button" data-action="focus-account" data-id="' + esc(issue.accountId) + '"'
        : "";
      return "<" + tag + ' class="issue-item ' + issue.severity + '" ' + attrs + ">" +
        icon(iconName) + "<span>" + esc(issue.message) + "</span></" + tag + ">";
    }).join("");

    var issueFooter = issues.length
      ? '<button type="button" class="side-link" data-action="open-validation" style="margin-top:7px">Ver detalle (' +
        issues.length + ")</button>"
      : '<div class="issue-item info" style="color:var(--success)">' + icon("check") +
        "<span>Sin observaciones. El plan es coherente y exportable.</span></div>";

    $("#sidebarInner").innerHTML =
      '<section class="side-card side-plan">' +
        '<div class="side-card-head"><h3>Plan activo</h3>' +
          '<button type="button" class="side-link" data-action="edit-meta">Editar datos</button></div>' +
        "<h2>" + esc(plan.name) + "</h2>" +
        '<p class="side-plan-company">' + esc(plan.company || "Sin empresa") + "</p>" +
        '<div class="meta-chips">' +
          (plan.country ? '<span class="meta-chip">' + esc(plan.country) + "</span>" : "") +
          (plan.currency ? '<span class="meta-chip">' + esc(plan.currency) + "</span>" : "") +
          '<span class="meta-chip">' + statsText(stats) + "</span>" +
        "</div>" +
        '<p class="side-plan-updated">Actualizado ' + esc(formatRelative(plan.updatedAt)) + "</p>" +
      "</section>" +

      '<section class="side-card">' +
        '<div class="side-card-head"><h3>Composición</h3></div>' +
        '<div class="side-stats-row">' +
          '<div class="stat-big">' + stats.total + "<small>cuentas</small></div>" +
          '<div class="stat-mini"><b>' + stats.groups + "</b>grupos</div>" +
          '<div class="stat-mini"><b>' + stats.ledgers + "</b>mayores</div>" +
        "</div>" +
        composition +
      "</section>" +

      '<section class="side-card">' +
        '<div class="side-card-head"><h3>Validación</h3>' +
          '<span class="validation-pill ' + status.className + '">' + esc(status.text) + "</span></div>" +
        '<div class="issue-list">' + (plan.accounts.length ? visibleIssues + issueFooter : '<div class="issue-item info">' +
          icon("info") + "<span>Agrega cuentas para empezar a validar el plan.</span></div>") + "</div>" +
      "</section>" +

      '<section class="side-card">' +
        '<div class="side-card-head"><h3>Exportar</h3></div>' +
        '<div class="side-actions">' +
          '<button type="button" class="btn" data-action="export-json">' + icon("save") + "Respaldo JSON</button>" +
          '<button type="button" class="btn" data-action="export-erpnext"' + (canExport ? "" : " disabled") + ">" +
            icon("layers") + "CSV para ERPNext v15</button>" +
          '<button type="button" class="btn" data-action="export-flat">' + icon("print") + "CSV plano de revisión</button>" +
        "</div>" +
        (canExport
          ? '<p class="form-hint" style="margin-top:9px">Cumple los requisitos del Chart of Accounts Importer.</p>'
          : '<p class="form-hint" style="margin-top:9px">Revisa la validación para habilitar la exportación a ERPNext.</p>') +
      "</section>" +

      '<p class="side-foot-note" id="storageNote"></p>';

    updateStorageNote();
  }

  function matchesQuery(account, query) {
    if (!query) return true;
    var haystack = [
      account.name,
      account.number,
      account.accountType,
      C.accountTypeLabel(account.accountType),
      C.rootTypeLabel(account.rootType),
      account.rootType,
      account.currency,
    ].join(" ");
    return fold(haystack).indexOf(fold(query)) !== -1;
  }

  function hasDescendantMatch(node, query, memo) {
    if (memo.has(node.account.id)) return memo.get(node.account.id);
    var found = node.children.some(function (child) {
      return matchesQuery(child.account, query) || hasDescendantMatch(child, query, memo);
    });
    memo.set(node.account.id, found);
    return found;
  }

  function renderTree(plan) {
    if (!plan) return;
    var body = $("#treeBody");
    var query = state.ui.query.trim();
    var stats = C.planStats(plan);
    var total = plan.accounts.length;

    if (!total) {
      $("#treeCount").textContent = "0 cuentas";
      body.innerHTML = emptyPlanHtml();
      return;
    }

    var matchCount = query
      ? plan.accounts.filter(function (account) { return matchesQuery(account, query); }).length
      : 0;
    $("#treeCount").textContent = query
      ? matchCount + " de " + total + " cuentas"
      : total + " cuentas · " + stats.groups + " grupos";

    if (query && !matchCount) {
      body.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-illustration">' + icon("search") + "</div>" +
          "<h3>Sin resultados</h3>" +
          "<p>No hay cuentas que coincidan con <strong>“" + esc(query) + "”</strong>. Prueba con el nombre, el código o el tipo de cuenta.</p>" +
          '<div class="empty-actions"><button type="button" class="btn btn-secondary" data-action="clear-search">Quitar búsqueda</button></div>' +
        "</div>";
      return;
    }

    var tree = C.buildTree(plan);
    var memo = new Map();
    var html = [];
    var first = true;

    function renderNode(node, depth) {
      var account = node.account;
      var nodeMatch = matchesQuery(account, query);
      var descendantMatch = query ? hasDescendantMatch(node, query, memo) : false;
      if (query && !nodeMatch && !descendantMatch) return;

      var expanded = query
        ? (descendantMatch || state.ui.expanded.has(account.id))
        : state.ui.expanded.has(account.id);
      var selected = state.ui.selectedId === account.id;
      var tabIndex = selected || (first && !state.ui.selectedId) ? 0 : -1;
      if (first) first = false;

      html.push(rowHtml(node, depth, expanded, query, tabIndex));
      if (expanded) {
        node.children.forEach(function (child) { renderNode(child, depth + 1); });
      }
    }

    tree.forEach(function (node) { renderNode(node, 0); });
    if (!html.length) {
      html.push('<div class="empty-state"><div class="empty-illustration">' + icon("search") +
        "</div><h3>Sin resultados</h3><p>Prueba con otra búsqueda.</p></div>");
    }
    body.innerHTML = html.join("");

    var selectedRow = body.querySelector('.tree-row[data-id="' + cssEscape(state.ui.selectedId || "") + '"]');
    if (!selectedRow) {
      var firstRow = body.querySelector(".tree-row");
      if (firstRow) firstRow.tabIndex = 0;
    }
  }

  function cssEscape(value) {
    if (window.CSS && CSS.escape) return CSS.escape(value);
    return String(value).replace(/["\\]/g, "\\$&");
  }

  function rowHtml(node, depth, expanded, query, tabIndex) {
    var account = node.account;
    var rootClass = "rt-" + (String(account.rootType || "none")
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "none");
    var classes = ["tree-row", rootClass];
    if (account.isGroup) classes.push("is-group");
    if (!account.parentId) classes.push("root-row");
    if (state.ui.selectedId === account.id) classes.push("selected");

    var toggle = node.children.length
      ? '<button type="button" class="tree-toggle ' + (expanded ? "expanded" : "collapsed") +
        '" data-action="toggle" data-id="' + esc(account.id) + '" aria-label="' +
        (expanded ? "Contraer" : "Expandir") + " " + esc(account.name) + '" aria-expanded="' +
        (expanded ? "true" : "false") + '">' + icon("chevron-right") + "</button>"
      : '<span class="tree-toggle-spacer"></span>';

    var typeChip = account.accountType
      ? '<span class="chip chip-type" title="' + esc(account.accountType) + '">' +
        esc(C.accountTypeLabel(account.accountType)) + "</span>"
      : '<span class="chip chip-muted">—</span>';

    var kindChip = !account.parentId
      ? '<span class="chip chip-root">Raíz</span>'
      : account.isGroup
        ? '<span class="chip chip-group">Grupo</span>'
        : '<span class="chip chip-ledger">Mayor</span>';

    var currency = account.currency || activePlan().currency || "";
    var currencyHtml = currency
      ? '<span title="' + esc(account.currency ? "Moneda propia" : "Moneda de la empresa") + '">' +
        esc(currency) + (account.currency ? "" : ' <span class="inherited">empresa</span>') + "</span>"
      : '<span class="chip-muted">—</span>';

    var status = [];
    if (account.disabled) status.push('<span class="chip chip-disabled">Deshabilitada</span>');
    if (account.frozen) status.push('<span class="chip chip-frozen">Congelada</span>');
    if (account.taxRate) status.push('<span class="chip chip-tax">' + esc(account.taxRate) + "%</span>");
    var statusHtml = status.length ? status.join(" ") : '<span class="chip-muted">—</span>';

    return '<div class="' + classes.join(" ") + '" data-id="' + esc(account.id) + '" role="treeitem" ' +
      'aria-level="' + (depth + 1) + '"' + (node.children.length ? ' aria-expanded="' + (expanded ? "true" : "false") + '"' : "") +
      ' tabindex="' + tabIndex + '">' +
        '<div class="cell cell-account" style="padding-left:' + (depth * 18) + 'px">' +
          toggle +
          icon(account.isGroup ? "folder" : "file", "account-icon") +
          (account.number ? '<span class="account-number">' + highlight(account.number, query) + "</span>" : "") +
          '<span class="account-name" title="' + esc(account.name) + '">' + highlight(account.name, query) + "</span>" +
        "</div>" +
        '<div class="cell cell-class">' + kindChip + "</div>" +
        '<div class="cell cell-type">' + typeChip + "</div>" +
        '<div class="cell cell-currency">' + currencyHtml + "</div>" +
        '<div class="cell cell-status">' + statusHtml + "</div>" +
        '<div class="cell cell-actions">' +
          '<button type="button" class="row-btn" data-action="add-child" data-id="' + esc(account.id) +
            '" title="Agregar subcuenta" aria-label="Agregar subcuenta a ' + esc(account.name) + '">' + icon("plus") + "</button>" +
          '<button type="button" class="row-btn" data-action="edit-account" data-id="' + esc(account.id) +
            '" title="Editar cuenta" aria-label="Editar ' + esc(account.name) + '">' + icon("edit") + "</button>" +
          '<button type="button" class="row-btn danger" data-action="delete-account" data-id="' + esc(account.id) +
            '" title="Eliminar cuenta" aria-label="Eliminar ' + esc(account.name) + '">' + icon("trash") + "</button>" +
        "</div>" +
      "</div>";
  }

  function emptyPlanHtml() {
    return '<div class="empty-state">' +
      '<div class="empty-illustration">' + icon("layers") + "</div>" +
      "<h3>Este plan todavía no tiene cuentas</h3>" +
      "<p>Agrega tu primera cuenta raíz o carga una plantilla completa. El plan básico ya incluye las cuentas y tipos que exige el importador de ERPNext.</p>" +
      '<div class="empty-actions">' +
        '<button type="button" class="btn btn-primary" data-action="add-root">' + icon("plus") + "Agregar cuenta raíz</button>" +
        '<button type="button" class="btn btn-secondary" data-action="load-template" data-template="basic">' +
          icon("layers") + "Plan básico (33)</button>" +
        '<button type="button" class="btn btn-secondary" data-action="load-template" data-template="vennif">' +
          icon("layers") + "VEN-NIF (256)</button>" +
      "</div>" +
    "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* Selección y navegación                                              */
  /* ------------------------------------------------------------------ */

  function selectRow(id) {
    state.ui.selectedId = id;
    var rows = $$(".tree-row", $("#treeBody"));
    rows.forEach(function (row) {
      var selected = row.dataset.id === id;
      row.classList.toggle("selected", selected);
      row.tabIndex = selected ? 0 : -1;
    });
    if (rows.length && !rows.some(function (row) { return row.tabIndex === 0; })) {
      rows[0].tabIndex = 0;
    }
  }

  function focusRow(row) {
    if (!row) return;
    selectRow(row.dataset.id);
    row.focus({ preventScroll: false });
  }

  function toggleAccount(id) {
    if (state.ui.expanded.has(id)) state.ui.expanded.delete(id);
    else state.ui.expanded.add(id);
    renderTree(activePlan());
    var row = $('#treeBody .tree-row[data-id="' + cssEscape(id) + '"]');
    if (row) row.focus({ preventScroll: true });
  }

  function expandAll() {
    var plan = activePlan();
    state.ui.expanded = new Set(
      plan.accounts.filter(function (account) { return account.isGroup; }).map(function (account) { return account.id; })
    );
    renderTree(plan);
  }

  function collapseAll() {
    state.ui.expanded = new Set();
    renderTree(activePlan());
  }

  function clearSearch() {
    if (!activePlan()) return;
    state.ui.query = "";
    $("#searchInput").value = "";
    $("#searchClear").hidden = true;
    renderTree(activePlan());
    $("#searchInput").focus();
  }

  function focusAccount(id) {
    var plan = activePlan();
    var account = C.findAccount(plan, id);
    if (!account) return;
    C.getAncestorIds(plan, id).forEach(function (ancestorId) { state.ui.expanded.add(ancestorId); });
    state.ui.selectedId = id;
    state.ui.query = "";
    $("#searchInput").value = "";
    $("#searchClear").hidden = true;
    closeModal("dialogValidation");
    renderTree(plan);
    var row = $('#treeBody .tree-row[data-id="' + cssEscape(id) + '"]');
    if (row) {
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      row.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Diálogos de plan                                                    */
  /* ------------------------------------------------------------------ */

  function updateTemplateUi() {
    var form = $("#planForm");
    var selected = form.querySelector('input[name="template"]:checked');
    var value = selected ? selected.value : "basic";
    $$(".template-card", $("#templateGrid")).forEach(function (card) {
      card.classList.toggle("selected", card.dataset.template === value);
    });
    var note = $("#templateNote");
    if (value === "empty") {
      note.textContent = "Un plan vacío no se puede exportar a ERPNext hasta que agregues las cinco raíces y las cuentas obligatorias.";
    } else if (value === "roots") {
      note.textContent = "Las raíces se crean como grupos. Después agrega las cuentas de mayor que necesites.";
    } else if (value === "vennif") {
      note.textContent = "256 cuentas VEN-NIF de 6 dígitos. Fuente: localización l10n_ve de Odoo (LGPL-3), conversión para ERPNext v15; revísala con tu contador.";
    } else {
      note.textContent = "Incluye las cinco raíces y las cuentas de mayor obligatorias del importador de ERPNext.";
    }
  }

  function openPlanDialog(template) {
    var form = $("#planForm");
    form.reset();
    var plan = activePlan();
    form.elements.name.value = "Plan de Cuentas " + new Date().getFullYear();
    form.elements.company.value = "";
    form.elements.country.value = plan ? plan.country || "Venezuela" : "Venezuela";
    form.elements.currency.value = plan ? plan.currency || "VES" : "VES";
    form.elements.notes.value = "";
    var target = template || "basic";
    $$('input[name="template"]', form).forEach(function (radio) {
      radio.checked = radio.value === target;
    });
    updateTemplateUi();
    setError($("#planFormError"), "");
    showModal("dialogPlan");
    window.setTimeout(function () { form.elements.name.focus(); form.elements.name.select(); }, 50);
  }

  function onPlanSubmit(event) {
    event.preventDefault();
    var form = $("#planForm");
    var name = fieldValue(form, "name").trim();
    if (!name) {
      setError($("#planFormError"), "Escribe un nombre para el plan.");
      return;
    }
    var selected = form.querySelector('input[name="template"]:checked');
    var template = selected ? selected.value : "basic";
    var currency = fieldValue(form, "currency").trim().toUpperCase();
    if (currency && !/^[A-Z]{3}$/.test(currency)) {
      setError($("#planFormError"), "La moneda debe ser un código ISO de tres letras (por ejemplo VES).");
      return;
    }
    try {
      var rows = T.get(template);
      var plan = C.createPlan({
        name: name,
        company: fieldValue(form, "company").trim(),
        country: fieldValue(form, "country").trim(),
        currency: currency,
        notes: fieldValue(form, "notes").trim(),
      }, rows);
      plan.name = C.uniquePlanName(state.store.plans, plan.name);
      state.store.plans.push(plan);
      state.store.activeId = plan.id;
      expandRoots(plan);
      state.ui.selectedId = null;
      state.ui.query = "";
      $("#searchInput").value = "";
      $("#searchClear").hidden = true;
      scheduleSave();
      closeModal("dialogPlan");
      renderAll();
      toast(
        plan.accounts.length
          ? "Plan creado con " + plan.accounts.length + " cuentas."
          : "Plan creado vacío. Agrega la primera cuenta raíz.",
        "success"
      );
    } catch (error) {
      setError($("#planFormError"), error.message);
    }
  }

  function openMetaDialog(planId) {
    var plan = state.store.plans.find(function (item) { return item.id === planId; });
    if (!plan) return;
    state.ui.metaPlanId = plan.id;
    var form = $("#metaForm");
    form.elements.name.value = plan.name;
    form.elements.company.value = plan.company || "";
    form.elements.country.value = plan.country || "";
    form.elements.currency.value = plan.currency || "";
    form.elements.notes.value = plan.notes || "";
    setError($("#metaFormError"), "");
    closeModal("dialogPlans");
    showModal("dialogMeta");
    window.setTimeout(function () { form.elements.name.focus(); }, 50);
  }

  function onMetaSubmit(event) {
    event.preventDefault();
    var form = $("#metaForm");
    var plan = state.store.plans.find(function (item) { return item.id === state.ui.metaPlanId; });
    if (!plan) return;
    var name = fieldValue(form, "name").trim();
    if (!name) {
      setError($("#metaFormError"), "El nombre del plan es obligatorio.");
      return;
    }
    var duplicate = state.store.plans.some(function (item) {
      return item.id !== plan.id && fold(item.name) === fold(name);
    });
    if (duplicate) {
      setError($("#metaFormError"), "Ya existe otro plan con ese nombre. Usa un nombre distinto.");
      return;
    }
    var currency = fieldValue(form, "currency").trim().toUpperCase();
    if (currency && !/^[A-Z]{3}$/.test(currency)) {
      setError($("#metaFormError"), "La moneda debe ser un código ISO de tres letras.");
      return;
    }
    plan.name = name;
    plan.company = fieldValue(form, "company").trim();
    plan.country = fieldValue(form, "country").trim();
    plan.currency = currency;
    plan.notes = fieldValue(form, "notes").trim();
    plan.updatedAt = C.nowIso();
    scheduleSave();
    closeModal("dialogMeta");
    renderAll();
    toast("Datos del plan actualizados.", "success");
  }

  /* ------------------------------------------------------------------ */
  /* Cuentas                                                             */
  /* ------------------------------------------------------------------ */

  function rootOf(plan, accountId) {
    var account = C.findAccount(plan, accountId);
    var guard = new Set();
    while (account && account.parentId && !guard.has(account.id)) {
      guard.add(account.id);
      account = C.findAccount(plan, account.parentId);
    }
    return account || null;
  }

  function fillRootOptions(selected) {
    var select = $("#accountRootType");
    var values = C.ROOT_TYPES.slice();
    if (selected && values.indexOf(selected) === -1) values.push(selected);
    select.innerHTML = '<option value="">— Selecciona —</option>' + values.map(function (value) {
      var label = C.ROOT_TYPE_LABELS[value] || value;
      return '<option value="' + esc(value) + '"' + (value === selected ? " selected" : "") + ">" +
        esc(label) + " (" + esc(value) + ")</option>";
    }).join("");
  }

  function fillAccountTypeOptions(selected) {
    var select = $("#accountType");
    var options = ['<option value="">— Sin tipo específico —</option>'];
    C.ACCOUNT_TYPES.forEach(function (value) {
      options.push('<option value="' + esc(value) + '"' + (value === selected ? " selected" : "") + ">" +
        esc(C.ACCOUNT_TYPE_LABELS[value] || value) + " (" + esc(value) + ")</option>");
    });
    if (selected && C.ACCOUNT_TYPES.indexOf(selected) === -1) {
      options.push('<option value="' + esc(selected) + '" selected>' + esc(selected) + " (no válido en v15)</option>");
    }
    select.innerHTML = options.join("");
  }

  function fillParentOptions(plan, accountId, selectedParentId) {
    var select = $("#accountParent");
    var excluded = new Set();
    if (accountId) {
      excluded.add(accountId);
      C.getDescendantIds(plan, accountId).forEach(function (id) { excluded.add(id); });
    }
    var flat = C.flattenTree(plan).filter(function (entry) {
      return entry.account.isGroup && !excluded.has(entry.account.id);
    });
    var options = ['<option value="">— Sin padre (cuenta raíz) —</option>'];
    flat.forEach(function (entry) {
      var account = entry.account;
      var label = "\u00A0\u00A0".repeat(entry.depth) + account.name +
        (account.number ? " · " + account.number : "");
      options.push('<option value="' + esc(account.id) + '"' +
        (account.id === selectedParentId ? " selected" : "") + ">" + esc(label) + "</option>");
    });
    select.innerHTML = options.join("");
  }

  function accountHasChildren(plan, id) {
    return plan.accounts.some(function (account) { return account.parentId === id; });
  }

  function updateAccountDerived() {
    var plan = activePlan();
    var form = $("#accountForm");
    var parentId = fieldValue(form, "parentId");
    var rootSelect = $("#accountRootType");
    var groupCheckbox = $("#accountIsGroup");
    var groupHint = $("#accountGroupHint");
    var rootHint = $("#accountRootHint");
    var children = state.ui.accountMode === "edit" &&
      state.ui.editingAccountId && accountHasChildren(plan, state.ui.editingAccountId);

    if (parentId) {
      var root = rootOf(plan, parentId);
      if (root) {
        rootSelect.value = root.rootType || "";
        rootHint.textContent = "Heredado de la raíz “" + root.name + "”.";
      } else {
        rootHint.textContent = "Se hereda de la cuenta raíz.";
      }
      rootSelect.disabled = true;
      if (!children) {
        groupCheckbox.disabled = false;
      }
      if (children) {
        groupCheckbox.checked = true;
        groupCheckbox.disabled = true;
        groupHint.textContent = "Tiene subcuentas; debe seguir siendo cuenta de grupo.";
      } else {
        groupCheckbox.disabled = false;
        groupHint.textContent = "Puede contener subcuentas; no recibe asientos directos.";
      }
    } else {
      rootSelect.disabled = false;
      rootHint.textContent = "Define a qué grupo contable pertenece toda la rama.";
      groupCheckbox.checked = true;
      groupCheckbox.disabled = true;
      groupHint.textContent = "Una cuenta raíz siempre es un grupo.";
    }

    var pathHint = $("#accountPathHint");
    if (state.ui.accountMode === "edit" && state.ui.editingAccountId) {
      pathHint.innerHTML = "Ruta actual: <strong>" + esc(C.accountPath(plan, state.ui.editingAccountId, " / ")) + "</strong>";
    } else if (parentId) {
      var parent = C.findAccount(plan, parentId);
      pathHint.innerHTML = "Se creará dentro de <strong>" +
        esc(parent ? C.accountPath(plan, parent.id, " / ") : "la cuenta seleccionada") + "</strong>";
    } else {
      pathHint.innerHTML = "Se creará como <strong>cuenta raíz</strong> del plan.";
    }
  }

  function onParentChange() {
    var form = $("#accountForm");
    if (state.ui.accountMode === "new") {
      form.elements.isGroup.checked = !fieldValue(form, "parentId");
    }
    updateAccountDerived();
  }

  function updateAccountTypeHint() {
    var value = $("#accountType").value;
    var hint = $("#accountTypeHint");
    if (!value) {
      hint.textContent = C.ACCOUNT_TYPE_HINTS[""] || "";
      hint.className = "field-hint";
      return;
    }
    if (C.ACCOUNT_TYPES.indexOf(value) === -1) {
      hint.textContent = "Este tipo no existe en ERPNext v15: no se podrá exportar hasta corregirlo.";
      hint.className = "field-hint warn";
      return;
    }
    hint.textContent = C.ACCOUNT_TYPE_HINTS[value] || "";
    hint.className = "field-hint";
  }

  function openAccountDialog(mode, accountId, presetParentId) {
    var plan = activePlan();
    if (!plan) return;
    state.ui.accountMode = mode;
    state.ui.editingAccountId = accountId || null;
    var account = accountId ? C.findAccount(plan, accountId) : null;
    var form = $("#accountForm");
    form.reset();
    setError($("#accountFormError"), "");

    var parentId = account ? account.parentId : (presetParentId || null);
    fillParentOptions(plan, account ? account.id : null, parentId);
    fillRootOptions(account ? account.rootType : "");
    fillAccountTypeOptions(account ? account.accountType : "");

    form.elements.name.value = account ? account.name : "";
    form.elements.number.value = account ? account.number : C.suggestNumber(plan, parentId);
    form.elements.currency.value = account ? account.currency || "" : "";
    form.elements.currency.placeholder = plan.currency ? "Moneda de la empresa (" + plan.currency + ")" : "Moneda de la empresa";
    form.elements.taxRate.value = account ? account.taxRate || 0 : 0;
    form.elements.balanceMustBe.value = account ? account.balanceMustBe || "" : "";
    form.elements.frozen.checked = account ? !!account.frozen : false;
    form.elements.disabled.checked = account ? !!account.disabled : false;
    form.elements.includeInGross.checked = account ? !!account.includeInGross : false;

    if (account) {
      form.elements.isGroup.checked = !!account.isGroup;
    } else {
      form.elements.isGroup.checked = !parentId;
    }

    $("#accountEyebrow").textContent = account ? "Editar cuenta" : (parentId ? "Nueva subcuenta" : "Nueva raíz");
    $("#accountTitle").textContent = account ? account.name : (parentId ? "Agregar subcuenta" : "Agregar cuenta raíz");
    $("#accountSaveBtn").textContent = account ? "Guardar cambios" : "Crear cuenta";
    $("#accountDeleteBtn").hidden = !account;
    $("#accountAdvanced").open = !!(account && (account.frozen || account.balanceMustBe || account.disabled || account.includeInGross));

    updateAccountDerived();
    updateAccountTypeHint();
    showModal("dialogAccount");
    window.setTimeout(function () {
      form.elements.name.focus();
      if (!account) form.elements.name.select();
    }, 50);
  }

  function onAccountSubmit(event) {
    event.preventDefault();
    var plan = activePlan();
    if (!plan) return;
    var form = $("#accountForm");
    var data = {
      name: fieldValue(form, "name").trim(),
      number: fieldValue(form, "number").trim(),
      parentId: fieldValue(form, "parentId") || null,
      rootType: fieldValue(form, "rootType"),
      isGroup: fieldChecked(form, "isGroup"),
      accountType: fieldValue(form, "accountType"),
      currency: fieldValue(form, "currency").trim().toUpperCase(),
      taxRate: Number(fieldValue(form, "taxRate") || 0),
      frozen: fieldChecked(form, "frozen"),
      balanceMustBe: fieldValue(form, "balanceMustBe"),
      disabled: fieldChecked(form, "disabled"),
      includeInGross: fieldChecked(form, "includeInGross"),
    };
    try {
      var account;
      if (state.ui.accountMode === "edit" && state.ui.editingAccountId) {
        account = C.updateAccount(plan, state.ui.editingAccountId, data);
        toast("Cuenta actualizada.", "success");
      } else {
        account = C.addAccount(plan, data);
        toast("Cuenta creada.", "success");
      }
      C.getAncestorIds(plan, account.id).forEach(function (id) { state.ui.expanded.add(id); });
      if (account.parentId) state.ui.expanded.add(account.parentId);
      state.ui.selectedId = account.id;
      scheduleSave();
      closeModal("dialogAccount");
      renderAll();
      var row = $('#treeBody .tree-row[data-id="' + cssEscape(account.id) + '"]');
      if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (error) {
      setError($("#accountFormError"), error.message);
    }
  }

  function confirmDialog(options) {
    return new Promise(function (resolve) {
      var dialog = $("#dialogConfirm");
      var settled = false;
      function finish(value) {
        if (settled) return;
        settled = true;
        closeModal("dialogConfirm");
        resolve(value);
      }
      $("#confirmTitle").textContent = options.title || "Confirmar";
      $("#confirmMessage").textContent = options.message || "";
      $("#confirmOk").textContent = options.confirmLabel || "Confirmar";
      $("#confirmOk").className = "btn " + (options.danger === false ? "btn-primary" : "btn-danger");
      $("#confirmCancel").textContent = options.cancelLabel || "Cancelar";
      $("#confirmIcon").className = "confirm-icon" + (options.danger === false ? " success" : "");
      $("#confirmIcon").innerHTML = icon(options.danger === false ? "help" : "alert-triangle");
      $("#confirmOk").onclick = function () { finish(true); };
      $("#confirmCancel").onclick = function () { finish(false); };
      dialog.addEventListener("close", function () { finish(false); }, { once: true });
      showModal("dialogConfirm");
    });
  }

  async function handleAddChild(id) {
    var plan = activePlan();
    var account = C.findAccount(plan, id);
    if (!account) return;
    if (!account.isGroup) {
      var ok = await confirmDialog({
        title: "Convertir en cuenta de grupo",
        message: 'Para agregar una subcuenta, “' + account.name + '” debe ser una cuenta de grupo. ' +
          "Se conservarán sus datos y su tipo de cuenta. ¿Continuar?",
        confirmLabel: "Convertir y continuar",
        danger: false,
      });
      if (!ok) return;
      try {
        C.updateAccount(plan, id, { isGroup: true });
        scheduleSave();
        renderSidebar(plan);
        renderTree(plan);
      } catch (error) {
        toast(error.message, "error");
        return;
      }
    }
    state.ui.expanded.add(id);
    renderTree(plan);
    openAccountDialog("new", null, id);
  }

  async function confirmDeleteAccount(id) {
    var plan = activePlan();
    var account = C.findAccount(plan, id);
    if (!account) return;
    var descendants = C.getDescendantIds(plan, id).length;
    var ok = await confirmDialog({
      title: "Eliminar cuenta",
      message: descendants
        ? 'Se eliminará “' + account.name + '” y sus ' + descendants + " subcuenta(s). Esta acción no se puede deshacer."
        : 'Se eliminará “' + account.name + '”. Esta acción no se puede deshacer.',
      confirmLabel: "Eliminar",
    });
    if (!ok) return;
    var parentId = account.parentId;
    try {
      C.deleteAccount(plan, id);
      state.ui.selectedId = parentId || null;
      scheduleSave();
      closeModal("dialogAccount");
      renderAll();
      toast(descendants ? "Cuenta y subcuentas eliminadas." : "Cuenta eliminada.", "success");
    } catch (error) {
      toast(error.message, "error");
    }
  }

  /* ------------------------------------------------------------------ */
  /* Planes guardados                                                    */
  /* ------------------------------------------------------------------ */

  function renderPlansDialog() {
    var list = $("#plansList");
    if (!state.store.plans.length) {
      list.innerHTML = '<div class="empty-state" style="min-height:220px">' +
        '<div class="empty-illustration">' + icon("layers") + "</div>" +
        "<h3>No hay planes guardados</h3><p>Crea un plan nuevo o abre un archivo existente.</p></div>";
      return;
    }
    var plans = state.store.plans.slice().sort(function (a, b) {
      if (a.id === state.store.activeId) return -1;
      if (b.id === state.store.activeId) return 1;
      return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
    });
    list.innerHTML = plans.map(function (plan) {
      var stats = C.planStats(plan);
      var isActive = plan.id === state.store.activeId;
      return '<div class="plan-item' + (isActive ? " active" : "") + '">' +
        '<div class="plan-item-main">' +
          '<div class="plan-item-name"><strong>' + esc(plan.name) + "</strong>" +
            (isActive ? '<span class="active-badge">Activo</span>' : "") + "</div>" +
          '<div class="plan-item-meta">' + esc(plan.company || "Sin empresa") + " · " +
            stats.total + " cuentas · " + esc(formatRelative(plan.updatedAt)) + "</div>" +
        "</div>" +
        '<div class="plan-item-actions">' +
          (!isActive ? '<button type="button" class="btn btn-secondary" data-plan-action="open" data-plan-id="' +
            esc(plan.id) + '">Abrir</button>' : "") +
          '<button type="button" class="icon-btn" data-plan-action="duplicate" data-plan-id="' + esc(plan.id) +
            '" title="Duplicar plan" aria-label="Duplicar ' + esc(plan.name) + '">' + icon("copy") + "</button>" +
          '<button type="button" class="icon-btn" data-plan-action="edit" data-plan-id="' + esc(plan.id) +
            '" title="Editar datos" aria-label="Editar datos de ' + esc(plan.name) + '">' + icon("edit") + "</button>" +
          '<button type="button" class="icon-btn" data-plan-action="delete" data-plan-id="' + esc(plan.id) +
            '" title="Eliminar plan" aria-label="Eliminar ' + esc(plan.name) + '">' + icon("trash") + "</button>" +
        "</div>" +
      "</div>";
    }).join("");
  }

  function openPlansDialog() {
    if (!state.store.plans.length) {
      openPlanDialog("basic");
      return;
    }
    renderPlansDialog();
    showModal("dialogPlans");
  }

  function selectPlan(id) {
    var plan = state.store.plans.find(function (item) { return item.id === id; });
    if (!plan) return;
    state.store.activeId = id;
    state.ui.selectedId = null;
    state.ui.query = "";
    $("#searchInput").value = "";
    $("#searchClear").hidden = true;
    expandRoots(plan);
    scheduleSave();
    closeModal("dialogPlans");
    renderAll();
  }

  async function duplicatePlan(id) {
    var plan = state.store.plans.find(function (item) { return item.id === id; });
    if (!plan) return;
    var copy = C.clonePlan(plan);
    copy.name = C.uniquePlanName(state.store.plans, copy.name);
    state.store.plans.push(copy);
    state.store.activeId = copy.id;
    state.ui.selectedId = null;
    expandRoots(copy);
    scheduleSave();
    renderAll();
    renderPlansDialog();
    toast("Plan duplicado.", "success");
  }

  async function deletePlan(id) {
    var plan = state.store.plans.find(function (item) { return item.id === id; });
    if (!plan) return;
    var ok = await confirmDialog({
      title: "Eliminar plan",
      message: 'Se eliminará el plan “' + plan.name + '” con sus ' + plan.accounts.length +
        " cuentas. Descarga un respaldo JSON antes si quieres conservarlo. Esta acción no se puede deshacer.",
      confirmLabel: "Eliminar plan",
    });
    if (!ok) return;
    var index = planIndex(id);
    state.store.plans.splice(index, 1);
    if (!state.store.plans.length) {
      state.store.activeId = null;
      state.ui.selectedId = null;
      closeModal("dialogPlans");
      scheduleSave();
      renderAll();
      toast("Plan eliminado. No quedan planes guardados.", "info");
      return;
    }
    if (state.store.activeId === id) {
      state.store.activeId = state.store.plans[0].id;
      var next = activePlan();
      if (next) expandRoots(next);
      state.ui.selectedId = null;
      renderAll();
    }
    scheduleSave();
    renderPlansDialog();
    toast("Plan eliminado.", "success");
  }

  function handlePlanAction(button) {
    var action = button.dataset.planAction;
    var id = button.dataset.planId;
    if (action === "open") selectPlan(id);
    else if (action === "duplicate") duplicatePlan(id);
    else if (action === "edit") openMetaDialog(id);
    else if (action === "delete") deletePlan(id);
  }

  /* ------------------------------------------------------------------ */
  /* Carga de plantillas                                                 */
  /* ------------------------------------------------------------------ */

  async function loadTemplate(key) {
    var plan = activePlan();
    if (!plan) return;
    var rows = T.get(key);
    if (!rows.length) return;
    if (plan.accounts.length) {
      var ok = await confirmDialog({
        title: "Agregar plantilla",
        message: "Se agregarán " + rows.length + " cuentas al plan actual. Las cuentas existentes no se modifican.",
        confirmLabel: "Agregar cuentas",
        danger: false,
      });
      if (!ok) return;
    }
    try {
      var temp = C.createPlan({
        name: plan.name,
        company: plan.company,
        country: plan.country,
        currency: plan.currency,
        notes: plan.notes,
      }, rows);
      plan.accounts = plan.accounts.concat(temp.accounts);
      C.syncDerived(plan);
      plan.updatedAt = C.nowIso();
      state.ui.expanded = new Set(
        plan.accounts.filter(function (account) { return !account.parentId; }).map(function (account) { return account.id; })
      );
      state.ui.selectedId = null;
      scheduleSave();
      renderAll();
      toast("Se agregaron " + rows.length + " cuentas de la plantilla.", "success");
    } catch (error) {
      toast(error.message, "error");
    }
  }

  /* ------------------------------------------------------------------ */
  /* Importación                                                         */
  /* ------------------------------------------------------------------ */

  function resetImportDialog() {
    state.ui.importParsed = null;
    $("#importFile").value = "";
    $("#importPreview").hidden = true;
    $("#importConfirm").disabled = true;
    $("#importName").value = "";
    $("#importWarnings").innerHTML = "";
    setError($("#importError"), "");
    $(".dropzone", $("#dialogImport")).classList.remove("dragover");
  }

  function openImportDialog() {
    resetImportDialog();
    showModal("dialogImport");
  }

  function showImportError(message) {
    setError($("#importError"), message);
    $("#importPreview").hidden = true;
    $("#importConfirm").disabled = true;
    state.ui.importParsed = null;
  }

  function handleImportFile(file) {
    if (!file) return;
    var extension = (file.name.split(".").pop() || "").toLowerCase();
    if (["json", "csv"].indexOf(extension) === -1) {
      showImportError("Formato no admitido. Usa un archivo .json o .csv.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showImportError("El archivo supera los 8 MB. Usa un archivo más pequeño.");
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = C.parseFile(String(reader.result || ""), file.name);
        if (!parsed.plan.accounts.length) throw new Error("El archivo no contiene cuentas.");
        state.ui.importParsed = parsed;
        renderImportPreview(parsed, file.name);
      } catch (error) {
        showImportError(error.message);
      }
    };
    reader.onerror = function () {
      showImportError("No se pudo leer el archivo. Inténtalo de nuevo.");
    };
    reader.readAsText(file, "UTF-8");
  }

  function renderImportPreview(parsed, filename) {
    var plan = parsed.plan;
    var stats = C.planStats(plan);
    var roots = plan.accounts.filter(function (account) { return !account.parentId; });
    var rootLabels = Array.from(new Set(roots.map(function (account) {
      return C.rootTypeLabel(account.rootType);
    }))).join(", ") || "—";

    var summary = [
      ["Formato", SOURCE_LABELS[parsed.source] || "Desconocido"],
      ["Archivo", filename],
      ["Cuentas", String(stats.total)],
      ["Grupos / mayores", stats.groups + " / " + stats.ledgers],
      ["Raíces", roots.length + (rootLabels !== "—" ? " · " + rootLabels : "")],
      ["Empresa / moneda", (plan.company || "Sin empresa") + " · " + (plan.currency || "sin moneda")],
    ];
    $("#importSummary").innerHTML = summary.map(function (item) {
      return '<div class="import-summary-item"><span>' + esc(item[0]) + "</span><strong>" +
        esc(item[1]) + "</strong></div>";
    }).join("");

    var warningHtml = parsed.warnings.slice(0, 5).map(function (warning) {
      return '<div class="import-warning">' + icon("alert-triangle") + "<span>" + esc(warning) + "</span></div>";
    }).join("");
    if (parsed.warnings.length > 5) {
      warningHtml += '<div class="import-warning">' + icon("info") + "<span>y " +
        (parsed.warnings.length - 5) + " advertencia(s) más.</span></div>";
    }
    $("#importWarnings").innerHTML = warningHtml;
    $("#importName").value = C.uniquePlanName(state.store.plans, plan.name);
    $("#importPreview").hidden = false;
    $("#importConfirm").disabled = false;
    setError($("#importError"), "");
  }

  function onImportConfirm() {
    var parsed = state.ui.importParsed;
    if (!parsed) return;
    var name = $("#importName").value.trim();
    if (!name) {
      setError($("#importError"), "Escribe un nombre para el plan importado.");
      return;
    }
    var plan = parsed.plan;
    plan.name = C.uniquePlanName(state.store.plans, name);
    plan.updatedAt = C.nowIso();
    state.store.plans.push(plan);
    state.store.activeId = plan.id;
    expandRoots(plan);
    state.ui.selectedId = null;
    state.ui.query = "";
    $("#searchInput").value = "";
    $("#searchClear").hidden = true;
    state.ui.importParsed = null;
    scheduleSave();
    closeModal("dialogImport");
    renderAll();
    toast("Plan importado con " + plan.accounts.length + " cuentas.", "success");
  }

  /* ------------------------------------------------------------------ */
  /* Exportación                                                         */
  /* ------------------------------------------------------------------ */

  function renderExportStatus() {
    var plan = activePlan();
    if (!plan) return;
    var validation = C.validatePlan(plan);
    var readiness = C.erpnextReadiness(plan);
    var errors = validation.errors.length;
    var status = $("#exportStatus");
    var html = "";

    if (errors) {
      html += '<div class="alert alert-danger"><strong>' + errors + " error" + (errors === 1 ? "" : "es") +
        " de estructura.</strong> Corrige las cuentas antes de exportar a ERPNext. " +
        '<button type="button" class="side-link" data-action="open-validation">Revisar errores</button></div>';
    } else if (!readiness.ready) {
      html += '<div class="alert alert-warning"><strong>Faltan requisitos del importador.</strong> ' +
        "Puedes completarlos automáticamente o agregar las cuentas a mano.</div>";
    } else {
      html += '<div class="alert alert-success">' + icon("check") +
        " El plan cumple los requisitos del Chart of Accounts Importer de ERPNext v15.</div>";
    }

    html += '<div class="export-readiness">' +
      '<div class="readiness-row ' + (readiness.missingRoots.length ? "bad" : "ok") + '">' +
        icon(readiness.missingRoots.length ? "alert-circle" : "check") +
        "<span>Tipos raíz: " + (5 - readiness.missingRoots.length) + " de 5</span>" +
        (readiness.missingRoots.length
          ? '<span class="muted">Faltan: ' + esc(readiness.missingRoots.map(C.rootTypeLabel).join(", ")) + "</span>"
          : '<span class="muted">Completo</span>') +
      "</div>" +
      '<div class="readiness-row ' + (readiness.missingMandatory.length ? "bad" : "ok") + '">' +
        icon(readiness.missingMandatory.length ? "alert-circle" : "check") +
        "<span>Cuentas obligatorias: " + (C.MANDATORY_ACCOUNT_TYPES.length - readiness.missingMandatory.length) +
          " de " + C.MANDATORY_ACCOUNT_TYPES.length + "</span>" +
        (readiness.missingMandatory.length
          ? '<span class="muted">Faltan ' + readiness.missingMandatory.length + "</span>"
          : '<span class="muted">Completas</span>') +
      "</div>" +
      '<div class="readiness-row ' + (errors ? "bad" : "ok") + '">' +
        icon(errors ? "alert-circle" : "check") +
        "<span>Errores de estructura: " + errors + "</span>" +
        '<span class="muted">' + validation.warnings.length + " aviso(s)</span>" +
      "</div>" +
    "</div>";

    status.innerHTML = html;
    var disabled = errors > 0 || !readiness.ready;
    $("#exportErpnextBtn").disabled = disabled;
    $("#completeErpnextBtn").hidden = readiness.ready || errors > 0;
  }

  function openExportDialog() {
    var plan = activePlan();
    if (!plan) {
      toast("Crea o abre un plan primero.", "info");
      return;
    }
    renderExportStatus();
    showModal("dialogExport");
  }

  function exportJson() {
    var plan = activePlan();
    if (!plan) return;
    download(C.toNativeJson(plan), fileName(plan, "respaldo", "json"), "application/json;charset=utf-8");
    toast("Respaldo JSON descargado.", "success");
  }

  function exportErpnext() {
    var plan = activePlan();
    if (!plan) return;
    try {
      var csv = C.toErpnextCoaCsv(plan);
      download(csv, fileName(plan, "erpnext", "csv"), "text/csv;charset=utf-8");
      closeModal("dialogExport");
      toast("CSV para ERPNext descargado. Ya puedes importarlo en Chart of Accounts Importer.", "success");
    } catch (error) {
      toast(error.message, "error");
    }
  }

  function exportFlat() {
    var plan = activePlan();
    if (!plan) return;
    download(C.toFlatCsv(plan), fileName(plan, "revision", "csv"), "text/csv;charset=utf-8");
    toast("CSV plano descargado.", "success");
  }

  async function completeErpnext() {
    var plan = activePlan();
    if (!plan) return;
    var ok = await confirmDialog({
      title: "Completar requisitos de ERPNext",
      message: "Se agregarán las cuentas raíz y las cuentas de enlace que falten para cumplir los requisitos del importador. " +
        "Las cuentas existentes no se modifican.",
      confirmLabel: "Agregar cuentas",
      danger: false,
    });
    if (!ok) return;
    try {
      var result = C.completeForErpnext(plan);
      var index = planIndex(plan.id);
      state.store.plans[index] = result.plan;
      state.store.plans[index].updatedAt = C.nowIso();
      scheduleSave();
      renderAll();
      renderExportStatus();
      toast(
        result.added.length
          ? "Se agregaron " + result.added.length + " cuentas para completar los requisitos."
          : "El plan ya estaba completo.",
        "success"
      );
    } catch (error) {
      toast(error.message, "error");
    }
  }

  /* ------------------------------------------------------------------ */
  /* Validación                                                          */
  /* ------------------------------------------------------------------ */

  function openValidationDialog() {
    var plan = activePlan();
    if (!plan) return;
    var validation = C.validatePlan(plan);
    var readiness = C.erpnextReadiness(plan);
    var container = $("#validationContent");
    var html = "";

    var errors = validation.errors;
    var readinessIssues = readiness.issues;
    var warnings = validation.warnings.filter(function (warning) {
      return !(warning.code === "missing-roots" && readinessIssues.length);
    });

    if (!errors.length && !readinessIssues.length && !warnings.length) {
      html = '<div class="validation-empty">' + icon("check") +
        "<div><strong>Todo en orden</strong><p>El plan es coherente y cumple los requisitos para exportarlo a ERPNext v15.</p></div></div>";
    }

    function group(title, items, severity) {
      if (!items.length) return "";
      return '<section class="validation-group"><h3>' + esc(title) +
        '<span class="count">' + items.length + "</span></h3>" +
        items.map(function (item) {
          var severityClass = item.severity || severity;
          var iconName = severityClass === "error" ? "alert-circle" : "alert-triangle";
          var attributes = item.accountId
            ? ' type="button" data-action="focus-account" data-id="' + esc(item.accountId) + '"'
            : "";
          var tag = item.accountId ? "button" : "div";
          return "<" + tag + ' class="validation-item ' + severityClass + '"' + attributes + ">" +
            icon(iconName) + "<span>" + esc(item.message) + "</span></" + tag + ">";
        }).join("") + "</section>";
    }

    html += group("Errores que bloquean la exportación", errors, "error");
    html += group("Requisitos del importador de ERPNext", readinessIssues, "warning");
    html += group("Avisos", warnings, "warning");

    container.innerHTML = html;
    showModal("dialogValidation");
  }

  /* ------------------------------------------------------------------ */
  /* Impresión                                                           */
  /* ------------------------------------------------------------------ */

  function printPlan() {
    var plan = activePlan();
    if (!plan) return;
    var stats = C.planStats(plan);
    var flat = C.flattenTree(plan);
    var rows = flat.map(function (entry) {
      var account = entry.account;
      var type = account.accountType
        ? C.accountTypeLabel(account.accountType) + " (" + account.accountType + ")"
        : "—";
      var currency = account.currency || plan.currency || "—";
      return '<tr>' +
        '<td class="num">' + esc(account.number || "") + "</td>" +
        '<td><span class="' + (account.isGroup ? "print-name-group" : "") + '" style="padding-left:' +
          (entry.depth * 11) + 'px">' + esc(account.name) + "</span></td>" +
        '<td class="root">' + esc(C.rootTypeLabel(account.rootType)) + "</td>" +
        '<td class="type">' + esc(type) + "</td>" +
        '<td class="cur">' + esc(currency) + "</td>" +
        '<td class="kind">' + (account.parentId ? (account.isGroup ? "Grupo" : "Mayor") : "Raíz") + "</td>" +
      "</tr>";
    }).join("");

    $("#printArea").innerHTML =
      '<div class="print-head"><div><h1>' + esc(plan.name) + "</h1><p>" +
        esc(plan.company || "Sin empresa") +
        (plan.country ? " · " + esc(plan.country) : "") +
        (plan.currency ? " · " + esc(plan.currency) : "") +
        "</p></div><div class=\"print-meta\">" +
        esc(stats.total + " cuentas · " + stats.groups + " grupos · " + stats.ledgers + " mayores") +
        "<br>" + esc(formatDate(C.nowIso())) +
      "</div></div>" +
      '<table class="print-table"><thead><tr><th class="num">Código</th><th>Cuenta</th>' +
        '<th class="root">Tipo raíz</th>' +
        "<th class=\"type\">Tipo de cuenta</th><th class=\"cur\">Moneda</th><th class=\"kind\">Clase</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table>" +
      '<div class="print-foot"><span>Plan de Cuentas · Editor independiente para ERPNext v15</span>' +
        "<span>" + esc(plan.name) + "</span></div>";
    window.print();
  }

  window.addEventListener("afterprint", function () {
    $("#printArea").innerHTML = "";
  });

  /* ------------------------------------------------------------------ */
  /* Acciones y eventos                                                  */
  /* ------------------------------------------------------------------ */

  function handleAction(action, element) {
    switch (action) {
      case "open-plans": openPlansDialog(); break;
      case "new-plan": openPlanDialog("basic"); break;
      case "open-import": openImportDialog(); break;
      case "open-export": openExportDialog(); break;
      case "open-help": showModal("dialogHelp"); break;
      case "toggle": toggleAccount(element.dataset.id); break;
      case "add-root": openAccountDialog("new", null, null); break;
      case "add-child": handleAddChild(element.dataset.id); break;
      case "edit-account": openAccountDialog("edit", element.dataset.id); break;
      case "delete-account": confirmDeleteAccount(element.dataset.id); break;
      case "expand-all": expandAll(); break;
      case "collapse-all": collapseAll(); break;
      case "clear-search": clearSearch(); break;
      case "edit-meta": if (activePlan()) openMetaDialog(activePlan().id); break;
      case "open-validation": openValidationDialog(); break;
      case "focus-account": focusAccount(element.dataset.id); break;
      case "export-json": exportJson(); break;
      case "export-erpnext": exportErpnext(); break;
      case "export-flat": exportFlat(); break;
      case "complete-erpnext": completeErpnext(); break;
      case "load-template": loadTemplate(element.dataset.template); break;
      case "print-plan": printPlan(); break;
      default: break;
    }
  }

  function onDocumentClick(event) {
    var close = event.target.closest("[data-close]");
    if (close) {
      var dialog = close.closest("dialog");
      if (dialog) dialog.close();
      return;
    }

    var actionElement = event.target.closest("[data-action]");
    if (actionElement) {
      event.preventDefault();
      handleAction(actionElement.dataset.action, actionElement);
      return;
    }

    var row = event.target.closest(".tree-row");
    if (row && !event.target.closest("button, a, input, select")) {
      selectRow(row.dataset.id);
      return;
    }

    var planAction = event.target.closest("[data-plan-action]");
    if (planAction) {
      handlePlanAction(planAction);
    }
  }

  function onDocumentKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      if (!activePlan()) return;
      event.preventDefault();
      $("#searchInput").focus();
      $("#searchInput").select();
      return;
    }

    if (event.key === "Escape" && document.activeElement === $("#searchInput") && $("#searchInput").value) {
      event.preventDefault();
      clearSearch();
      return;
    }

    var target = event.target;
    if (target.closest("input, select, textarea")) return;
    if (target.closest("button, a")) return;
    var row = target.closest(".tree-row");
    if (!row) return;
    var rows = $$(".tree-row", $("#treeBody"));
    var index = rows.indexOf(row);
    var id = row.dataset.id;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (rows[index + 1]) focusRow(rows[index + 1]);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (rows[index - 1]) focusRow(rows[index - 1]);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      var expanded = row.getAttribute("aria-expanded");
      if (expanded === "false") {
        toggleAccount(id);
      } else if (rows[index + 1]) {
        focusRow(rows[index + 1]);
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (row.getAttribute("aria-expanded") === "true") {
        toggleAccount(id);
      } else {
        var level = Number(row.getAttribute("aria-level") || 1);
        for (var i = index - 1; i >= 0; i -= 1) {
          if (Number(rows[i].getAttribute("aria-level") || 1) < level) {
            focusRow(rows[i]);
            break;
          }
        }
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      openAccountDialog("edit", id);
    }
  }

  function bindEvents() {
    $("#newPlanBtn").addEventListener("click", function () { openPlanDialog("basic"); });
    $("#importBtn").addEventListener("click", openImportDialog);
    $("#exportBtn").addEventListener("click", openExportDialog);
    $("#helpBtn").addEventListener("click", function () { showModal("dialogHelp"); });
    $("#welcomeNew").addEventListener("click", function () { openPlanDialog("basic"); });
    $("#welcomeImport").addEventListener("click", openImportDialog);
    $("#welcomeVennif").addEventListener("click", function () { openPlanDialog("vennif"); });

    $("#searchInput").addEventListener("input", function () {
      state.ui.query = this.value;
      $("#searchClear").hidden = !this.value;
      renderTree(activePlan());
    });

    $("#searchClear").addEventListener("click", clearSearch);

    $("#planForm").addEventListener("submit", onPlanSubmit);
    $("#metaForm").addEventListener("submit", onMetaSubmit);
    $("#accountForm").addEventListener("submit", onAccountSubmit);
    $("#accountParent").addEventListener("change", onParentChange);
    $("#accountType").addEventListener("change", updateAccountTypeHint);
    $("#accountDeleteBtn").addEventListener("click", function () {
      if (state.ui.editingAccountId) confirmDeleteAccount(state.ui.editingAccountId);
    });

    $$('input[name="template"]', $("#planForm")).forEach(function (radio) {
      radio.addEventListener("change", updateTemplateUi);
    });

    $("#templateGrid").addEventListener("click", function (event) {
      var card = event.target.closest(".template-card");
      if (!card) return;
      var radio = card.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
        updateTemplateUi();
      }
    });

    $("#accountAdvanced").addEventListener("toggle", function () {
      if (this.open) { /* la sección se abre */ }
    });

    $("#treeBody").addEventListener("focusin", function (event) {
      var row = event.target.closest(".tree-row");
      if (row) selectRow(row.dataset.id);
    });

    $("#treeBody").addEventListener("dblclick", function (event) {
      var row = event.target.closest(".tree-row");
      if (row && !event.target.closest("button")) openAccountDialog("edit", row.dataset.id);
    });

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onDocumentKeyDown);

    /* Cerrar diálogos informativos al hacer clic fuera. */
    ["dialogHelp", "dialogValidation", "dialogExport", "dialogPlans", "dialogImport"].forEach(function (id) {
      var dialog = document.getElementById(id);
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
      });
    });

    /* Planes */
    $("#plansNewBtn").addEventListener("click", function () {
      closeModal("dialogPlans");
      openPlanDialog("basic");
    });
    $("#plansImportBtn").addEventListener("click", function () {
      closeModal("dialogPlans");
      openImportDialog();
    });
    /* Importación */
    var dropzone = $("#importDropzone");
    var fileInput = $("#importFile");
    dropzone.addEventListener("click", function () { fileInput.click(); });
    dropzone.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener("change", function () {
      if (this.files && this.files[0]) handleImportFile(this.files[0]);
    });
    ["dragenter", "dragover"].forEach(function (name) {
      dropzone.addEventListener(name, function (event) {
        event.preventDefault();
        dropzone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach(function (name) {
      dropzone.addEventListener(name, function (event) {
        event.preventDefault();
        dropzone.classList.remove("dragover");
      });
    });
    dropzone.addEventListener("drop", function (event) {
      if (event.dataTransfer.files && event.dataTransfer.files[0]) {
        handleImportFile(event.dataTransfer.files[0]);
      }
    });
    $("#importConfirm").addEventListener("click", onImportConfirm);

    /* Exportación */
    $("#exportJsonBtn").addEventListener("click", exportJson);
    $("#exportErpnextBtn").addEventListener("click", exportErpnext);
    $("#exportFlatBtn").addEventListener("click", exportFlat);
    $("#completeErpnextBtn").addEventListener("click", completeErpnext);
    $("#printBtn").addEventListener("click", printPlan);

    window.addEventListener("pagehide", flushSave);
  }

  /* ------------------------------------------------------------------ */
  /* Arranque                                                            */
  /* ------------------------------------------------------------------ */

  function populateLists() {
    $("#currencyList").innerHTML = C.CURRENCIES.map(function (code) {
      return '<option value="' + esc(code) + '">' + esc(code) + " — " + esc(currencyName(code)) + "</option>";
    }).join("");
    $("#countryList").innerHTML = C.COUNTRIES.map(function (country) {
      return '<option value="' + esc(country) + '"></option>';
    }).join("");
  }

  function init() {
    populateLists();
    bindEvents();
    state.store = loadStore();
    var plan = activePlan();
    if (plan) {
      expandRoots(plan);
      state.ui.selectedId = null;
    }
    renderAll();
    if (!storageOk) {
      toast("No se pudo leer el almacenamiento local. Los cambios de esta sesión no se guardarán automáticamente.", "error");
    }
  }

  init();
})();
