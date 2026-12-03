/*!
 * Plan de Cuentas — núcleo independiente de ERPNext v15
 * Sin dependencias. Funciona en navegador (window.CoaCore) y en Node (module.exports).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CoaCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var APP_FORMAT = "plan-cuentas-erpnext";
  var APP_VERSION = 1;
  var ERPNEXT_VERSION = "v15";

  var ROOT_TYPES = ["Asset", "Liability", "Equity", "Income", "Expense"];

  var ROOT_TYPE_LABELS = {
    Asset: "Activo",
    Liability: "Pasivo",
    Equity: "Patrimonio",
    Income: "Ingresos",
    Expense: "Gastos",
  };

  var ROOT_TYPE_REPORT = {
    Asset: "Balance Sheet",
    Liability: "Balance Sheet",
    Equity: "Balance Sheet",
    Income: "Profit and Loss",
    Expense: "Profit and Loss",
  };

  /* Tipos de cuenta del DocType Account de ERPNext v15.127.0 (rama version-15). */
  var ACCOUNT_TYPES = [
    "Accumulated Depreciation",
    "Asset Received But Not Billed",
    "Bank",
    "Cash",
    "Chargeable",
    "Capital Work in Progress",
    "Cost of Goods Sold",
    "Current Asset",
    "Current Liability",
    "Depreciation",
    "Direct Expense",
    "Direct Income",
    "Equity",
    "Expense Account",
    "Expenses Included In Asset Valuation",
    "Expenses Included In Valuation",
    "Fixed Asset",
    "Income Account",
    "Indirect Expense",
    "Indirect Income",
    "Liability",
    "Payable",
    "Receivable",
    "Round Off",
    "Round Off for Opening",
    "Stock",
    "Stock Adjustment",
    "Stock Received But Not Billed",
    "Service Received But Not Billed",
    "Tax",
    "Temporary",
  ];

  var ACCOUNT_TYPE_LABELS = {
    "": "Sin tipo específico",
    "Accumulated Depreciation": "Depreciación acumulada",
    "Asset Received But Not Billed": "Activos recibidos no facturados",
    Bank: "Banco",
    Cash: "Caja",
    Chargeable: "Cargable a terceros",
    "Capital Work in Progress": "Obras en curso",
    "Cost of Goods Sold": "Costo de ventas",
    "Current Asset": "Activo corriente",
    "Current Liability": "Pasivo corriente",
    Depreciation: "Gasto por depreciación",
    "Direct Expense": "Gasto directo",
    "Direct Income": "Ingreso directo",
    Equity: "Patrimonio",
    "Expense Account": "Cuenta de gasto",
    "Expenses Included In Asset Valuation": "Gastos en valoración de activos",
    "Expenses Included In Valuation": "Gastos en valoración de inventario",
    "Fixed Asset": "Activo fijo",
    "Income Account": "Cuenta de ingreso",
    "Indirect Expense": "Gasto indirecto",
    "Indirect Income": "Ingreso indirecto",
    Liability: "Pasivo",
    Payable: "Cuenta por pagar",
    Receivable: "Cuenta por cobrar",
    "Round Off": "Redondeo",
    "Round Off for Opening": "Redondeo de apertura",
    Stock: "Inventario",
    "Stock Adjustment": "Ajuste de inventario",
    "Stock Received But Not Billed": "Inventario recibido no facturado",
    "Service Received But Not Billed": "Servicios recibidos no facturados",
    Tax: "Impuesto",
    Temporary: "Temporal",
  };

  var ACCOUNT_TYPE_HINTS = {
    "": "Sin tipo: la cuenta no aparece en selectores automáticos de ERPNext.",
    "Accumulated Depreciation": "Contra-activo: depreciación acumulada de activos fijos.",
    "Asset Received But Not Billed": "Activos recibidos pendientes de factura del proveedor.",
    Bank: "Cuenta bancaria; se usa en conciliación y pagos.",
    Cash: "Caja o efectivo; se usa en pagos y cobros en efectivo.",
    Chargeable: "Gasto o costo recuperable de un tercero.",
    "Capital Work in Progress": "Activos en construcción o montaje, aún no capitalizados.",
    "Cost of Goods Sold": "Costo directo de los bienes vendidos.",
    "Current Asset": "Activo realizable en el corto plazo.",
    "Current Liability": "Obligación exigible en el corto plazo.",
    Depreciation: "Gasto por depreciación del período.",
    "Direct Expense": "Gasto directamente vinculado a la operación.",
    "Direct Income": "Ingreso directamente vinculado a la operación.",
    Equity: "Patrimonio de los socios o accionistas.",
    "Expense Account": "Cuenta de gasto general.",
    "Expenses Included In Asset Valuation": "Gastos capitalizados como parte del costo de un activo.",
    "Expenses Included In Valuation": "Gastos incluidos en la valoración del inventario.",
    "Fixed Asset": "Bienes de uso sujetos a depreciación.",
    "Income Account": "Cuenta de ingreso general.",
    "Indirect Expense": "Gasto no vinculado directamente a la operación.",
    "Indirect Income": "Ingreso no vinculado directamente a la operación.",
    Liability: "Obligación con terceros.",
    Payable: "Deuda con proveedores; cuenta por pagar por defecto.",
    Receivable: "Deuda de clientes; cuenta por cobrar por defecto.",
    "Round Off": "Ajuste por diferencias de redondeo.",
    "Round Off for Opening": "Ajuste de redondeo para saldos de apertura.",
    Stock: "Inventario valorizado; cuenta de existencias.",
    "Stock Adjustment": "Ajustes por diferencias o mermas de inventario.",
    "Stock Received But Not Billed": "Inventario recibido pendiente de factura.",
    "Service Received But Not Billed": "Servicios recibidos pendientes de factura.",
    Tax: "Cuenta de impuestos (IVA, ISLR, IGTF u otros).",
    Temporary: "Cuenta temporal para apertura o migración de saldos.",
  };

  /* Alias habituales en español para pegar/editar archivos a mano. */
  var ACCOUNT_TYPE_ALIASES = {
    "por cobrar": "Receivable",
    "cuentas por cobrar": "Receivable",
    "cuenta por cobrar": "Receivable",
    clientes: "Receivable",
    "por pagar": "Payable",
    "cuentas por pagar": "Payable",
    "cuenta por pagar": "Payable",
    proveedores: "Payable",
    banco: "Bank",
    bancos: "Bank",
    caja: "Cash",
    efectivo: "Cash",
    inventario: "Stock",
    inventarios: "Stock",
    existencias: "Stock",
    impuesto: "Tax",
    impuestos: "Tax",
    "activo fijo": "Fixed Asset",
    "activos fijos": "Fixed Asset",
    "depreciacion acumulada": "Accumulated Depreciation",
    "gasto por depreciacion": "Depreciation",
    "gastos por depreciacion": "Depreciation",
    "costo de ventas": "Cost of Goods Sold",
    "costos de ventas": "Cost of Goods Sold",
    redondeo: "Round Off",
    temporal: "Temporary",
    "activo corriente": "Current Asset",
    "pasivo corriente": "Current Liability",
    patrimonio: "Equity",
    pasivo: "Liability",
  };

  var MANDATORY_ACCOUNT_TYPES = [
    "Cost of Goods Sold",
    "Depreciation",
    "Fixed Asset",
    "Payable",
    "Receivable",
    "Stock Adjustment",
    "Bank",
    "Cash",
    "Stock",
  ];

  var MANDATORY_TYPE_ROOTS = {
    "Cost of Goods Sold": "Expense",
    Depreciation: "Expense",
    "Fixed Asset": "Asset",
    Payable: "Liability",
    Receivable: "Asset",
    "Stock Adjustment": "Expense",
    Bank: "Asset",
    Cash: "Asset",
    Stock: "Asset",
  };

  var MANDATORY_TYPE_NAMES = {
    "Cost of Goods Sold": "Costo de Ventas",
    Depreciation: "Gasto por Depreciación",
    "Fixed Asset": "Activos Fijos",
    Payable: "Cuentas por Pagar",
    Receivable: "Cuentas por Cobrar",
    "Stock Adjustment": "Ajuste de Inventario",
    Bank: "Banco",
    Cash: "Caja",
    Stock: "Inventario",
  };

  var CURRENCIES = [
    "VES", "USD", "EUR", "COP", "ARS", "CLP", "PEN", "MXN", "BRL", "PYG",
    "UYU", "BOB", "DOP", "CRC", "GTQ", "HNL", "NIO", "PAB", "CAD", "GBP",
    "CHF", "CNY", "JPY", "INR", "AUD", "NZD", "ZAR", "RUB", "TRY", "AED",
    "SAR", "ILS", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RON", "BGN",
    "ISK", "THB", "SGD", "HKD", "KRW", "MYR", "IDR", "PHP", "VND", "EGP",
  ];

  var COUNTRIES = [
    "Venezuela", "Colombia", "Perú", "Ecuador", "Bolivia", "Chile", "Argentina",
    "Uruguay", "Paraguay", "México", "Guatemala", "Honduras", "El Salvador",
    "Nicaragua", "Costa Rica", "Panamá", "República Dominicana", "Cuba", "España",
    "Estados Unidos", "Canadá", "Brasil", "Portugal", "Reino Unido", "Alemania",
    "Francia", "Italia", "Países Bajos", "China", "Japón", "India",
  ];

  var COUNTRY_BY_CODE = {
    ve: "Venezuela", co: "Colombia", pe: "Perú", ec: "Ecuador", bo: "Bolivia",
    cl: "Chile", ar: "Argentina", uy: "Uruguay", py: "Paraguay", mx: "México",
    gt: "Guatemala", hn: "Honduras", sv: "El Salvador", ni: "Nicaragua",
    cr: "Costa Rica", pa: "Panamá", do: "República Dominicana", cu: "Cuba",
    es: "España", us: "Estados Unidos", ca: "Canadá", br: "Brasil", pt: "Portugal",
    gb: "Reino Unido", de: "Alemania", fr: "Francia", it: "Italia", cn: "China",
    jp: "Japón", in: "India",
  };

  var ROOT_TYPE_ALIASES = {
    asset: "Asset", activo: "Asset", "activo corriente": "Asset",
    "activo no corriente": "Asset",
    liability: "Liability", pasivo: "Liability", "pasivo corriente": "Liability",
    "pasivo no corriente": "Liability",
    equity: "Equity", patrimonio: "Equity", capital: "Equity",
    income: "Income", ingreso: "Income", ingresos: "Income", revenue: "Income",
    expense: "Expense", gasto: "Expense", gastos: "Expense", egreso: "Expense",
    egresos: "Expense", costo: "Expense", costos: "Expense", cost: "Expense",
  };

  var ROOT_NAMES_ES = {
    Asset: "Activo",
    Liability: "Pasivo",
    Equity: "Patrimonio",
    Income: "Ingresos",
    Expense: "Gastos",
  };

  var META_KEYS = {
    account_name: 1, account_number: 1, account_type: 1, root_type: 1,
    is_group: 1, tax_rate: 1, account_currency: 1, report_type: 1,
    freeze_account: 1, balance_must_be: 1, disabled: 1, include_in_gross: 1,
  };

  var ALLOWED_PATCH_KEYS = [
    "name", "number", "parentId", "isGroup", "rootType", "accountType",
    "currency", "taxRate", "frozen", "balanceMustBe", "disabled", "includeInGross",
  ];

  /* ------------------------------------------------------------------ */
  /* Utilidades generales                                                */
  /* ------------------------------------------------------------------ */

  var uidCounter = 0;

  function uid(prefix) {
    uidCounter += 1;
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return prefix + "_" + crypto.randomUUID();
    }
    return (
      prefix + "_" + Date.now().toString(36) + "_" +
      uidCounter.toString(36) + "_" +
      Math.random().toString(36).slice(2, 8)
    );
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function norm(value) {
    return String(value == null ? "" : value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function normMatch(value) {
    return String(value == null ? "" : value).trim().toLowerCase();
  }

  function text(value) {
    return String(value == null ? "" : value).trim();
  }

  function asBool(value) {
    if (typeof value === "boolean") return value;
    var s = norm(value);
    return s === "1" || s === "true" || s === "yes" || s === "si" || s === "y" ||
      s === "sí" || s === "verdadero";
  }

  function asNumber(value, fallback) {
    if (value === "" || value == null) return fallback;
    var n = Number(String(value).replace(",", "."));
    return Number.isFinite(n) ? n : fallback;
  }

  function asInteger(value) {
    var n = parseInt(String(value == null ? "" : value), 10);
    return Number.isFinite(n) ? n : 0;
  }

  function roundType(value) {
    var key = norm(value);
    if (!key) return "";
    if (ROOT_TYPES.indexOf(value) !== -1) return value;
    return ROOT_TYPE_ALIASES[key] || "";
  }

  function accountTypeFrom(value) {
    var raw = text(value);
    if (!raw) return "";
    var direct = ACCOUNT_TYPES.find(function (t) { return norm(t) === norm(raw); });
    if (direct) return direct;
    var byLabel = ACCOUNT_TYPES.find(function (t) {
      return norm(ACCOUNT_TYPE_LABELS[t]) === norm(raw);
    });
    if (byLabel) return byLabel;
    var alias = ACCOUNT_TYPE_ALIASES[norm(raw)];
    if (alias) return alias;
    if (norm(raw) === "ninguno" || norm(raw) === "sin tipo" || norm(raw) === "none") return "";
    return "";
  }

  var ACCOUNT_TYPE_SET = Object.create(null);
  ACCOUNT_TYPES.forEach(function (t) { ACCOUNT_TYPE_SET[t] = true; });

  var ROOT_TYPE_SET = Object.create(null);
  ROOT_TYPES.forEach(function (t) { ROOT_TYPE_SET[t] = true; });

  function accountTypeLabel(value) {
    if (!value) return ACCOUNT_TYPE_LABELS[""];
    return ACCOUNT_TYPE_LABELS[value] || value;
  }

  function rootTypeLabel(value) {
    return ROOT_TYPE_LABELS[value] || value || "Sin tipo raíz";
  }

  function reportTypeFor(rootType) {
    return ROOT_TYPE_REPORT[rootType] || "";
  }

  function slugify(value) {
    return norm(value)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70) || "plan-de-cuentas";
  }

  function mostCommon(values) {
    var counts = new Map();
    var best = "";
    var bestCount = 0;
    values.forEach(function (raw) {
      var v = text(raw).toUpperCase();
      if (!v) return;
      var n = (counts.get(v) || 0) + 1;
      counts.set(v, n);
      if (n > bestCount) {
        best = v;
        bestCount = n;
      }
    });
    return best;
  }

  /* Solo se infiere una moneda de plan cuando domina claramente en el archivo.
     Evita tomar una cuenta en USD aislada como moneda de todo el plan. */
  function inferPlanCurrency(values) {
    var total = values.length;
    if (!total) return "";
    var counts = new Map();
    values.forEach(function (raw) {
      var key = text(raw).toUpperCase();
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    var best = "";
    var bestCount = 0;
    counts.forEach(function (count, code) {
      if (code && count > bestCount) {
        best = code;
        bestCount = count;
      }
    });
    return bestCount > total / 2 ? best : "";
  }

  function stripExtension(filename) {
    return String(filename || "").replace(/\.[^.]+$/, "");
  }

  function basePlanName(filename) {
    var base = stripExtension(filename || "").replace(/[_-]+/g, " ").trim();
    return base || "Plan importado";
  }

  /* ------------------------------------------------------------------ */
  /* Modelo de cuentas                                                   */
  /* ------------------------------------------------------------------ */

  function normalizeAccount(raw) {
    var accountTypeRaw = text(raw.accountType != null ? raw.accountType : raw.account_type);
    var normalizedType = accountTypeFrom(accountTypeRaw);
    var rootTypeRaw = text(raw.rootType != null ? raw.rootType : raw.root_type);
    var normalizedRoot = roundType(rootTypeRaw);
    var balance = text(raw.balanceMustBe != null ? raw.balanceMustBe : raw.balance_must_be);
    var balanceNorm = norm(balance);
    if (balanceNorm === "debe" || balanceNorm === "debito" || balanceNorm === "débito") balance = "Debit";
    else if (balanceNorm === "haber" || balanceNorm === "credito" || balanceNorm === "crédito") balance = "Credit";
    else if (balance !== "Debit" && balance !== "Credit") balance = "";

    var currency = text(raw.currency != null ? raw.currency : raw.account_currency).toUpperCase();

    return {
      id: text(raw.id) || uid("acc"),
      name: text(raw.name != null ? raw.name : raw.account_name),
      number: text(raw.number != null ? raw.number : raw.account_number),
      parentId: raw.parentId != null ? raw.parentId : (raw.parent_id != null ? raw.parent_id : null),
      isGroup: asBool(raw.isGroup != null ? raw.isGroup : raw.is_group),
      rootType: normalizedRoot || rootTypeRaw,
      accountType: normalizedType || accountTypeRaw,
      currency: currency,
      taxRate: asNumber(raw.taxRate != null ? raw.taxRate : raw.tax_rate, 0),
      frozen: asBool(raw.frozen != null ? raw.frozen : raw.freeze_account),
      balanceMustBe: balance,
      disabled: asBool(raw.disabled),
      includeInGross: asBool(raw.includeInGross != null ? raw.includeInGross : raw.include_in_gross),
    };
  }

  function createPlan(meta, rows) {
    meta = meta || {};
    var plan = {
      id: uid("plan"),
      name: text(meta.name) || "Plan de Cuentas",
      company: text(meta.company),
      country: text(meta.country),
      currency: text(meta.currency).toUpperCase(),
      notes: text(meta.notes),
      createdAt: meta.createdAt || nowIso(),
      updatedAt: meta.updatedAt || nowIso(),
      accounts: [],
    };

    var keyToId = new Map();
    (rows || []).forEach(function (row, index) {
      var key = row.key != null ? String(row.key) : String(row.number || row.name || index);
      var parentId = row.parent ? keyToId.get(String(row.parent)) : null;
      if (row.parent && !parentId) {
        throw new Error(
          'Plantilla inválida: la cuenta "' + row.name + '" apunta a un padre inexistente ("' + row.parent + '").'
        );
      }
      var account = normalizeAccount({
        id: uid("acc"),
        name: row.name,
        number: row.number,
        parentId: parentId,
        isGroup: row.isGroup,
        rootType: row.rootType,
        accountType: row.accountType,
        currency: row.currency,
        taxRate: row.taxRate,
        frozen: row.frozen,
        balanceMustBe: row.balanceMustBe,
        disabled: row.disabled,
        includeInGross: row.includeInGross,
      });
      if (!parentId) account.isGroup = true;
      plan.accounts.push(account);
      keyToId.set(key, account.id);
    });

    syncDerived(plan);
    return plan;
  }

  function syncDerived(plan) {
    var byId = new Map();
    var children = new Map();
    plan.accounts.forEach(function (a) {
      byId.set(a.id, a);
      if (a.parentId) {
        if (!children.has(a.parentId)) children.set(a.parentId, []);
        children.get(a.parentId).push(a);
      }
    });

    plan.accounts.forEach(function (a) {
      if (children.has(a.id) && children.get(a.id).length) a.isGroup = true;
    });

    var visited = new Set();
    plan.accounts.forEach(function (rootAccount) {
      if (rootAccount.parentId && byId.has(rootAccount.parentId)) return;
      var stack = [{ account: rootAccount, rootType: rootAccount.rootType }];
      while (stack.length) {
        var item = stack.pop();
        var acc = item.account;
        if (visited.has(acc.id)) continue;
        visited.add(acc.id);
        acc.rootType = item.rootType;
        var kids = children.get(acc.id) || [];
        for (var i = kids.length - 1; i >= 0; i--) {
          stack.push({ account: kids[i], rootType: item.rootType });
        }
      }
    });

    plan.updatedAt = nowIso();
    return plan;
  }

  function findAccount(plan, id) {
    return plan.accounts.find(function (a) { return a.id === id; }) || null;
  }

  function hasChildren(plan, id) {
    return plan.accounts.some(function (a) { return a.parentId === id; });
  }

  function getDescendantIds(plan, id) {
    var result = [];
    var stack = [id];
    var guard = new Set();
    while (stack.length) {
      var current = stack.pop();
      if (guard.has(current)) continue;
      guard.add(current);
      plan.accounts.forEach(function (a) {
        if (a.parentId === current) {
          result.push(a.id);
          stack.push(a.id);
        }
      });
    }
    return result;
  }

  function getAncestorIds(plan, id) {
    var byId = new Map(plan.accounts.map(function (a) { return [a.id, a]; }));
    var result = [];
    var current = byId.get(id);
    var guard = new Set();
    while (current && current.parentId && byId.has(current.parentId)) {
      if (guard.has(current.parentId)) break;
      guard.add(current.parentId);
      result.unshift(current.parentId);
      current = byId.get(current.parentId);
    }
    return result;
  }

  function isDescendantOf(plan, candidateId, ancestorId) {
    if (!candidateId) return false;
    var current = findAccount(plan, candidateId);
    var guard = new Set();
    while (current && current.parentId) {
      if (current.parentId === ancestorId) return true;
      if (guard.has(current.parentId)) return false;
      guard.add(current.parentId);
      current = findAccount(plan, current.parentId);
    }
    return false;
  }

  function buildTree(plan) {
    var byId = new Map();
    var childrenMap = new Map();
    var indexMap = new Map();
    plan.accounts.forEach(function (a, index) {
      byId.set(a.id, a);
      indexMap.set(a.id, index);
    });
    plan.accounts.forEach(function (a) {
      if (a.parentId && byId.has(a.parentId)) {
        if (!childrenMap.has(a.parentId)) childrenMap.set(a.parentId, []);
        childrenMap.get(a.parentId).push(a);
      }
    });
    childrenMap.forEach(function (list) {
      list.sort(function (a, b) { return indexMap.get(a.id) - indexMap.get(b.id); });
    });

    var visited = new Set();
    function makeNode(account, depth, ancestry) {
      visited.add(account.id);
      var kids = (childrenMap.get(account.id) || []).filter(function (child) {
        return !ancestry.has(child.id);
      }).map(function (child) {
        var nextAncestry = new Set(ancestry);
        nextAncestry.add(child.id);
        return makeNode(child, depth + 1, nextAncestry);
      });
      return {
        account: account,
        children: kids,
        depth: depth,
        hasChildren: kids.length > 0,
        orphan: false,
        cycle: false,
      };
    }

    var roots = plan.accounts.filter(function (a) {
      return !a.parentId || !byId.has(a.parentId);
    });

    var tree = roots.map(function (rootAccount) {
      var node = makeNode(rootAccount, 0, new Set([rootAccount.id]));
      node.orphan = !!rootAccount.parentId && !byId.has(rootAccount.parentId);
      return node;
    });

    /* Cuentas atrapadas en ciclos: mostrarlas como raíz para poder corregirlas. */
    plan.accounts.forEach(function (a) {
      if (!visited.has(a.id)) {
        var node = makeNode(a, 0, new Set([a.id]));
        node.cycle = true;
        tree.push(node);
      }
    });

    return tree;
  }

  function walkTree(tree, callback, depth) {
    depth = depth || 0;
    tree.forEach(function (node) {
      callback(node, depth);
      walkTree(node.children, callback, depth + 1);
    });
  }

  function flattenTree(plan) {
    var list = [];
    function walk(nodes, parent) {
      nodes.forEach(function (node) {
        list.push({ account: node.account, depth: node.depth, parent: parent, node: node });
        walk(node.children, node.account);
      });
    }
    walk(buildTree(plan), null);
    return list;
  }

  function accountPath(plan, id, separator) {
    separator = separator || " / ";
    var byId = new Map(plan.accounts.map(function (a) { return [a.id, a]; }));
    var names = [];
    var current = byId.get(id);
    var guard = new Set();
    while (current && !guard.has(current.id)) {
      guard.add(current.id);
      names.unshift(current.name);
      current = current.parentId ? byId.get(current.parentId) : null;
    }
    return names.join(separator);
  }

  function importKey(account) {
    return account.number ? account.number + " - " + account.name : account.name;
  }

  function accountKey(account) {
    return normMatch(importKey(account));
  }

  function suggestNumber(plan, parentId) {
    var parent = parentId ? findAccount(plan, parentId) : null;
    var siblings = plan.accounts.filter(function (a) {
      return (a.parentId || null) === (parentId || null);
    });
    var numbers = siblings.map(function (a) { return text(a.number); }).filter(Boolean);

    if (!parent) {
      var rootNums = plan.accounts
        .filter(function (a) { return !a.parentId; })
        .map(function (a) { return parseInt(a.number, 10); })
        .filter(Number.isFinite);
      return String(rootNums.length ? Math.max.apply(null, rootNums) + 1 : plan.accounts.filter(function (a) { return !a.parentId; }).length + 1);
    }

    var parentNumber = text(parent.number);
    if (!parentNumber) {
      var numeric = numbers.map(function (n) { return parseInt(n, 10); }).filter(Number.isFinite);
      return String(numeric.length ? Math.max.apply(null, numeric) + 1 : 1);
    }

    if (parentNumber.indexOf(".") !== -1 || numbers.some(function (n) { return n.indexOf(".") !== -1; })) {
      var prefix = parentNumber.replace(/\.+$/, "") + ".";
      var segments = [];
      numbers.forEach(function (n) {
        if (n.indexOf(prefix) === 0) {
          var rest = n.slice(prefix.length);
          if (/^\d+$/.test(rest)) segments.push({ value: parseInt(rest, 10), width: rest.length });
        }
      });
      var width = segments.length ? Math.max.apply(null, segments.map(function (s) { return s.width; })) : 2;
      var max = segments.length ? Math.max.apply(null, segments.map(function (s) { return s.value; })) : 0;
      return prefix + String(max + 1).padStart(width, "0");
    }

    var candidates = [];
    numbers.forEach(function (n) {
      if (/^\d+$/.test(n) && n.indexOf(parentNumber) === 0 && parseInt(n, 10) > parseInt(parentNumber, 10)) {
        candidates.push({ value: parseInt(n, 10), width: n.length });
      }
    });
    if (candidates.length) {
      var candidateWidth = Math.max.apply(null, candidates.map(function (c) { return c.width; }));
      var next = String(Math.max.apply(null, candidates.map(function (c) { return c.value; })) + 1)
        .padStart(candidateWidth, "0");
      if (next.indexOf(parentNumber) === 0) return next;
    }
    return parentNumber + (parentNumber.length % 2 === 0 ? "01" : "1");
  }

  function uniqueAccountName(plan, base, excludeId) {
    var name = text(base) || "Cuenta";
    var exists = function (candidate) {
      return plan.accounts.some(function (a) {
        return a.id !== excludeId && norm(a.name) === norm(candidate);
      });
    };
    if (!exists(name)) return name;
    var i = 2;
    while (exists(name + " (" + i + ")")) i += 1;
    return name + " (" + i + ")";
  }

  function assertAccountData(plan, candidate, originalId) {
    if (!candidate.name) throw new Error("El nombre de la cuenta es obligatorio.");
    if (candidate.name.length > 140) throw new Error("El nombre de la cuenta no puede superar 140 caracteres.");

    var byId = new Map(plan.accounts.map(function (a) { return [a.id, a]; }));
    var parent = null;
    if (candidate.parentId) {
      parent = byId.get(candidate.parentId);
      if (!parent) throw new Error("La cuenta padre seleccionada no existe.");
      if (parent.id === candidate.id) throw new Error("Una cuenta no puede ser su propia cuenta padre.");
      if (originalId && isDescendantOf(plan, candidate.parentId, originalId)) {
        throw new Error("No puedes mover una cuenta dentro de una de sus propias subcuentas.");
      }
    }

    if (candidate.accountType && !ACCOUNT_TYPE_SET[candidate.accountType]) {
      throw new Error('El tipo de cuenta "' + candidate.accountType + '" no es válido en ERPNext v15.');
    }
    if (!candidate.parentId && candidate.rootType && !ROOT_TYPE_SET[candidate.rootType]) {
      throw new Error('El tipo raíz "' + candidate.rootType + '" no es válido.');
    }
    if (!candidate.parentId && !candidate.rootType) {
      throw new Error("Una cuenta raíz necesita un tipo raíz (Activo, Pasivo, Patrimonio, Ingresos o Gastos).");
    }
    if (candidate.currency && !/^[A-Z]{3}$/.test(candidate.currency)) {
      throw new Error("La moneda debe ser un código ISO de tres letras (por ejemplo VES o USD).");
    }
    if (!Number.isFinite(candidate.taxRate) || candidate.taxRate < 0) {
      throw new Error("La tasa de impuesto debe ser un número mayor o igual a cero.");
    }

    var key = accountKey(candidate);
    plan.accounts.forEach(function (other) {
      if (other.id === originalId) return;
      if (other.number && candidate.number && other.number === candidate.number) {
        throw new Error('El número "' + candidate.number + '" ya lo usa la cuenta "' + other.name + '".');
      }
      if (accountKey(other) === key) {
        throw new Error(
          'Ya existe una cuenta con la misma clave de importación ("' + importKey(candidate) + '"): "' + other.name + '".'
        );
      }
    });

    if (!candidate.isGroup && hasChildren(plan, candidate.id)) {
      throw new Error("No puedes convertir en cuenta de mayor una cuenta que tiene subcuentas.");
    }
    return parent;
  }

  function addAccount(plan, data) {
    var account = normalizeAccount({
      id: uid("acc"),
      name: data.name,
      number: data.number,
      parentId: data.parentId || null,
      isGroup: data.isGroup,
      rootType: data.rootType,
      accountType: data.accountType,
      currency: data.currency,
      taxRate: data.taxRate,
      frozen: data.frozen,
      balanceMustBe: data.balanceMustBe,
      disabled: data.disabled,
      includeInGross: data.includeInGross,
    });
    var parent = assertAccountData(plan, account, null);
    if (parent && !parent.isGroup) parent.isGroup = true;
    if (!account.parentId) account.isGroup = true;
    plan.accounts.push(account);
    syncDerived(plan);
    plan.updatedAt = nowIso();
    return account;
  }

  function updateAccount(plan, id, patch) {
    var account = findAccount(plan, id);
    if (!account) throw new Error("La cuenta no existe.");

    var candidate = clone(account);
    ALLOWED_PATCH_KEYS.forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(patch, key)) candidate[key] = patch[key];
    });
    candidate.name = text(candidate.name);
    candidate.number = text(candidate.number);
    candidate.currency = text(candidate.currency).toUpperCase();
    candidate.accountType = text(candidate.accountType);
    candidate.rootType = text(candidate.rootType);
    candidate.taxRate = asNumber(candidate.taxRate, 0);
    if (!candidate.parentId) candidate.isGroup = true;

    var parent = assertAccountData(plan, candidate, id);
    if (parent && !parent.isGroup) parent.isGroup = true;

    Object.assign(account, candidate);
    syncDerived(plan);
    plan.updatedAt = nowIso();
    return account;
  }

  function deleteAccount(plan, id) {
    if (!findAccount(plan, id)) throw new Error("La cuenta no existe.");
    var ids = new Set(getDescendantIds(plan, id).concat([id]));
    plan.accounts = plan.accounts.filter(function (a) { return !ids.has(a.id); });
    syncDerived(plan);
    plan.updatedAt = nowIso();
    return ids.size;
  }

  function clonePlan(plan) {
    var copy = clone(plan);
    copy.id = uid("plan");
    copy.name = plan.name + " (copia)";
    copy.createdAt = nowIso();
    copy.updatedAt = nowIso();
    var idMap = new Map();
    copy.accounts.forEach(function (a) {
      var newId = uid("acc");
      idMap.set(a.id, newId);
      a.id = newId;
    });
    copy.accounts.forEach(function (a) {
      if (a.parentId) a.parentId = idMap.get(a.parentId) || null;
    });
    return copy;
  }

  function uniquePlanName(plans, baseName) {
    var base = text(baseName) || "Plan de Cuentas";
    if (!plans.some(function (p) { return norm(p.name) === norm(base); })) return base;
    var i = 2;
    while (plans.some(function (p) { return norm(p.name) === norm(base + " (" + i + ")"); })) i += 1;
    return base + " (" + i + ")";
  }

  /* ------------------------------------------------------------------ */
  /* Validación                                                          */
  /* ------------------------------------------------------------------ */

  function validatePlan(plan) {
    var errors = [];
    var warnings = [];
    var byId = new Map();

    function addError(code, message, accountId) {
      errors.push({ severity: "error", code: code, message: message, accountId: accountId || null });
    }
    function addWarning(code, message, accountId) {
      warnings.push({ severity: "warning", code: code, message: message, accountId: accountId || null });
    }

    if (!text(plan.name)) addError("plan-name", "El plan necesita un nombre.");
    if (plan.currency && !/^[A-Z]{3}$/.test(plan.currency)) {
      addError("plan-currency", "La moneda del plan debe ser un código ISO de tres letras.");
    }
    if (!plan.accounts.length) addWarning("empty", "El plan todavía no tiene cuentas.");

    plan.accounts.forEach(function (a) {
      if (byId.has(a.id)) addError("duplicate-id", 'Hay dos cuentas con el mismo identificador interno ("' + a.id + '").', a.id);
      byId.set(a.id, a);
    });

    var keyMap = new Map();
    var numberMap = new Map();

    plan.accounts.forEach(function (a) {
      if (!a.name) {
        addError("name", "Hay una cuenta sin nombre.", a.id);
      } else if (a.name.length > 140) {
        addWarning("long-name", 'El nombre de "' + a.name + '" supera 140 caracteres.', a.id);
      }

      if (a.number && numberMap.has(a.number)) {
        addError(
          "duplicate-number",
          'El número "' + a.number + '" está repetido en "' + numberMap.get(a.number).name + '" y "' + a.name + '".',
          a.id
        );
      } else if (a.number) {
        numberMap.set(a.number, a);
      }

      var key = accountKey(a);
      if (keyMap.has(key)) {
        addError(
          "duplicate-key",
          'La cuenta "' + a.name + '" choca con "' + keyMap.get(key).name + '" al importar (misma clave "' + importKey(a) + '").',
          a.id
        );
      } else {
        keyMap.set(key, a);
      }

      if (a.accountType && !ACCOUNT_TYPE_SET[a.accountType]) {
        addError("account-type", 'El tipo de cuenta "' + a.accountType + '" no existe en ERPNext v15.', a.id);
      }

      if (a.currency && !/^[A-Z]{3}$/.test(a.currency)) {
        addError("currency", 'La moneda "' + a.currency + '" no es un código ISO válido.', a.id);
      }

      if (!Number.isFinite(a.taxRate) || a.taxRate < 0) {
        addError("tax-rate", "La tasa de impuesto no es válida.", a.id);
      }

      if (a.parentId) {
        var parent = byId.get(a.parentId);
        if (!parent) {
          addError("parent-missing", 'La cuenta "' + a.name + '" apunta a una cuenta padre que no existe.', a.id);
        } else if (!parent.isGroup) {
          addError("parent-ledger", 'La cuenta padre de "' + a.name + '" no es un grupo.', a.id);
        }
      } else {
        if (!a.rootType) {
          addError("root-type", 'La cuenta raíz "' + (a.name || "(sin nombre)") + '" no tiene tipo raíz.', a.id);
        } else if (!ROOT_TYPE_SET[a.rootType]) {
          addError("root-type", 'El tipo raíz "' + a.rootType + '" de "' + a.name + '" no es válido.', a.id);
        }
        if (!a.isGroup) {
          addError("root-group", 'La cuenta raíz "' + a.name + '" debe ser un grupo.', a.id);
        }
      }

      if (a.isGroup && a.balanceMustBe) {
        addWarning("group-balance", 'La cuenta de grupo "' + a.name + '" tiene "Saldo debe ser"; ERPNext lo ignora en grupos.', a.id);
      }
    });

    /* Ciclos */
    var reportedCycles = new Set();
    plan.accounts.forEach(function (a) {
      var chain = new Set();
      var current = a;
      while (current && current.parentId && byId.has(current.parentId)) {
        if (chain.has(current.id)) break;
        chain.add(current.id);
        if (chain.has(current.parentId)) {
          if (!reportedCycles.has(current.parentId)) {
            reportedCycles.add(current.parentId);
            addError("cycle", 'Hay un ciclo en la jerarquía de cuentas alrededor de "' + current.name + '".', current.id);
          }
          break;
        }
        current = byId.get(current.parentId);
      }
    });

    var rootTypes = new Set(
      plan.accounts.filter(function (a) { return !a.parentId && ROOT_TYPE_SET[a.rootType]; })
        .map(function (a) { return a.rootType; })
    );
    var missingRoots = ROOT_TYPES.filter(function (t) { return !rootTypes.has(t); });
    if (plan.accounts.length && missingRoots.length) {
      addWarning(
        "missing-roots",
        "Faltan cuentas raíz para: " + missingRoots.map(rootTypeLabel).join(", ") + ".",
        null
      );
    }

    return { errors: errors, warnings: warnings, missingRoots: missingRoots };
  }

  function erpnextReadiness(plan) {
    var roots = plan.accounts.filter(function (a) { return !a.parentId; });
    var rootTypes = new Set(
      roots.filter(function (a) { return ROOT_TYPE_SET[a.rootType]; })
        .map(function (a) { return a.rootType; })
    );
    var missingRoots = ROOT_TYPES.filter(function (t) { return !rootTypes.has(t); });

    var ledgerTypes = new Set(
      plan.accounts.filter(function (a) { return !a.isGroup && a.accountType; })
        .map(function (a) { return a.accountType; })
    );
    var missingMandatory = MANDATORY_ACCOUNT_TYPES.filter(function (t) {
      return !ledgerTypes.has(t);
    });

    var issues = [];
    missingRoots.forEach(function (t) {
      issues.push({
        severity: "error",
        code: "missing-root",
        message: "Falta la cuenta raíz de tipo " + rootTypeLabel(t) + " (" + t + ").",
        accountId: null,
      });
    });
    missingMandatory.forEach(function (t) {
      issues.push({
        severity: "warning",
        code: "missing-mandatory",
        message: "Falta una cuenta de mayor con tipo " + t + " (" + accountTypeLabel(t) + ").",
        accountId: null,
      });
    });

    return {
      ready: missingRoots.length === 0 && missingMandatory.length === 0,
      missingRoots: missingRoots,
      missingMandatory: missingMandatory,
      issues: issues,
    };
  }

  function completeForErpnext(plan) {
    var copy = clone(plan);
    copy.id = plan.id;
    var added = [];
    var readiness = erpnextReadiness(copy);

    readiness.missingRoots.forEach(function (rootType) {
      var name = uniqueAccountName(copy, ROOT_NAMES_ES[rootType]);
      var account = addAccount(copy, {
        name: name,
        number: suggestNumber(copy, null),
        parentId: null,
        isGroup: true,
        rootType: rootType,
      });
      added.push(account.name);
    });

    readiness = erpnextReadiness(copy);
    var groups = new Map();
    readiness.missingMandatory.forEach(function (type) {
      var rootType = MANDATORY_TYPE_ROOTS[type];
      var root = copy.accounts.find(function (a) { return !a.parentId && a.rootType === rootType; });
      if (!root) return;
      var group = groups.get(root.id);
      if (!group) {
        group = addAccount(copy, {
          name: uniqueAccountName(copy, "Cuentas de enlace ERPNext · " + (ROOT_NAMES_ES[rootType] || rootType)),
          number: suggestNumber(copy, root.id),
          parentId: root.id,
          isGroup: true,
          rootType: rootType,
        });
        groups.set(root.id, group);
        added.push(group.name);
      }
      var account = addAccount(copy, {
        name: uniqueAccountName(copy, MANDATORY_TYPE_NAMES[type] || type),
        number: suggestNumber(copy, group.id),
        parentId: group.id,
        isGroup: false,
        accountType: type,
        rootType: rootType,
      });
      added.push(account.name);
    });

    copy.updatedAt = nowIso();
    return { plan: copy, added: added };
  }

  function planStats(plan) {
    var stats = {
      total: plan.accounts.length,
      groups: 0,
      ledgers: 0,
      typed: 0,
      disabled: 0,
      byRootType: { Asset: 0, Liability: 0, Equity: 0, Income: 0, Expense: 0 },
      untypedRoots: 0,
    };
    plan.accounts.forEach(function (a) {
      if (a.isGroup) stats.groups += 1; else stats.ledgers += 1;
      if (a.accountType) stats.typed += 1;
      if (a.disabled) stats.disabled += 1;
      if (Object.prototype.hasOwnProperty.call(stats.byRootType, a.rootType)) {
        stats.byRootType[a.rootType] += 1;
      } else {
        stats.untypedRoots += 1;
      }
    });
    return stats;
  }

  /* ------------------------------------------------------------------ */
  /* CSV                                                                */
  /* ------------------------------------------------------------------ */

  function parseCsv(textValue, delimiter) {
    var source = String(textValue == null ? "" : textValue).replace(/^\uFEFF/, "");
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    var i = 0;
    delimiter = delimiter || ",";

    while (i < source.length) {
      var ch = source[i];
      if (inQuotes) {
        if (ch === '"') {
          if (source[i + 1] === '"') {
            field += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i += 1;
          continue;
        }
        field += ch;
        i += 1;
        continue;
      }
      if (ch === '"') {
        inQuotes = true;
        i += 1;
        continue;
      }
      if (ch === delimiter) {
        row.push(field);
        field = "";
        i += 1;
        continue;
      }
      if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[i + 1] === "\n") i += 1;
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
    }
    if (inQuotes) throw new Error("El archivo CSV tiene comillas sin cerrar.");
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter(function (r) {
      return r.some(function (cell) { return String(cell).trim() !== ""; });
    });
  }

  function detectDelimiter(source) {
    var first = String(source).replace(/^\uFEFF/, "").split(/\r?\n/).find(function (line) {
      return line.trim();
    }) || "";
    var best = ",";
    var bestCount = -1;
    [",", ";", "\t"].forEach(function (delimiter) {
      var count = 0;
      var quoted = false;
      for (var i = 0; i < first.length; i += 1) {
        var ch = first[i];
        if (ch === '"') quoted = !quoted;
        else if (ch === delimiter && !quoted) count += 1;
      }
      if (count > bestCount) {
        best = delimiter;
        bestCount = count;
      }
    });
    return best;
  }

  function normalizeHeader(value) {
    return String(value == null ? "" : value)
      .replace(/^\uFEFF/, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[_\s]+/g, " ")
      .trim();
  }

  function csvObjects(rows) {
    if (!rows.length) throw new Error("El archivo CSV está vacío.");
    var headers = rows[0].map(normalizeHeader);
    var objects = rows.slice(1).map(function (cells) {
      var obj = {};
      headers.forEach(function (header, index) {
        if (header) obj[header] = text(cells[index]);
      });
      return obj;
    });
    return { headers: headers, rows: objects };
  }

  function csvCell(value) {
    var s = value == null ? "" : String(value);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function toCsv(headers, rows, withBom) {
    var lines = [headers.map(csvCell).join(",")];
    rows.forEach(function (row) {
      lines.push(row.map(csvCell).join(","));
    });
    return (withBom ? "\uFEFF" : "") + lines.join("\r\n") + "\r\n";
  }

  /* ------------------------------------------------------------------ */
  /* Exportación                                                        */
  /* ------------------------------------------------------------------ */

  function sortedRoots(plan) {
    var order = new Map(ROOT_TYPES.map(function (t, i) { return [t, i]; }));
    var index = new Map(plan.accounts.map(function (a, i) { return [a.id, i]; }));
    return buildTree(plan).slice().sort(function (a, b) {
      var ao = order.has(a.account.rootType) ? order.get(a.account.rootType) : 99;
      var bo = order.has(b.account.rootType) ? order.get(b.account.rootType) : 99;
      if (ao !== bo) return ao - bo;
      return index.get(a.account.id) - index.get(b.account.id);
    });
  }

  function exportRowsErpnext(plan) {
    var rows = [];
    function visit(node, parent) {
      var account = node.account;
      rows.push([
        account.name,
        parent ? importKey(parent) : "",
        account.number || "",
        "",
        account.isGroup ? 1 : 0,
        account.accountType || "",
        parent ? "" : (account.rootType || ""),
        account.currency || plan.currency || "",
      ]);
      node.children.forEach(function (child) { visit(child, account); });
    }
    sortedRoots(plan).forEach(function (root) { visit(root, null); });
    return rows;
  }

  function toErpnextCoaCsv(plan) {
    var validation = validatePlan(plan);
    var readiness = erpnextReadiness(plan);
    if (validation.errors.length) {
      throw new Error(
        "El plan tiene errores que impiden exportarlo a ERPNext: " + validation.errors[0].message
      );
    }
    if (!readiness.ready) {
      throw new Error(
        "El plan no cumple los requisitos del importador de ERPNext: " + readiness.issues[0].message
      );
    }

    var headers = [
      "Account Name",
      "Parent Account",
      "Account Number",
      "Parent Account Number",
      "Is Group",
      "Account Type",
      "Root Type",
      "Account Currency",
    ];
    return toCsv(headers, exportRowsErpnext(plan), false);
  }

  function toFlatCsv(plan) {
    var rows = [];
    function visit(node) {
      var account = node.account;
      rows.push([
        account.number || "",
        account.name,
        node.parent ? node.parent.name : "",
        account.rootType || "",
        account.accountType || "",
        accountTypeLabel(account.accountType),
        account.isGroup ? "Sí" : "No",
        account.currency || "",
        account.taxRate || "",
        account.frozen ? "Sí" : "No",
        account.balanceMustBe || "",
        account.disabled ? "Sí" : "No",
        account.includeInGross ? "Sí" : "No",
        accountPath(plan, account.id, " / "),
      ]);
      node.children.forEach(visit);
    }
    sortedRoots(plan).forEach(visit);
    var headers = [
      "Código",
      "Cuenta",
      "Cuenta padre",
      "Tipo raíz",
      "Tipo de cuenta",
      "Tipo de cuenta (ES)",
      "¿Grupo?",
      "Moneda",
      "Impuesto %",
      "Congelada",
      "Saldo debe ser",
      "Deshabilitada",
      "Incluir en bruto",
      "Ruta",
    ];
    return toCsv(headers, rows, true);
  }

  function toNativeJson(plan) {
    return JSON.stringify(
      {
        format: APP_FORMAT,
        version: APP_VERSION,
        erpnextVersion: ERPNEXT_VERSION,
        exportedAt: nowIso(),
        plan: plan,
      },
      null,
      2
    );
  }

  function downloadFileName(plan, extension) {
    return slugify(plan.name) + "-" + new Date().toISOString().slice(0, 10) + "." + extension;
  }

  /* ------------------------------------------------------------------ */
  /* Importación                                                        */
  /* ------------------------------------------------------------------ */

  function mapAccounts(plan, rawAccounts, warnings) {
    var entries = rawAccounts.map(function (raw, index) {
      var oldId = raw.id != null ? String(raw.id) : "__index_" + index;
      return {
        raw: raw,
        oldId: oldId,
        id: uid("acc"),
        parentRef: raw.parentId != null ? raw.parentId : (raw.parent_id != null ? raw.parent_id : null),
      };
    });

    var idMap = new Map();
    entries.forEach(function (entry) { idMap.set(entry.oldId, entry.id); });

    var accounts = entries.map(function (entry) {
      var raw = entry.raw;
      var typeRaw = text(raw.accountType != null ? raw.accountType : raw.account_type);
      if (typeRaw && !accountTypeFrom(typeRaw)) {
        warnings.push('Tipo de cuenta no reconocido en v15: "' + typeRaw + '". Se conserva para que lo corrijas.');
      }
      var rootRaw = text(raw.rootType != null ? raw.rootType : raw.root_type);
      var parentId = null;
      if (entry.parentRef != null && entry.parentRef !== "") {
        if (idMap.has(String(entry.parentRef))) {
          parentId = idMap.get(String(entry.parentRef));
        } else {
          parentId = String(entry.parentRef);
        }
      }
      return normalizeAccount({
        id: entry.id,
        name: raw.name != null ? raw.name : raw.account_name,
        number: raw.number != null ? raw.number : raw.account_number,
        parentId: parentId,
        isGroup: raw.isGroup != null ? raw.isGroup : raw.is_group,
        rootType: rootRaw,
        accountType: typeRaw,
        currency: raw.currency != null ? raw.currency : raw.account_currency,
        taxRate: raw.taxRate != null ? raw.taxRate : raw.tax_rate,
        frozen: raw.frozen != null ? raw.frozen : raw.freeze_account,
        balanceMustBe: raw.balanceMustBe != null ? raw.balanceMustBe : raw.balance_must_be,
        disabled: raw.disabled,
        includeInGross: raw.includeInGross != null ? raw.includeInGross : raw.include_in_gross,
      });
    });

    var validIds = new Set(accounts.map(function (a) { return a.id; }));
    var byName = new Map();
    accounts.forEach(function (a) {
      if (!byName.has(normMatch(a.name))) byName.set(normMatch(a.name), []);
      byName.get(normMatch(a.name)).push(a);
    });

    accounts.forEach(function (a) {
      if (!a.parentId) return;
      if (!validIds.has(a.parentId)) {
        var ref = String(a.parentId);
        var byIdCandidate = null;
        var keyCandidate = accounts.find(function (candidate) {
          return accountKey(candidate) === normMatch(ref) || normMatch(importKey(candidate)) === normMatch(ref);
        });
        if (keyCandidate) byIdCandidate = keyCandidate;
        if (!byIdCandidate && byName.get(normMatch(ref)) && byName.get(normMatch(ref)).length === 1) {
          byIdCandidate = byName.get(normMatch(ref))[0];
        }
        if (byIdCandidate) {
          a.parentId = byIdCandidate.id;
        } else {
          a.parentId = null;
          warnings.push('La cuenta "' + a.name + '" apuntaba a un padre inexistente; quedó como raíz.');
        }
      }
    });

    plan.accounts = accounts;
    syncDerived(plan);
    return plan;
  }

  function parseNative(rawPlan, filename, warnings) {
    if (!rawPlan || !Array.isArray(rawPlan.accounts)) {
      throw new Error("El JSON no contiene una lista de cuentas válida.");
    }
    var plan = {
      id: uid("plan"),
      name: text(rawPlan.name) || basePlanName(filename),
      company: text(rawPlan.company),
      country: text(rawPlan.country),
      currency: text(rawPlan.currency).toUpperCase(),
      notes: text(rawPlan.notes),
      createdAt: rawPlan.createdAt || nowIso(),
      updatedAt: nowIso(),
      accounts: [],
    };
    mapAccounts(plan, rawPlan.accounts, warnings);
    return plan;
  }

  function flattenChartNode(node, parentId, inheritedRoot, out) {
    Object.keys(node).forEach(function (key) {
      if (META_KEYS[key]) return;
      var child = node[key];
      if (!child || typeof child !== "object" || Array.isArray(child)) return;
      var meta = child;
      var rootType = meta.root_type != null
        ? (roundType(meta.root_type) || text(meta.root_type))
        : inheritedRoot;
      var childKeys = Object.keys(child).filter(function (k) { return !META_KEYS[k]; });
      var account = normalizeAccount({
        id: uid("acc"),
        name: key,
        number: meta.account_number,
        parentId: parentId,
        isGroup: childKeys.length > 0 || asBool(meta.is_group),
        rootType: rootType,
        accountType: meta.account_type,
        currency: meta.account_currency,
        taxRate: meta.tax_rate,
      });
      out.push(account);
      if (childKeys.length) flattenChartNode(child, account.id, rootType, out);
    });
  }

  function parseChart(raw, filename, warnings) {
    var tree = raw.tree || raw;
    if (!tree || typeof tree !== "object" || Array.isArray(tree)) {
      throw new Error("El JSON no tiene un árbol de cuentas reconocible.");
    }
    var plan = {
      id: uid("plan"),
      name: text(raw.name) || basePlanName(filename),
      company: text(raw.company),
      country: text(raw.country) || COUNTRY_BY_CODE[norm(raw.country_code)] || "",
      currency: text(raw.currency).toUpperCase(),
      notes: text(raw.notes),
      createdAt: nowIso(),
      updatedAt: nowIso(),
      accounts: [],
    };
    flattenChartNode(tree, null, "", plan.accounts);
    if (!plan.accounts.length) throw new Error("El árbol JSON no contiene cuentas.");

    var unknownTypeCount = plan.accounts.filter(function (a) {
      return a.accountType && !ACCOUNT_TYPE_SET[a.accountType];
    }).length;
    if (unknownTypeCount) {
      warnings.push(unknownTypeCount + " cuenta(s) tienen tipos de cuenta que no existen en ERPNext v15.");
    }
    syncDerived(plan);
    return plan;
  }

  function buildEntriesFromCoaRows(objects) {
    var planCurrency = inferPlanCurrency(objects.map(function (o) { return o["account currency"]; }));
    var entries = objects.map(function (o, index) {
      var line = index + 2;
      var name = text(o["account name"]);
      if (!name) throw new Error("Fila " + line + ": el nombre de la cuenta está vacío.");
      var number = text(o["account number"]);
      var parentName = text(o["parent account"]);
      var parentNumber = text(o["parent account number"]);
      var typeRaw = text(o["account type"]);
      var type = accountTypeFrom(typeRaw);
      if (typeRaw && !type) {
        throw new Error('Fila ' + line + ': el tipo de cuenta "' + typeRaw + '" no existe en ERPNext v15.');
      }
      var currency = text(o["account currency"]).toUpperCase();
      if (planCurrency && currency === planCurrency) currency = "";
      return {
        line: line,
        name: name,
        number: number,
        parentName: parentName,
        parentNumber: parentNumber,
        parentRef: parentNumber && parentName
          ? parentNumber + " - " + parentName
          : (parentName || parentNumber || ""),
        isGroup: asBool(o["is group"]),
        accountType: type,
        rootType: roundType(o["root type"]) || text(o["root type"]),
        currency: currency,
      };
    });
    return { entries: entries, planCurrency: planCurrency };
  }

  function resolveCoaParents(entries) {
    var byKey = new Map();
    var byName = new Map();
    var byNumber = new Map();

    entries.forEach(function (e) {
      var key = normMatch(e.number ? e.number + " - " + e.name : e.name);
      byKey.set(key, e);
      if (!byName.has(normMatch(e.name))) byName.set(normMatch(e.name), []);
      byName.get(normMatch(e.name)).push(e);
      if (e.number && !byNumber.has(e.number)) byNumber.set(e.number, e);
    });

    return entries.map(function (e) {
      e.parent = null;
      if (!e.parentRef) return e;
      var ownKey = normMatch(e.number ? e.number + " - " + e.name : e.name);
      if (normMatch(e.parentRef) === ownKey || normMatch(e.parentRef) === normMatch(e.name)) return e;

      var parent = byKey.get(normMatch(e.parentRef));
      if (!parent && /^\d+$/.test(e.parentRef)) parent = byNumber.get(e.parentRef);
      if (!parent) {
        var byNameList = byName.get(normMatch(e.parentRef)) || [];
        if (byNameList.length === 1) parent = byNameList[0];
      }
      if (!parent) {
        throw new Error(
          'Fila ' + e.line + ': la cuenta padre "' + e.parentRef + '" no existe en el archivo.'
        );
      }
      e.parent = parent;
      return e;
    });
  }

  function parseCoaCsv(rows, filename, warnings) {
    var parsed = csvObjects(rows);
    var built = buildEntriesFromCoaRows(parsed.rows);
    var entries = resolveCoaParents(built.entries);

    var plan = {
      id: uid("plan"),
      name: basePlanName(filename),
      company: "",
      country: "",
      currency: built.planCurrency,
      notes: "Importado desde el formato CSV de Chart of Accounts Importer de ERPNext.",
      createdAt: nowIso(),
      updatedAt: nowIso(),
      accounts: [],
    };

    var entryToId = new Map();
    entries.forEach(function (e) {
      var account = normalizeAccount({
        id: uid("acc"),
        name: e.name,
        number: e.number,
        parentId: e.parent ? null : null,
        isGroup: e.isGroup,
        rootType: e.rootType,
        accountType: e.accountType,
        currency: e.currency,
      });
      entryToId.set(e, account.id);
      plan.accounts.push(account);
    });
    entries.forEach(function (e) {
      if (e.parent) {
        var account = plan.accounts.find(function (a) { return a.id === entryToId.get(e); });
        account.parentId = entryToId.get(e.parent);
      }
    });

    var rootsWithoutType = plan.accounts.filter(function (a) {
      return !a.parentId && !ROOT_TYPE_SET[a.rootType];
    });
    if (rootsWithoutType.length) {
      warnings.push("Hay " + rootsWithoutType.length + " cuenta(s) raíz sin un tipo raíz válido.");
    }

    syncDerived(plan);
    return plan;
  }

  function parseAccountExport(rows, filename, warnings) {
    var parsed = csvObjects(rows);
    if (parsed.headers.indexOf("name") === -1) {
      throw new Error(
        "Este CSV parece una exportación de ERPNext, pero no incluye la columna 'name'. " +
        "Exporta las cuentas desde ERPNext con la columna Name incluida."
      );
    }
    var objects = parsed.rows.slice();
    var planCurrency = inferPlanCurrency(objects.map(function (o) { return o["account currency"]; }));
    var company = text((objects[0] || {}).company);

    if (objects.length && objects.every(function (o) { return /^\d+$/.test(text(o.lft)); })) {
      objects.sort(function (a, b) { return asInteger(a.lft) - asInteger(b.lft); });
    }

    var byDocName = new Map();
    objects.forEach(function (o) {
      var docname = text(o.name);
      if (docname) byDocName.set(docname, o);
    });

    var plan = {
      id: uid("plan"),
      name: basePlanName(filename),
      company: company,
      country: "",
      currency: planCurrency,
      notes: "Importado desde una exportación de cuentas de ERPNext.",
      createdAt: nowIso(),
      updatedAt: nowIso(),
      accounts: [],
    };

    var entries = objects.map(function (o, index) {
      var docname = text(o.name);
      var name = text(o["account name"]) || docname;
      if (!name) throw new Error("Fila " + (index + 2) + ": la cuenta no tiene nombre.");
      var docParent = text(o["parent account"]);
      var parentRef = null;
      if (docParent && docParent !== docname) {
        if (byDocName.has(docParent)) parentRef = docParent;
        else {
          parentRef = docParent;
        }
      }
      var typeRaw = text(o["account type"]);
      var type = accountTypeFrom(typeRaw);
      if (typeRaw && !type) {
        warnings.push('Tipo de cuenta no reconocido en v15: "' + typeRaw + '" (cuenta "' + name + '").');
      }
      var rootRaw = text(o["root type"]);
      var currency = text(o["account currency"]).toUpperCase();
      if (planCurrency && currency === planCurrency) currency = "";
      return {
        index: index,
        line: index + 2,
        docname: docname,
        name: name,
        number: text(o["account number"]),
        parentRef: parentRef,
        isGroup: asBool(o["is group"]),
        rootType: roundType(rootRaw) || rootRaw,
        accountType: type || typeRaw,
        currency: currency,
        taxRate: asNumber(o["tax rate"], 0),
        frozen: asBool(o["frozen"]) || asBool(o["freeze account"]),
        balanceMustBe: text(o["balance must be"]),
        disabled: asBool(o.disabled),
        includeInGross: asBool(o["include in gross"]),
      };
    });

    var entryById = new Map();
    var entryByDoc = new Map();
    entries.forEach(function (e) {
      var account = normalizeAccount({
        id: uid("acc"),
        name: e.name,
        number: e.number,
        parentId: null,
        isGroup: e.isGroup,
        rootType: e.rootType,
        accountType: e.accountType,
        currency: e.currency,
        taxRate: e.taxRate,
        frozen: e.frozen,
        balanceMustBe: e.balanceMustBe,
        disabled: e.disabled,
        includeInGross: e.includeInGross,
      });
      e.accountId = account.id;
      entryById.set(e.accountId, e);
      if (e.docname) entryByDoc.set(e.docname, e);
      plan.accounts.push(account);
    });

    entries.forEach(function (e) {
      if (!e.parentRef) return;
      var parentEntry = entryByDoc.get(e.parentRef);
      if (!parentEntry) {
        var candidates = entries.filter(function (candidate) {
          return normMatch(candidate.docname) === normMatch(e.parentRef) ||
            normMatch(candidate.name) === normMatch(e.parentRef);
        });
        if (candidates.length === 1) parentEntry = candidates[0];
      }
      if (!parentEntry) {
        throw new Error(
          'Cuenta "' + e.name + '": no se encontró su padre "' + e.parentRef + '" en el archivo.'
        );
      }
      var account = plan.accounts.find(function (a) { return a.id === e.accountId; });
      account.parentId = parentEntry.accountId;
    });

    syncDerived(plan);
    return plan;
  }

  function parseFile(content, filename) {
    var source = String(content == null ? "" : content);
    var warnings = [];
    var extension = (String(filename || "").split(".").pop() || "").toLowerCase();
    if (extension === "xlsx" || extension === "xls") {
      throw new Error(
        "Los archivos Excel (.xlsx/.xls) no se pueden leer sin dependencias. " +
        "Guarda la hoja como CSV y vuelve a intentarlo."
      );
    }

    var forcedDelimiter = "";
    var sepMatch = source.match(/^sep=(.)\r?\n/i);
    if (sepMatch) {
      forcedDelimiter = sepMatch[1];
      source = source.slice(sepMatch[0].length);
    }

    var trimmed = source.trim();
    if (trimmed.charAt(0) === "{" || trimmed.charAt(0) === "[") {
      var raw;
      try {
        raw = JSON.parse(trimmed);
      } catch (error) {
        throw new Error("El archivo JSON no es válido: " + error.message);
      }

      if (Array.isArray(raw)) {
        var plan = {
          id: uid("plan"),
          name: basePlanName(filename),
          company: "",
          country: "",
          currency: "",
          notes: "Importado desde una lista JSON de cuentas.",
          createdAt: nowIso(),
          updatedAt: nowIso(),
          accounts: [],
        };
        mapAccounts(plan, raw, warnings);
        return { plan: plan, source: "json-array", warnings: warnings };
      }

      if (raw && typeof raw === "object" && (raw.format === APP_FORMAT || (raw.plan && raw.plan.accounts))) {
        var nativePlan = raw.plan || raw;
        return { plan: parseNative(nativePlan, filename, warnings), source: "json-editor", warnings: warnings };
      }

      if (raw && typeof raw === "object" && raw.tree) {
        return { plan: parseChart(raw, filename, warnings), source: "json-chart", warnings: warnings };
      }

      if (raw && typeof raw === "object" && Array.isArray(raw.accounts)) {
        return { plan: parseNative(raw, filename, warnings), source: "json-editor", warnings: warnings };
      }

      throw new Error(
        "El JSON no tiene un formato reconocido. Se admiten: respaldo del editor, " +
        "chart de ERPNext ({\"name\", \"tree\"}) o una lista de cuentas."
      );
    }

    var delimiter = forcedDelimiter || detectDelimiter(source);
    var rows = parseCsv(source, delimiter);
    var parsed = csvObjects(rows);
    var headers = parsed.headers;

    if (headers.indexOf("parent account number") !== -1) {
      return { plan: parseCoaCsv(rows, filename, warnings), source: "csv-coa", warnings: warnings };
    }

    if (headers.indexOf("account name") !== -1 && headers.indexOf("parent account") !== -1 &&
        (headers.indexOf("name") !== -1 || headers.indexOf("is group") !== -1)) {
      return { plan: parseAccountExport(rows, filename, warnings), source: "csv-accounts", warnings: warnings };
    }

    throw new Error(
      "No se reconoce el formato del CSV. Columnas encontradas: " + headers.join(", ") + ". " +
      "Se admiten el CSV de Chart of Accounts Importer (8 columnas) y una exportación de cuentas de ERPNext."
    );
  }

  /* ------------------------------------------------------------------ */
  /* API pública                                                        */
  /* ------------------------------------------------------------------ */

  return {
    APP_FORMAT: APP_FORMAT,
    APP_VERSION: APP_VERSION,
    ERPNEXT_VERSION: ERPNEXT_VERSION,
    ROOT_TYPES: ROOT_TYPES,
    ROOT_TYPE_LABELS: ROOT_TYPE_LABELS,
    ROOT_TYPE_REPORT: ROOT_TYPE_REPORT,
    ROOT_NAMES_ES: ROOT_NAMES_ES,
    ROOT_TYPE_SET: ROOT_TYPE_SET,
    ACCOUNT_TYPES: ACCOUNT_TYPES,
    ACCOUNT_TYPE_LABELS: ACCOUNT_TYPE_LABELS,
    ACCOUNT_TYPE_HINTS: ACCOUNT_TYPE_HINTS,
    ACCOUNT_TYPE_SET: ACCOUNT_TYPE_SET,
    MANDATORY_ACCOUNT_TYPES: MANDATORY_ACCOUNT_TYPES,
    MANDATORY_TYPE_ROOTS: MANDATORY_TYPE_ROOTS,
    MANDATORY_TYPE_NAMES: MANDATORY_TYPE_NAMES,
    CURRENCIES: CURRENCIES,
    COUNTRIES: COUNTRIES,
    createPlan: createPlan,
    normalizeAccount: normalizeAccount,
    syncDerived: syncDerived,
    findAccount: findAccount,
    hasChildren: hasChildren,
    getDescendantIds: getDescendantIds,
    getAncestorIds: getAncestorIds,
    isDescendantOf: isDescendantOf,
    buildTree: buildTree,
    walkTree: walkTree,
    flattenTree: flattenTree,
    accountPath: accountPath,
    importKey: importKey,
    accountKey: accountKey,
    suggestNumber: suggestNumber,
    uniqueAccountName: uniqueAccountName,
    addAccount: addAccount,
    updateAccount: updateAccount,
    deleteAccount: deleteAccount,
    clonePlan: clonePlan,
    uniquePlanName: uniquePlanName,
    validatePlan: validatePlan,
    erpnextReadiness: erpnextReadiness,
    completeForErpnext: completeForErpnext,
    planStats: planStats,
    parseCsv: parseCsv,
    detectDelimiter: detectDelimiter,
    toErpnextCoaCsv: toErpnextCoaCsv,
    toFlatCsv: toFlatCsv,
    toNativeJson: toNativeJson,
    exportRowsErpnext: exportRowsErpnext,
    downloadFileName: downloadFileName,
    parseFile: parseFile,
    accountTypeLabel: accountTypeLabel,
    accountTypeFrom: accountTypeFrom,
    rootTypeLabel: rootTypeLabel,
    reportTypeFor: reportTypeFor,
    slugify: slugify,
    nowIso: nowIso,
  };
});
