"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const core = require("../js/core.js");
const templates = require("../js/templates.js");

function basicPlan() {
  return core.createPlan(
    { name: "Plan básico", company: "Demo", country: "Venezuela", currency: "VES" },
    templates.get("basic")
  );
}

function vennifPlan() {
  return core.createPlan(
    { name: "VEN-NIF", company: "Demo", country: "Venezuela", currency: "VES" },
    templates.get("vennif")
  );
}

function parentsResolve(csv) {
  const rows = core.parseCsv(csv, ",");
  const keys = new Set(rows.slice(1).map((row) => (row[2] ? `${row[2]} - ${row[0]}` : row[0])));
  return rows.slice(1).filter((row) => row[1] && !keys.has(row[1]));
}

test("plantillas: cantidades y cobertura de raíces", () => {
  assert.equal(templates.get("empty").length, 0);
  assert.equal(templates.get("roots").length, 5);
  assert.equal(templates.get("basic").length, 33);
  assert.equal(templates.get("vennif").length, 256);

  const vennif = vennifPlan();
  assert.equal(vennif.accounts.filter((a) => !a.parentId).length, 6);
  const rootTypes = new Set(vennif.accounts.filter((a) => !a.parentId).map((a) => a.rootType));
  assert.deepEqual([...rootTypes].sort(), ["Asset", "Equity", "Expense", "Income", "Liability"]);
});

test("plan básico: válido, completo y exportable a ERPNext", () => {
  const plan = basicPlan();
  assert.equal(plan.accounts.length, 33);
  assert.equal(core.validatePlan(plan).errors.length, 0);
  assert.equal(core.erpnextReadiness(plan).ready, true);

  const csv = core.toErpnextCoaCsv(plan);
  const rows = core.parseCsv(csv, ",");
  assert.equal(rows[0].length, 8);
  assert.equal(rows.length, 34);
  assert.deepEqual(rows[0], [
    "Account Name",
    "Parent Account",
    "Account Number",
    "Parent Account Number",
    "Is Group",
    "Account Type",
    "Root Type",
    "Account Currency",
  ]);
  assert.equal(parentsResolve(csv).length, 0);
  assert.ok(rows.some((row) => row[5] === "Receivable"));
  assert.ok(rows.some((row) => row[5] === "Payable"));
  assert.ok(rows.some((row) => row[5] === "Stock"));
  assert.ok(rows.some((row) => row[5] === "Cash"));
  assert.ok(rows.some((row) => row[5] === "Bank"));
});

test("plan VEN-NIF: 256 cuentas, exportable y con monedas propias", () => {
  const plan = vennifPlan();
  assert.equal(plan.accounts.length, 256);
  assert.equal(core.validatePlan(plan).errors.length, 0);
  assert.equal(core.erpnextReadiness(plan).ready, true);

  const csv = core.toErpnextCoaCsv(plan);
  const rows = core.parseCsv(csv, ",");
  assert.equal(rows.length, 257);
  assert.equal(parentsResolve(csv).length, 0);
  const usdRows = rows.filter((row) => row[7] === "USD");
  assert.equal(usdRows.length, 2);
  assert.ok(rows.some((row) => row[5] === "Stock Adjustment"));
  assert.ok(rows.some((row) => row[5] === "Cost of Goods Sold"));
});

test("importar chart JSON de ERPNext conserva jerarquía y tipos", () => {
  const chart = fs.readFileSync(path.join(__dirname, "fixtures", "ve_ven_nif.json"), "utf8");
  const result = core.parseFile(chart, "ve_ven_nif.json");
  assert.equal(result.source, "json-chart");
  assert.equal(result.plan.name, "Venezuela VEN-NIF");
  assert.equal(result.plan.country, "Venezuela");
  assert.equal(result.plan.currency, "");
  assert.equal(result.plan.accounts.length, 256);
  assert.equal(result.plan.accounts.filter((a) => !a.parentId).length, 6);
  assert.equal(result.plan.accounts.filter((a) => a.currency === "USD").length, 2);
  assert.equal(core.validatePlan(result.plan).errors.length, 0);
  assert.equal(core.erpnextReadiness(result.plan).ready, true);
});

test("ida y vuelta por JSON nativo", () => {
  const plan = basicPlan();
  const json = core.toNativeJson(plan);
  const result = core.parseFile(json, "respaldo.json");
  assert.equal(result.source, "json-editor");
  assert.equal(result.plan.name, plan.name);
  assert.equal(result.plan.accounts.length, plan.accounts.length);
  assert.equal(result.plan.accounts.filter((a) => !a.parentId).length, 5);
  assert.equal(core.validatePlan(result.plan).errors.length, 0);

  const parent = result.plan.accounts.find((a) => a.name === "Clientes");
  assert.ok(parent.parentId);
  assert.equal(core.findAccount(result.plan, parent.parentId).name, "Cuentas por Cobrar");

  const csv = core.toErpnextCoaCsv(result.plan);
  assert.equal(core.parseCsv(csv, ",").length, 34);
});

test("ida y vuelta por CSV de Chart of Accounts Importer", () => {
  const plan = vennifPlan();
  const csv = core.toErpnextCoaCsv(plan);
  const result = core.parseFile(csv, "vennif.csv");
  assert.equal(result.source, "csv-coa");
  assert.equal(result.plan.accounts.length, 256);
  assert.equal(result.plan.accounts.filter((a) => !a.parentId).length, 6);
  assert.equal(result.plan.currency, "VES");
  assert.equal(result.plan.accounts.filter((a) => a.currency === "USD").length, 2);
  assert.equal(core.validatePlan(result.plan).errors.length, 0);
  assert.equal(core.erpnextReadiness(result.plan).ready, true);
  assert.equal(core.parseCsv(core.toErpnextCoaCsv(result.plan), ",").length, 257);
});

test("importar CSV de exportación de cuentas de ERPNext", () => {
  const csv = [
    "name,account_name,parent_account,account_number,is_group,root_type,account_type,account_currency,tax_rate,freeze_account,balance_must_be,disabled,include_in_gross,company,lft,rgt",
    '"1 - ACTIVO - EMP",ACTIVO,,1,1,Asset,,VES,0,No,,0,0,Empresa,1,8',
    '"11 - CORRIENTE - EMP",CORRIENTE,"1 - ACTIVO - EMP",11,1,Asset,,VES,0,No,,0,0,Empresa,2,7',
    '"1101 - CAJA - EMP",CAJA,"11 - CORRIENTE - EMP",1101,0,Asset,Cash,VES,0,Si,Debit,0,0,Empresa,3,4',
    '"1102 - BANCO - EMP",BANCO,"11 - CORRIENTE - EMP",1102,0,Asset,Bank,USD,0,No,,1,0,Empresa,5,6',
    '"2 - PASIVO - EMP",PASIVO,,2,1,Liability,,VES,0,No,,0,0,Empresa,9,10',
  ].join("\r\n");
  const result = core.parseFile(csv, "cuentas.csv");
  assert.equal(result.source, "csv-accounts");
  assert.equal(result.plan.company, "Empresa");
  assert.equal(result.plan.accounts.length, 5);
  assert.equal(result.plan.currency, "VES");
  assert.equal(result.plan.accounts.find((a) => a.name === "CAJA").frozen, true);
  assert.equal(result.plan.accounts.find((a) => a.name === "CAJA").balanceMustBe, "Debit");
  assert.equal(result.plan.accounts.find((a) => a.name === "BANCO").disabled, true);
  assert.equal(result.plan.accounts.find((a) => a.name === "BANCO").currency, "USD");
  assert.equal(core.accountPath(result.plan, result.plan.accounts.find((a) => a.name === "BANCO").id), "ACTIVO / CORRIENTE / BANCO");
  // La exportación de ERPNext no trae las cuentas obligatorias de un plan completo.
  assert.equal(core.erpnextReadiness(result.plan).ready, false);
});

test("CSV con coma, comillas y salto de línea dentro del nombre", () => {
  const plan = basicPlan();
  const account = core.addAccount(plan, {
    name: 'Banco "Central", Matriz\nPrincipal',
    number: "9999",
    parentId: plan.accounts.find((a) => a.name === "Efectivo y Equivalentes").id,
    isGroup: false,
    accountType: "Bank",
  });
  const csv = core.toErpnextCoaCsv(plan);
  const parsed = core.parseFile(csv, "raro.csv");
  assert.equal(parsed.plan.accounts.length, plan.accounts.length);
  const found = parsed.plan.accounts.find((a) => a.name === account.name);
  assert.ok(found, "debe conservar el nombre con comillas y salto de línea");
  assert.equal(found.number, "9999");
});

test("validaciones: duplicados, tipo inválido y raíz sin tipo", () => {
  const plan = basicPlan();
  const root = plan.accounts.find((a) => !a.parentId);
  const duplicate = core.addAccount(plan, {
    name: "Caja duplicada",
    number: "7777",
    parentId: root.id,
    isGroup: false,
    accountType: "Cash",
  });
  duplicate.name = "Caja";
  duplicate.number = "110101";
  const validation = core.validatePlan(plan);
  assert.ok(validation.errors.some((e) => e.code === "duplicate-number"));
  assert.ok(validation.errors.some((e) => e.code === "duplicate-key"));

  const broken = core.createPlan({ name: "Rota" }, [
    { key: "r", name: "Raíz", number: "1", parent: null, isGroup: true, rootType: "" },
  ]);
  assert.ok(core.validatePlan(broken).errors.some((e) => e.code === "root-type"));

  const unknown = core.addAccount(plan, {
    name: "Tipo raro",
    number: "8888",
    parentId: root.id,
    isGroup: false,
    accountType: "Cash",
  });
  unknown.accountType = "No Existe";
  assert.ok(core.validatePlan(plan).errors.some((e) => e.code === "account-type"));
});

test("validación detecta ciclos y padres inexistentes", () => {
  const plan = {
    id: "p",
    name: "Ciclo",
    company: "",
    country: "",
    currency: "",
    notes: "",
    createdAt: core.nowIso(),
    updatedAt: core.nowIso(),
    accounts: [
      core.normalizeAccount({ id: "a", name: "A", parentId: "b", isGroup: true, rootType: "Asset" }),
      core.normalizeAccount({ id: "b", name: "B", parentId: "a", isGroup: true, rootType: "Asset" }),
      core.normalizeAccount({ id: "c", name: "C", parentId: "missing", isGroup: false, accountType: "Cash" }),
    ],
  };
  const validation = core.validatePlan(plan);
  assert.ok(validation.errors.some((e) => e.code === "cycle"));
  assert.ok(validation.errors.some((e) => e.code === "parent-missing"));
});

test("alta, edición, movimiento y borrado de cuentas", () => {
  const plan = basicPlan();
  const assets = plan.accounts.find((a) => a.name === "ACTIVO");
  const cashGroup = plan.accounts.find((a) => a.name === "Efectivo y Equivalentes");
  const cash = plan.accounts.find((a) => a.name === "Caja");
  const bank = plan.accounts.find((a) => a.name === "Banco");

  assert.equal(core.suggestNumber(plan, cashGroup.id), "110103");
  assert.equal(core.suggestNumber(plan, cash.id), "11010101");

  const child = core.addAccount(plan, {
    name: "Caja Chica",
    number: core.suggestNumber(plan, cashGroup.id),
    parentId: cashGroup.id,
    isGroup: false,
    accountType: "Cash",
  });
  assert.equal(child.number, "110103");

  core.updateAccount(plan, child.id, { name: "Caja Menuda" });
  assert.equal(core.findAccount(plan, child.id).name, "Caja Menuda");

  core.updateAccount(plan, cash.id, { parentId: assets.id });
  assert.equal(core.findAccount(plan, cash.id).parentId, assets.id);

  // Mover un grupo dentro de su propio descendiente debe fallar.
  assert.throws(
    () => core.updateAccount(plan, cashGroup.id, { parentId: child.id }),
    /subcuentas|mover/i
  );

  // Convertir en mayor un grupo con hijos debe fallar.
  assert.throws(
    () => core.updateAccount(plan, cashGroup.id, { isGroup: false }),
    /subcuentas/i
  );

  // Agregar un hijo a un mayor convierte al padre en grupo.
  const bankChild = core.addAccount(plan, {
    name: "Banco Secundario",
    number: "110202",
    parentId: bank.id,
    isGroup: false,
    accountType: "Bank",
  });
  assert.equal(core.findAccount(plan, bank.id).isGroup, true);
  assert.ok(core.findAccount(plan, bank.id).children === undefined);

  const removed = core.deleteAccount(plan, bank.id);
  assert.equal(removed, 2);
  assert.equal(core.findAccount(plan, bank.id), null);
  assert.equal(core.findAccount(plan, bankChild.id), null);
});

test("sugerencia de numeración con puntos y raíces", () => {
  const plan = core.createPlan({ name: "Numeración" }, [
    { key: "r", name: "Activo", number: "1", parent: null, isGroup: true, rootType: "Asset" },
    { key: "a", name: "Corriente", number: "1.01", parent: "r", isGroup: true },
    { key: "b", name: "Caja", number: "1.01.01", parent: "a", isGroup: false, accountType: "Cash" },
    { key: "c", name: "Banco", number: "1.01.02", parent: "a", isGroup: false, accountType: "Bank" },
  ]);
  const group = plan.accounts.find((a) => a.name === "Corriente");
  assert.equal(core.suggestNumber(plan, group.id), "1.01.03");
  assert.equal(core.suggestNumber(plan, null), "2");
});

test("completar requisitos ERPNext desde un plan vacío", () => {
  const plan = core.createPlan({ name: "Vacío" }, []);
  assert.equal(core.erpnextReadiness(plan).ready, false);
  const result = core.completeForErpnext(plan);
  assert.equal(result.plan.accounts.filter((a) => !a.parentId).length, 5);
  assert.equal(core.erpnextReadiness(result.plan).ready, true);
  assert.equal(core.validatePlan(result.plan).errors.length, 0);
  assert.ok(result.added.length >= 5);
  const csv = core.toErpnextCoaCsv(result.plan);
  assert.equal(parentsResolve(csv).length, 0);
  const ledgerTypes = new Set(
    result.plan.accounts.filter((a) => !a.isGroup && a.accountType).map((a) => a.accountType)
  );
  core.MANDATORY_ACCOUNT_TYPES.forEach((type) => assert.ok(ledgerTypes.has(type), type));
});

test("parseFile rechaza formatos no soportados y CSV desconocidos", () => {
  assert.throws(() => core.parseFile("x", "archivo.xlsx"), /Excel/i);
  assert.throws(() => core.parseFile("foo,bar\n1,2", "archivo.csv"), /No se reconoce/i);
  assert.throws(() => core.parseFile("{ mal json", "archivo.json"), /JSON no es válido/i);
  assert.throws(() => core.parseFile("{}", "archivo.json"), /formato reconocido/i);
});

test("CSV con BOM, punto y coma y tipos en español", () => {
  const csv = "\uFEFFAccount Name;Parent Account;Account Number;Parent Account Number;Is Group;Account Type;Root Type;Account Currency\r\n" +
    "ACTIVO;;1;;1;;Activo;VES\r\n" +
    "Caja;ACTIVO;1101;;0;Caja;;VES\r\n" +
    "Clientes;ACTIVO;1102;;0;Por cobrar;;VES\r\n";
  const result = core.parseFile(csv, "es.csv");
  assert.equal(result.plan.accounts.length, 3);
  assert.equal(result.plan.accounts.find((a) => a.name === "ACTIVO").rootType, "Asset");
  assert.equal(result.plan.accounts.find((a) => a.name === "Caja").accountType, "Cash");
  assert.equal(result.plan.accounts.find((a) => a.name === "Clientes").accountType, "Receivable");
  assert.equal(core.accountPath(result.plan, result.plan.accounts.find((a) => a.name === "Caja").id), "ACTIVO / Caja");
});

test("la exportación ERPNext exige plan completo", () => {
  const plan = core.createPlan({ name: "Incompleto" }, [
    { key: "r", name: "Activo", number: "1", parent: null, isGroup: true, rootType: "Asset" },
  ]);
  assert.throws(() => core.toErpnextCoaCsv(plan), /requisitos|Falta/i);
});

test("clonePlan genera identificadores nuevos y conserva la estructura", () => {
  const plan = basicPlan();
  const copy = core.clonePlan(plan);
  assert.notEqual(copy.id, plan.id);
  assert.equal(copy.accounts.length, plan.accounts.length);
  assert.ok(!plan.accounts.some((a) => copy.accounts.some((b) => b.id === a.id)));
  const child = copy.accounts.find((a) => a.name === "Clientes");
  assert.ok(copy.accounts.some((a) => a.id === child.parentId));
  assert.equal(core.validatePlan(copy).errors.length, 0);
});
