/*!
 * Plantillas de planes de cuentas.
 * - basic: plan base compatible con el importador de ERPNext v15.
 * - vennif: plan VEN-NIF venezolano (6 dígitos).
 * - roots: solo las cinco raíces de ERPNext.
 *
 * VEN-NIF: datos derivados de la localización l10n_ve de Odoo (VEN-NIF de 6 dígitos),
 * commit 84a6080, licencia LGPL-3. Conversión a ERPNext mantenida en el workspace de desarrollo (venif/).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CoaTemplates = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var TEMPLATES = {
    empty: [],
    roots: [
  {
    "key": "asset",
    "name": "Activo",
    "number": "1",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "liability",
    "name": "Pasivo",
    "number": "2",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "equity",
    "name": "Patrimonio",
    "number": "3",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "income",
    "name": "Ingresos",
    "number": "4",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "expense",
    "name": "Gastos",
    "number": "5",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  }
],
    basic: [
  {
    "key": "1",
    "name": "ACTIVO",
    "number": "1",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "11",
    "name": "Activo Corriente",
    "number": "11",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "1101",
    "name": "Efectivo y Equivalentes",
    "number": "1101",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "110101",
    "name": "Caja",
    "number": "110101",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Cash",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "110102",
    "name": "Banco",
    "number": "110102",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Bank",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "1102",
    "name": "Cuentas por Cobrar",
    "number": "1102",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "110201",
    "name": "Clientes",
    "number": "110201",
    "parent": "1102",
    "isGroup": false,
    "accountType": "Receivable",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "1103",
    "name": "Inventario",
    "number": "1103",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "110301",
    "name": "Mercancías",
    "number": "110301",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Stock",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "12",
    "name": "Activo No Corriente",
    "number": "12",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "1201",
    "name": "Propiedad, Planta y Equipo",
    "number": "1201",
    "parent": "12",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "120101",
    "name": "Maquinaria y Equipos",
    "number": "120101",
    "parent": "1201",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "120102",
    "name": "Depreciación Acumulada",
    "number": "120102",
    "parent": "1201",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "2",
    "name": "PASIVO",
    "number": "2",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "21",
    "name": "Pasivo Corriente",
    "number": "21",
    "parent": "2",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "2101",
    "name": "Cuentas por Pagar",
    "number": "2101",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "210101",
    "name": "Proveedores",
    "number": "210101",
    "parent": "2101",
    "isGroup": false,
    "accountType": "Payable",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "2102",
    "name": "Impuestos por Pagar",
    "number": "2102",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "210201",
    "name": "IVA por Pagar",
    "number": "210201",
    "parent": "2102",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "3",
    "name": "PATRIMONIO",
    "number": "3",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "3101",
    "name": "Capital Social",
    "number": "3101",
    "parent": "3",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "3102",
    "name": "Resultados Acumulados",
    "number": "3102",
    "parent": "3",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "4",
    "name": "INGRESOS",
    "number": "4",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "4101",
    "name": "Ingresos Operacionales",
    "number": "4101",
    "parent": "4",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "410101",
    "name": "Ventas",
    "number": "410101",
    "parent": "4101",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "5",
    "name": "COSTOS Y GASTOS",
    "number": "5",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "5101",
    "name": "Costo de Ventas",
    "number": "5101",
    "parent": "5",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "510101",
    "name": "Costo de Mercancía Vendida",
    "number": "510101",
    "parent": "5101",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "5201",
    "name": "Gastos Operacionales",
    "number": "5201",
    "parent": "5",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "520101",
    "name": "Sueldos y Salarios",
    "number": "520101",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "520102",
    "name": "Depreciación",
    "number": "520102",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Depreciation",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "520103",
    "name": "Ajuste de Inventario",
    "number": "520103",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Stock Adjustment",
    "currency": "",
    "rootType": ""
  },
  {
    "key": "520104",
    "name": "Redondeo",
    "number": "520104",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Round Off",
    "currency": "",
    "rootType": ""
  }
],
    vennif: [
  {
    "key": "1",
    "name": "ACTIVO",
    "number": "1",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "10",
    "name": "Efectivo y Equivalentes",
    "number": "10",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1012",
    "name": "Fondos por Conciliar",
    "number": "1012",
    "parent": "10",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101201",
    "name": "Cuenta Transitoria Bancaria",
    "number": "101201",
    "parent": "1012",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101202",
    "name": "Cobros en Tránsito por Conciliar",
    "number": "101202",
    "parent": "1012",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101203",
    "name": "Pagos en Tránsito por Conciliar",
    "number": "101203",
    "parent": "1012",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1013",
    "name": "Fondos en Tránsito",
    "number": "1013",
    "parent": "10",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101301",
    "name": "Transferencias Internas de Liquidez",
    "number": "101301",
    "parent": "1013",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1014",
    "name": "Bancos e Instituciones Financieras",
    "number": "1014",
    "parent": "10",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101401",
    "name": "Banco Cuenta Corriente (Bs)",
    "number": "101401",
    "parent": "1014",
    "isGroup": false,
    "accountType": "Bank",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101406",
    "name": "Cobros por Liquidar (Bs)",
    "number": "101406",
    "parent": "1014",
    "isGroup": false,
    "accountType": "Bank",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101407",
    "name": "Banco Cuenta Corriente (USD)",
    "number": "101407",
    "parent": "1014",
    "isGroup": false,
    "accountType": "Bank",
    "currency": "USD",
    "rootType": "Asset"
  },
  {
    "key": "101408",
    "name": "Banco Cuenta Corriente 2 (Bs)",
    "number": "101408",
    "parent": "1014",
    "isGroup": false,
    "accountType": "Bank",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1015",
    "name": "Efectivo en Caja",
    "number": "1015",
    "parent": "10",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101501",
    "name": "Efectivo en Divisas (USD)",
    "number": "101501",
    "parent": "1015",
    "isGroup": false,
    "accountType": "Cash",
    "currency": "USD",
    "rootType": "Asset"
  },
  {
    "key": "101502",
    "name": "Efectivo en Bolívares (Bs)",
    "number": "101502",
    "parent": "1015",
    "isGroup": false,
    "accountType": "Cash",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "101503",
    "name": "Caja Chica",
    "number": "101503",
    "parent": "1015",
    "isGroup": false,
    "accountType": "Cash",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "11",
    "name": "Activo Exigible",
    "number": "11",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1101",
    "name": "Cuentas por Cobrar Comerciales",
    "number": "1101",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110101",
    "name": "Cuentas por Cobrar Clientes",
    "number": "110101",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Receivable",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110102",
    "name": "Cuentas por Cobrar Punto de Venta",
    "number": "110102",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Receivable",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110103",
    "name": "Efectos por Cobrar",
    "number": "110103",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Receivable",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110104",
    "name": "Provisión para Cuentas Incobrables",
    "number": "110104",
    "parent": "1101",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1102",
    "name": "Otras Cuentas por Cobrar",
    "number": "1102",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110201",
    "name": "Anticipos a Proveedores",
    "number": "110201",
    "parent": "1102",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110202",
    "name": "Cuentas por Cobrar Empleados",
    "number": "110202",
    "parent": "1102",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110203",
    "name": "Cuentas por Cobrar Accionistas y Relacionadas",
    "number": "110203",
    "parent": "1102",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110204",
    "name": "Otras Cuentas por Cobrar",
    "number": "110204",
    "parent": "1102",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1103",
    "name": "Créditos y Anticipos Fiscales",
    "number": "1103",
    "parent": "11",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110301",
    "name": "IVA Crédito Fiscal",
    "number": "110301",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110302",
    "name": "Retenciones de IVA Recibidas de Clientes",
    "number": "110302",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110303",
    "name": "ISLR Retenido por Clientes",
    "number": "110303",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110304",
    "name": "Anticipos Pagados de ISLR",
    "number": "110304",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110305",
    "name": "Otros Créditos Fiscales",
    "number": "110305",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "110306",
    "name": "IVA Crédito Fiscal - Alícuota Adicional",
    "number": "110306",
    "parent": "1103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "12",
    "name": "Inventarios",
    "number": "12",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1201",
    "name": "Inventarios",
    "number": "1201",
    "parent": "12",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "120101",
    "name": "Inventarios",
    "number": "120101",
    "parent": "1201",
    "isGroup": false,
    "accountType": "Stock",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1205",
    "name": "Cuentas Transitorias de Inventario",
    "number": "1205",
    "parent": "12",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "120503",
    "name": "Costos de Producción en Proceso",
    "number": "120503",
    "parent": "1205",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "13",
    "name": "Pagos Anticipados",
    "number": "13",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1301",
    "name": "Gastos Pagados por Anticipado",
    "number": "1301",
    "parent": "13",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "130101",
    "name": "Gastos Pagados por Anticipado",
    "number": "130101",
    "parent": "1301",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "130102",
    "name": "Gastos Diferidos",
    "number": "130102",
    "parent": "1301",
    "isGroup": false,
    "accountType": "Current Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "15",
    "name": "Propiedad, Planta y Equipo",
    "number": "15",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1501",
    "name": "Propiedad, Planta y Equipo al Costo",
    "number": "1501",
    "parent": "15",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150101",
    "name": "Terrenos",
    "number": "150101",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150102",
    "name": "Edificaciones",
    "number": "150102",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150103",
    "name": "Mejoras a Propiedades Arrendadas",
    "number": "150103",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150104",
    "name": "Maquinaria y Equipos",
    "number": "150104",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150105",
    "name": "Mobiliario y Enseres",
    "number": "150105",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150106",
    "name": "Equipos de Computación y Comunicación",
    "number": "150106",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150107",
    "name": "Vehículos",
    "number": "150107",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Fixed Asset",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150108",
    "name": "Construcciones y Montajes en Proceso",
    "number": "150108",
    "parent": "1501",
    "isGroup": false,
    "accountType": "Capital Work in Progress",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1502",
    "name": "Depreciación Acumulada",
    "number": "1502",
    "parent": "15",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150201",
    "name": "Depreciación Acumulada Edificaciones",
    "number": "150201",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150202",
    "name": "Depreciación Acumulada Mejoras a Propiedades Arrendadas",
    "number": "150202",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150203",
    "name": "Depreciación Acumulada Maquinaria y Equipos",
    "number": "150203",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150204",
    "name": "Depreciación Acumulada Mobiliario y Enseres",
    "number": "150204",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150205",
    "name": "Depreciación Acumulada Equipos de Computación y Comunicación",
    "number": "150205",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "150206",
    "name": "Depreciación Acumulada Vehículos",
    "number": "150206",
    "parent": "1502",
    "isGroup": false,
    "accountType": "Accumulated Depreciation",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "16",
    "name": "Intangibles",
    "number": "16",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1601",
    "name": "Activos Intangibles",
    "number": "1601",
    "parent": "16",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "160101",
    "name": "Software y Licencias Adquiridas",
    "number": "160101",
    "parent": "1601",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "160102",
    "name": "Amortización Acumulada de Intangibles",
    "number": "160102",
    "parent": "1601",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "17",
    "name": "Otros Activos No Corrientes",
    "number": "17",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1701",
    "name": "Otros Activos No Corrientes",
    "number": "1701",
    "parent": "17",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "170101",
    "name": "Fideicomiso de Prestaciones Sociales",
    "number": "170101",
    "parent": "1701",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "170102",
    "name": "Depósitos en Garantía",
    "number": "170102",
    "parent": "1701",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "18",
    "name": "Cuentas Temporales",
    "number": "18",
    "parent": "1",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "1801",
    "name": "Apertura y Cuentas Transitorias",
    "number": "1801",
    "parent": "18",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "180101",
    "name": "Cuenta Temporal de Apertura",
    "number": "180101",
    "parent": "1801",
    "isGroup": false,
    "accountType": "Temporary",
    "currency": "",
    "rootType": "Asset"
  },
  {
    "key": "2",
    "name": "PASIVO",
    "number": "2",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "21",
    "name": "Pasivo Corriente",
    "number": "21",
    "parent": "2",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2101",
    "name": "Cuentas por Pagar Comerciales",
    "number": "2101",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210101",
    "name": "Cuentas por Pagar Proveedores",
    "number": "210101",
    "parent": "2101",
    "isGroup": false,
    "accountType": "Payable",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210103",
    "name": "Efectos por Pagar",
    "number": "210103",
    "parent": "2101",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2102",
    "name": "Anticipos de Clientes",
    "number": "2102",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210201",
    "name": "Anticipos Recibidos de Clientes",
    "number": "210201",
    "parent": "2102",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2103",
    "name": "Obligaciones Fiscales — IVA e IGTF",
    "number": "2103",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210301",
    "name": "IVA Débito Fiscal",
    "number": "210301",
    "parent": "2103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210302",
    "name": "IVA por Pagar (Cuota Tributaria)",
    "number": "210302",
    "parent": "2103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210303",
    "name": "Retenciones de IVA por Enterar",
    "number": "210303",
    "parent": "2103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210304",
    "name": "IGTF Percibido por Enterar",
    "number": "210304",
    "parent": "2103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210305",
    "name": "IVA Débito Fiscal - Alícuota Adicional",
    "number": "210305",
    "parent": "2103",
    "isGroup": false,
    "accountType": "Tax",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2104",
    "name": "Obligaciones Fiscales — ISLR y Otros",
    "number": "2104",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210401",
    "name": "Retenciones de ISLR por Enterar",
    "number": "210401",
    "parent": "2104",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210402",
    "name": "ISLR por Pagar",
    "number": "210402",
    "parent": "2104",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210403",
    "name": "Impuesto Municipal por Pagar",
    "number": "210403",
    "parent": "2104",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210404",
    "name": "Otros Impuestos y Contribuciones por Pagar",
    "number": "210404",
    "parent": "2104",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2105",
    "name": "Obligaciones Laborales y Parafiscales",
    "number": "2105",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210501",
    "name": "Sueldos y Salarios por Pagar",
    "number": "210501",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210502",
    "name": "Cesta Ticket por Pagar",
    "number": "210502",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210503",
    "name": "IVSS por Pagar",
    "number": "210503",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210504",
    "name": "FAOV por Pagar",
    "number": "210504",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210505",
    "name": "RPE (Paro Forzoso) por Pagar",
    "number": "210505",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210506",
    "name": "INCES por Pagar",
    "number": "210506",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210507",
    "name": "Retención ISLR Empleados (AR-I) por Pagar",
    "number": "210507",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210508",
    "name": "Liquidaciones por Pagar",
    "number": "210508",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210509",
    "name": "Propinas y Porcentaje de Servicio por Pagar",
    "number": "210509",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210510",
    "name": "Contribución Especial de Pensiones por Pagar",
    "number": "210510",
    "parent": "2105",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2106",
    "name": "Provisiones Laborales Corrientes",
    "number": "2106",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210601",
    "name": "Provisión para Utilidades",
    "number": "210601",
    "parent": "2106",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210602",
    "name": "Provisión para Vacaciones",
    "number": "210602",
    "parent": "2106",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210603",
    "name": "Provisión para Bono Vacacional",
    "number": "210603",
    "parent": "2106",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2107",
    "name": "Otras Cuentas por Pagar",
    "number": "2107",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210701",
    "name": "Cuentas por Pagar Accionistas y Relacionadas",
    "number": "210701",
    "parent": "2107",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210702",
    "name": "Dividendos por Pagar",
    "number": "210702",
    "parent": "2107",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210703",
    "name": "Tarjetas de Crédito por Pagar",
    "number": "210703",
    "parent": "2107",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210704",
    "name": "Otras Cuentas por Pagar",
    "number": "210704",
    "parent": "2107",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2108",
    "name": "Obligaciones Financieras a Corto Plazo",
    "number": "2108",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210801",
    "name": "Préstamos Bancarios a Corto Plazo",
    "number": "210801",
    "parent": "2108",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210802",
    "name": "Porción Corriente de Préstamos a Largo Plazo",
    "number": "210802",
    "parent": "2108",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2109",
    "name": "Cuentas de Enlace por Pagar",
    "number": "2109",
    "parent": "21",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210901",
    "name": "Bienes Recibidos No Facturados",
    "number": "210901",
    "parent": "2109",
    "isGroup": false,
    "accountType": "Stock Received But Not Billed",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210902",
    "name": "Activos Recibidos No Facturados",
    "number": "210902",
    "parent": "2109",
    "isGroup": false,
    "accountType": "Asset Received But Not Billed",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "210903",
    "name": "Ingresos Diferidos",
    "number": "210903",
    "parent": "2109",
    "isGroup": false,
    "accountType": "Current Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "22",
    "name": "Pasivo No Corriente",
    "number": "22",
    "parent": "2",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2201",
    "name": "Provisiones Laborales a Largo Plazo (LOTTT)",
    "number": "2201",
    "parent": "22",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "220101",
    "name": "Provisión para Prestaciones Sociales (Garantía)",
    "number": "220101",
    "parent": "2201",
    "isGroup": false,
    "accountType": "Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "220102",
    "name": "Provisión para Intereses sobre Prestaciones Sociales",
    "number": "220102",
    "parent": "2201",
    "isGroup": false,
    "accountType": "Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "2202",
    "name": "Obligaciones Financieras a Largo Plazo",
    "number": "2202",
    "parent": "22",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "220201",
    "name": "Préstamos Bancarios a Largo Plazo",
    "number": "220201",
    "parent": "2202",
    "isGroup": false,
    "accountType": "Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "220202",
    "name": "Cuentas por Pagar Accionistas a Largo Plazo",
    "number": "220202",
    "parent": "2202",
    "isGroup": false,
    "accountType": "Liability",
    "currency": "",
    "rootType": "Liability"
  },
  {
    "key": "3",
    "name": "PATRIMONIO",
    "number": "3",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "31",
    "name": "Capital",
    "number": "31",
    "parent": "3",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "3101",
    "name": "Capital",
    "number": "3101",
    "parent": "31",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "310101",
    "name": "Capital Social",
    "number": "310101",
    "parent": "3101",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "310102",
    "name": "Aportes por Capitalizar",
    "number": "310102",
    "parent": "3101",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "310103",
    "name": "Actualización del Capital",
    "number": "310103",
    "parent": "3101",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "32",
    "name": "Reservas",
    "number": "32",
    "parent": "3",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "3201",
    "name": "Reservas",
    "number": "3201",
    "parent": "32",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "320101",
    "name": "Reserva Legal",
    "number": "320101",
    "parent": "3201",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "33",
    "name": "Resultados",
    "number": "33",
    "parent": "3",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "3301",
    "name": "Resultados",
    "number": "3301",
    "parent": "33",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "330101",
    "name": "Resultados Acumulados",
    "number": "330101",
    "parent": "3301",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "330102",
    "name": "Resultado del Ejercicio",
    "number": "330102",
    "parent": "3301",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "330103",
    "name": "Resultados Acumulados por Exposición a la Inflación",
    "number": "330103",
    "parent": "3301",
    "isGroup": false,
    "accountType": "Equity",
    "currency": "",
    "rootType": "Equity"
  },
  {
    "key": "4",
    "name": "INGRESOS",
    "number": "4",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "41",
    "name": "Ventas",
    "number": "41",
    "parent": "4",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "4101",
    "name": "Ventas",
    "number": "4101",
    "parent": "41",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "410101",
    "name": "Ventas de Bienes y Servicios",
    "number": "410101",
    "parent": "4101",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "42",
    "name": "Devoluciones y Descuentos",
    "number": "42",
    "parent": "4",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "4201",
    "name": "Devoluciones y Descuentos",
    "number": "4201",
    "parent": "42",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "420101",
    "name": "Devoluciones en Ventas",
    "number": "420101",
    "parent": "4201",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "420102",
    "name": "Descuentos y Rebajas en Ventas",
    "number": "420102",
    "parent": "4201",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "43",
    "name": "Ingresos No Operacionales",
    "number": "43",
    "parent": "4",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "4301",
    "name": "Ingresos No Operacionales",
    "number": "4301",
    "parent": "43",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430101",
    "name": "Diferencia en Cambio Positiva",
    "number": "430101",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430102",
    "name": "Intereses Ganados",
    "number": "430102",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430103",
    "name": "Sobrantes de Caja",
    "number": "430103",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430104",
    "name": "Descuentos por Pronto Pago Obtenidos",
    "number": "430104",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430105",
    "name": "Ganancia por Redondeo",
    "number": "430105",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Round Off",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "430106",
    "name": "Otros Ingresos",
    "number": "430106",
    "parent": "4301",
    "isGroup": false,
    "accountType": "Income Account",
    "currency": "",
    "rootType": "Income"
  },
  {
    "key": "5",
    "name": "COSTOS",
    "number": "5",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "51",
    "name": "Costo de Ventas",
    "number": "51",
    "parent": "5",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "5101",
    "name": "Costo de Ventas",
    "number": "5101",
    "parent": "51",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "510101",
    "name": "Costo de Ventas",
    "number": "510101",
    "parent": "5101",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "510104",
    "name": "Costo de Empaques y Suministros",
    "number": "510104",
    "parent": "5101",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "52",
    "name": "Mermas",
    "number": "52",
    "parent": "5",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "5201",
    "name": "Mermas",
    "number": "5201",
    "parent": "52",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "520101",
    "name": "Mermas y Desperdicios",
    "number": "520101",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "520102",
    "name": "Ajustes de Inventario",
    "number": "520102",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Stock Adjustment",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "520103",
    "name": "Consumo Interno y Cortesías",
    "number": "520103",
    "parent": "5201",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "53",
    "name": "Variaciones",
    "number": "53",
    "parent": "5",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "5301",
    "name": "Variaciones",
    "number": "5301",
    "parent": "53",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "530101",
    "name": "Variación de Precios de Compra",
    "number": "530101",
    "parent": "5301",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "530102",
    "name": "Variación de Costos de Producción",
    "number": "530102",
    "parent": "5301",
    "isGroup": false,
    "accountType": "Cost of Goods Sold",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6",
    "name": "GASTOS",
    "number": "6",
    "parent": null,
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "61",
    "name": "Gastos de Personal",
    "number": "61",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6101",
    "name": "Remuneraciones al Personal",
    "number": "6101",
    "parent": "61",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610101",
    "name": "Sueldos y Salarios",
    "number": "610101",
    "parent": "6101",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610102",
    "name": "Bono Nocturno",
    "number": "610102",
    "parent": "6101",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610103",
    "name": "Horas Extras",
    "number": "610103",
    "parent": "6101",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610104",
    "name": "Días Feriados y de Descanso Trabajados",
    "number": "610104",
    "parent": "6101",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610105",
    "name": "Bonificaciones e Incentivos",
    "number": "610105",
    "parent": "6101",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6102",
    "name": "Beneficios al Personal",
    "number": "6102",
    "parent": "61",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610201",
    "name": "Cesta Ticket (Beneficio de Alimentación)",
    "number": "610201",
    "parent": "6102",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610202",
    "name": "Uniformes y Dotación de Personal",
    "number": "610202",
    "parent": "6102",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610203",
    "name": "Adiestramiento y Capacitación",
    "number": "610203",
    "parent": "6102",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610204",
    "name": "Otros Beneficios al Personal",
    "number": "610204",
    "parent": "6102",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6103",
    "name": "Aportes Patronales y Parafiscales",
    "number": "6103",
    "parent": "61",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610301",
    "name": "Aporte Patronal IVSS",
    "number": "610301",
    "parent": "6103",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610302",
    "name": "Aporte Patronal FAOV",
    "number": "610302",
    "parent": "6103",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610303",
    "name": "Aporte Patronal RPE (Paro Forzoso)",
    "number": "610303",
    "parent": "6103",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610304",
    "name": "Aporte Patronal INCES",
    "number": "610304",
    "parent": "6103",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610305",
    "name": "Aporte Contribución Especial de Pensiones",
    "number": "610305",
    "parent": "6103",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6104",
    "name": "Provisiones y Prestaciones Laborales",
    "number": "6104",
    "parent": "61",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610401",
    "name": "Gasto por Prestaciones Sociales",
    "number": "610401",
    "parent": "6104",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610402",
    "name": "Gasto por Intereses sobre Prestaciones Sociales",
    "number": "610402",
    "parent": "6104",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610403",
    "name": "Gasto por Utilidades",
    "number": "610403",
    "parent": "6104",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610404",
    "name": "Gasto por Vacaciones",
    "number": "610404",
    "parent": "6104",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "610405",
    "name": "Gasto por Bono Vacacional",
    "number": "610405",
    "parent": "6104",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "62",
    "name": "Ocupación y Mantenimiento",
    "number": "62",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6201",
    "name": "Ocupación y Servicios Básicos",
    "number": "6201",
    "parent": "62",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620101",
    "name": "Alquiler de Local",
    "number": "620101",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620102",
    "name": "Condominio",
    "number": "620102",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620103",
    "name": "Electricidad",
    "number": "620103",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620104",
    "name": "Agua",
    "number": "620104",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620105",
    "name": "Gas",
    "number": "620105",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620106",
    "name": "Internet y Telefonía",
    "number": "620106",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620107",
    "name": "Aseo Urbano y Manejo de Desechos",
    "number": "620107",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620108",
    "name": "Vigilancia y Seguridad",
    "number": "620108",
    "parent": "6201",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6202",
    "name": "Mantenimiento y Reparaciones",
    "number": "6202",
    "parent": "62",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620201",
    "name": "Mantenimiento de Local e Instalaciones",
    "number": "620201",
    "parent": "6202",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620202",
    "name": "Mantenimiento de Maquinaria y Equipos",
    "number": "620202",
    "parent": "6202",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620203",
    "name": "Fumigación y Control de Plagas",
    "number": "620203",
    "parent": "6202",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "620204",
    "name": "Repuestos y Materiales de Mantenimiento",
    "number": "620204",
    "parent": "6202",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "63",
    "name": "Mercadeo",
    "number": "63",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6301",
    "name": "Publicidad y Mercadeo",
    "number": "6301",
    "parent": "63",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "630101",
    "name": "Publicidad y Mercadeo",
    "number": "630101",
    "parent": "6301",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "630103",
    "name": "Promociones y Eventos",
    "number": "630103",
    "parent": "6301",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "64",
    "name": "Servicios Profesionales",
    "number": "64",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6401",
    "name": "Servicios Profesionales y Contratados",
    "number": "6401",
    "parent": "64",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "640101",
    "name": "Honorarios Profesionales",
    "number": "640101",
    "parent": "6401",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "640102",
    "name": "Servicios Contratados a Terceros",
    "number": "640102",
    "parent": "6401",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "640103",
    "name": "Licencias, Software, Suscripciones y Afiliaciones",
    "number": "640103",
    "parent": "6401",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "640104",
    "name": "Gastos Legales y Notariales",
    "number": "640104",
    "parent": "6401",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "65",
    "name": "Gastos Financieros",
    "number": "65",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6501",
    "name": "Gastos Financieros",
    "number": "6501",
    "parent": "65",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650101",
    "name": "Comisiones Bancarias",
    "number": "650101",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650102",
    "name": "Comisiones de Puntos de Venta y Pasarelas de Pago",
    "number": "650102",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650103",
    "name": "Intereses y Gastos de Financiamiento",
    "number": "650103",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650104",
    "name": "Diferencia en Cambio Negativa",
    "number": "650104",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650105",
    "name": "Faltantes de Caja",
    "number": "650105",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650106",
    "name": "Descuentos por Pronto Pago Otorgados",
    "number": "650106",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "650107",
    "name": "Pérdida por Redondeo",
    "number": "650107",
    "parent": "6501",
    "isGroup": false,
    "accountType": "Round Off",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "66",
    "name": "Tributos",
    "number": "66",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6601",
    "name": "Impuestos y Contribuciones",
    "number": "6601",
    "parent": "66",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "660101",
    "name": "Gasto por IGTF",
    "number": "660101",
    "parent": "6601",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "660102",
    "name": "Impuesto Municipal (Patente de Industria y Comercio)",
    "number": "660102",
    "parent": "6601",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "660103",
    "name": "IVA Crédito Fiscal No Deducible",
    "number": "660103",
    "parent": "6601",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "660104",
    "name": "Otros Impuestos, Tasas y Contribuciones",
    "number": "660104",
    "parent": "6601",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6602",
    "name": "Impuesto sobre la Renta",
    "number": "6602",
    "parent": "66",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "660201",
    "name": "Gasto de Impuesto sobre la Renta (ISLR)",
    "number": "660201",
    "parent": "6602",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "67",
    "name": "Depreciación y Amortización",
    "number": "67",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6701",
    "name": "Depreciación, Amortización y Deterioro",
    "number": "6701",
    "parent": "67",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "670101",
    "name": "Gasto de Depreciación de Propiedad, Planta y Equipo",
    "number": "670101",
    "parent": "6701",
    "isGroup": false,
    "accountType": "Depreciation",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "670102",
    "name": "Gasto de Amortización de Intangibles",
    "number": "670102",
    "parent": "6701",
    "isGroup": false,
    "accountType": "Depreciation",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "670103",
    "name": "Gasto por Cuentas Incobrables",
    "number": "670103",
    "parent": "6701",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "68",
    "name": "Otros Gastos",
    "number": "68",
    "parent": "6",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6801",
    "name": "Gastos Generales de Operación",
    "number": "6801",
    "parent": "68",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680101",
    "name": "Papelería y Artículos de Oficina",
    "number": "680101",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680102",
    "name": "Artículos y Servicios de Limpieza",
    "number": "680102",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680103",
    "name": "Gastos de Viaje y Representación",
    "number": "680103",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680104",
    "name": "Transporte, Fletes y Encomiendas",
    "number": "680104",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680105",
    "name": "Seguros",
    "number": "680105",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680107",
    "name": "Otros Gastos Operativos",
    "number": "680107",
    "parent": "6801",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6802",
    "name": "Multas, Sanciones y Donaciones",
    "number": "6802",
    "parent": "68",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680201",
    "name": "Multas y Sanciones",
    "number": "680201",
    "parent": "6802",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680202",
    "name": "Donaciones y Liberalidades",
    "number": "680202",
    "parent": "6802",
    "isGroup": false,
    "accountType": "Expense Account",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "6803",
    "name": "Valoración de Inventario y Ajustes",
    "number": "6803",
    "parent": "68",
    "isGroup": true,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680301",
    "name": "Gastos Incluidos en la Valoración de Inventario",
    "number": "680301",
    "parent": "6803",
    "isGroup": false,
    "accountType": "Expenses Included In Valuation",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680302",
    "name": "Gastos Incluidos en la Valoración de Activos",
    "number": "680302",
    "parent": "6803",
    "isGroup": false,
    "accountType": "Expenses Included In Asset Valuation",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680303",
    "name": "Castigos y Bajas",
    "number": "680303",
    "parent": "6803",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  },
  {
    "key": "680304",
    "name": "Ganancia/Pérdida en Disposición de Activos",
    "number": "680304",
    "parent": "6803",
    "isGroup": false,
    "accountType": "",
    "currency": "",
    "rootType": "Expense"
  }
]
  };
  var META = {
  "empty": {
    "label": "Plan vacío",
    "description": "Empieza sin cuentas y crea la estructura a tu medida.",
    "count": 0
  },
  "roots": {
    "label": "Solo raíces",
    "description": "Las cinco raíces obligatorias de ERPNext para empezar rápido.",
    "count": 5
  },
  "basic": {
    "label": "Plan básico",
    "description": "Estructura mínima con las cuentas y tipos que exige el importador de ERPNext.",
    "count": 33
  },
  "vennif": {
    "label": "VEN-NIF (Venezuela)",
    "description": "Plan venezolano de 6 dígitos, 256 cuentas, listo para revisar y adaptar.",
    "count": 256,
    "source": "Localización l10n_ve de Odoo (LGPL-3), conversión propia para ERPNext v15."
  }
};
  function get(key) {
    var rows = TEMPLATES[key] || [];
    return JSON.parse(JSON.stringify(rows));
  }
  return { get: get, meta: META, templates: TEMPLATES };
});
