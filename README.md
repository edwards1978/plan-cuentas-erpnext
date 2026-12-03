# Plan de Cuentas · Editor independiente para ERPNext v15

Herramienta web local para **crear, abrir y actualizar planes de cuentas** con la estructura del
DocType `Account` de ERPNext v15, sin instalar ERPNext ni depender de un servidor.

Es un HTML + CSS + JavaScript sin frameworks, sin dependencias y sin conexión: se puede abrir con
doble clic o servir desde cualquier carpeta.

[![Pruebas](https://github.com/edwards1978/plan-cuentas-erpnext/actions/workflows/tests.yml/badge.svg)](https://github.com/edwards1978/plan-cuentas-erpnext/actions/workflows/tests.yml)

![Vista principal del editor](docs/preview.png)

## Inicio rápido

1. Abre `index.html` en un navegador moderno (Chrome, Edge, Firefox o Safari 15.4+).
2. Pulsa **Crear plan** y elige una estructura inicial, o **Abrir** para importar un plan existente.
3. Edita el árbol, revisa la validación y pulsa **Exportar** para descargar el CSV de ERPNext.

También puedes servirlo localmente:

```bash
cd plan-cuentas
python3 -m http.server 8080
# http://127.0.0.1:8080
```

No hay paso de compilación ni `npm install`. Las pruebas usan Node 18+:

```bash
npm test
# o: node --test tests/core.test.js
```

## Qué permite

- **Crear desde cero**: plan vacío, solo las cinco raíces, plan básico de 33 cuentas o la plantilla
  venezolana VEN-NIF de 256 cuentas.
- **Abrir uno ya creado**: respaldo JSON del editor, chart JSON de ERPNext (`{"name", "tree"}`), CSV
  del *Chart of Accounts Importer* de ERPNext o una exportación de cuentas de ERPNext.
- **Editar la jerarquía**: cuentas raíz, grupos y cuentas de mayor; mover cuentas de padre; crear,
  duplicar o eliminar ramas completas.
- **Todos los campos relevantes**: nombre, número, padre, grupo/mayor, tipos raíz, **31 tipos de
  cuenta** de ERPNext v15, moneda, tasa de impuesto, congelada, saldo debe ser, deshabilitada e
  incluir en el bruto.
- **Muchos planes**: cada plan se guarda en el navegador; puedes cambiar entre ellos, duplicarlos o
  eliminarlos.
- **Validación antes de exportar**: errores de estructura, duplicados, ciclos, requisitos del
  importador de ERPNext y opción de **completar automáticamente** lo que falte.
- **Exportar**:
  - JSON completo (respaldo y edición posterior).
  - CSV de 8 columnas para el **Chart of Accounts Importer** de ERPNext v15.
  - CSV plano en español para revisión del contador o Excel.
  - Impresión / PDF del árbol completo.
- **Búsqueda** por nombre, código, tipo de cuenta o tipo raíz, y navegación con teclado.

## Flujo recomendado

1. **Crear o abrir** el plan.
2. Editar las cuentas y los datos de la empresa/moneda en **Editar datos**.
3. Revisar el panel **Validación**. Si vas a exportar a ERPNext, deben estar los cinco tipos raíz y
   las nueve cuentas obligatorias.
4. **Exportar → CSV para ERPNext v15**.
5. En ERPNext v15: `Chart of Accounts Importer` → crear documento → empresa → adjuntar CSV →
   validar vista previa → importar.
6. Ajustar las cuentas por defecto de la empresa (CxC, CxP, banco, caja, inventario, redondeo,
   depreciación) y las plantillas de impuestos.

> **Importante:** el *Chart of Accounts Importer* **reemplaza todo el plan** de la empresa y solo
> funciona si la empresa no tiene asientos contables (`GL Entry`). Haz respaldo y prueba primero en
> un sitio de prueba. Para una empresa en producción, usa el CSV plano como referencia y aplica los
> cambios con Data Import o desde cada cuenta.

## Compatibilidad con ERPNext v15

Los campos y tipos se tomaron del DocType `Account` de **ERPNext v15.127.0** (rama `version-15`):

| Campo del editor | Campo en ERPNext | Notas |
|---|---|---|
| Nombre | `account_name` | Obligatorio, máximo 140 caracteres. |
| Número | `account_number` | Único por empresa; opcional. |
| Padre | `parent_account` | El padre debe ser grupo; una raíz no tiene padre. |
| Es grupo | `is_group` | Los grupos no reciben asientos. |
| Tipo raíz | `root_type` | Asset, Liability, Equity, Income o Expense; las subcuentas lo heredan. |
| Tipo de cuenta | `account_type` | 31 opciones de v15. |
| Moneda | `account_currency` | Vacío = moneda de la empresa. |
| Impuesto | `tax_rate` | Porcentaje. |
| Congelada | `freeze_account` | No / Sí. |
| Saldo debe ser | `balance_must_be` | Vacío, Debit o Credit. |
| Deshabilitada | `disabled` | 0 / 1. |
| Incluir en bruto | `include_in_gross` | Solo cuentas de resultado. |

El **CSV para ERPNext** contiene exactamente las ocho columnas que espera el importador:
`Account Name, Parent Account, Account Number, Parent Account Number, Is Group, Account Type,
Root Type, Account Currency`. El campo `Parent Account` se escribe como `número - nombre` cuando la
cuenta padre tiene número, igual que lo construye el importador.

### Limitaciones del CSV de ERPNext

El importador de ERPNext **no acepta** tasa de impuesto, congelada, saldo debe ser, deshabilitada ni
incluir en el bruto. Esos campos se conservan en el **JSON** y se incluyen en el **CSV plano**, pero
no viajan en el CSV de 8 columnas. Las cuentas se pueden terminar de configurar en ERPNext después
de importar.

## Formatos de archivo

### Respaldo JSON del editor

```json
{
  "format": "plan-cuentas-erpnext",
  "version": 1,
  "erpnextVersion": "v15",
  "plan": {
    "name": "Plan 2026",
    "company": "Mi empresa",
    "country": "Venezuela",
    "currency": "VES",
    "accounts": [
      {
        "id": "acc_...",
        "name": "ACTIVO",
        "number": "1",
        "parentId": null,
        "isGroup": true,
        "rootType": "Asset",
        "accountType": "",
        "currency": "",
        "taxRate": 0,
        "frozen": false,
        "balanceMustBe": "",
        "disabled": false,
        "includeInGross": false
      }
    ]
  }
}
```

Es el formato recomendado para respaldar y seguir editando. Al importarlo se crea un plan nuevo; no
se sobrescribe el existente.

### Chart JSON de ERPNext

Acepta el formato que usa ERPNext para las plantillas de planes de cuentas:

```json
{
  "name": "Venezuela VEN-NIF",
  "country_code": "ve",
  "tree": {
    "ACTIVO": {
      "root_type": "Asset",
      "account_number": "1",
      "Efectivo": { "account_number": "10" }
    }
  }
}
```

### CSV del Chart of Accounts Importer

Las ocho columnas del importador. Se admiten comas o punto y coma, BOM y las variantes en español
de los tipos (`Activo`, `Banco`, `Caja`, `Por cobrar`, etc.).

### Exportación de cuentas de ERPNext

CSV plano exportado desde la lista de `Account`, con columnas como `name`, `account_name`,
`parent_account`, `is_group`, `root_type`, `account_type`, etc. La columna `name` es necesaria para
resolver los padres.

> No se leen `.xlsx`/`.xls` para mantener la herramienta sin dependencias. Guarda la hoja como CSV.

## Actualizar un plan existente

- **En el editor:** abre el JSON, edita y vuelve a exportar. Los cambios se guardan automáticamente
  en el navegador y puedes descargar un respaldo cuando quieras.
- **En ERPNext:** el importador reemplaza el plan completo. Si la empresa ya tiene movimientos, no
  lo uses: exporta el CSV plano para revisión y aplica los cambios de forma incremental con
  `Data Import` o desde el formulario de cada cuenta, con respaldo previo.

## Plantillas incluidas

| Plantilla | Cuentas | Para qué |
|---|---:|---|
| Vacío | 0 | Empezar completamente desde cero. |
| Solo raíces | 5 | Activo, Pasivo, Patrimonio, Ingresos y Gastos. |
| Plan básico | 33 | Incluye las cinco raíces y las nueve cuentas obligatorias del importador. |
| VEN-NIF | 256 | Plan venezolano de 6 dígitos, 83 grupos y 173 cuentas de mayor. |

La plantilla **VEN-NIF** deriva de la localización `l10n_ve` de Odoo (VEN-NIF de 6 dígitos, licencia
**LGPL-3**, commit `84a6080`) y de la conversión a ERPNext incluida en este repositorio. La fuente
original y el script de conversión no se incluyen aquí. La plantilla incluye las
cuentas de enlace que ERPNext necesita (apertura, bienes recibidos no facturados, valoración de
inventario/activos, castigos y disposición de activos). **Debe revisarla el contador** antes de
usarla con datos reales, especialmente códigos, nombres y cuentas por defecto.

## Datos y privacidad

- Todo se guarda en `localStorage` de este navegador, bajo la clave `coa-editor.v1`.
- El almacenamiento está asociado al origen (protocolo, host y puerto). Si abres la app desde otra
  URL, los planes de la anterior no aparecen; usa **Exportar/Importar JSON** para trasladarlos.
- No se envía nada a ningún servidor y no hay conexión con ERPNext.
- Si abres el archivo con `file://` y el navegador bloquea el almacenamiento, la herramienta sigue
  funcionando en memoria; descarga un JSON antes de cerrar.
- Borrar los datos del navegador borra los planes. Descarga respaldos JSON con frecuencia.
- Importar siempre crea un plan nuevo, nunca sobrescribe los planes guardados.

## Estructura del proyecto

```
plan-cuentas/
├── index.html              Interfaz
├── css/app.css             Sistema visual y estilos de impresión
├── js/core.js              Lógica pura: árbol, validación, CSV, import/export
├── js/templates.js         Plantillas (básico y VEN-NIF)
├── js/app.js               Interfaz, diálogos, localStorage
├── tests/core.test.js      17 pruebas de la lógica
├── tests/fixtures/         Chart JSON para pruebas
├── examples/               Plan de ejemplo (JSON y CSV ERPNext)
├── docs/preview.png        Captura de la interfaz
└── README.md
```

`js/core.js` no toca el DOM y se puede usar desde Node para automatizar conversiones:

```js
const core = require("./js/core.js");
const templates = require("./js/templates.js");

const plan = core.createPlan(
  { name: "Plan 2026", company: "Mi empresa", country: "Venezuela", currency: "VES" },
  templates.get("basic")
);
const csv = core.toErpnextCoaCsv(plan);
```

## Pruebas

```bash
node --test tests/core.test.js
```

Cubren, entre otras cosas:

- Conteo y cobertura de las plantillas.
- Exportación ERPNext y resolución de todos los padres.
- Ida y vuelta por JSON y por CSV del importador.
- Importación de chart JSON, exportación de cuentas de ERPNext y CSV con BOM/punto y coma.
- Comillas, comas y saltos de línea dentro de nombres de cuentas.
- Duplicados, ciclos, padres inexistentes y tipos inválidos.
- Alta, edición, movimiento y borrado de cuentas.
- Sugerencia de numeración y completado automático de requisitos.

## Atajos

| Atajo | Acción |
|---|---|
| `Ctrl` + `K` | Buscar |
| `↑` / `↓` | Recorrer cuentas |
| `→` / `←` | Expandir / contraer o subir al padre |
| `Enter` | Editar la cuenta enfocada |
| `Esc` | Cerrar el diálogo o limpiar la búsqueda |

## Limitaciones conocidas

- No hay conexión directa con ERPNext ni sincronización; el puente es el CSV/JSON.
- El importador de ERPNext reemplaza el plan completo y exige una empresa sin asientos.
- La lista de tipos de cuenta está fijada a ERPNext v15.127.0; otras versiones pueden añadir tipos.
- No se leen archivos Excel binarios.
- El almacenamiento es local al navegador; no hay multiusuario ni control de concurrencia.

## Créditos

- Tipos de cuenta y estructura del DocType `Account`: ERPNext v15 (GPLv3).
- Plantilla VEN-NIF: localización `l10n_ve` de Odoo (LGPL-3) y conversión propia incluida en este
  repositorio; la fuente original no se incluye.
- La aplicación no incluye librerías de terceros.

## Licencias

- El código de la aplicación se publica sin una licencia de uso explícita; todos los derechos
  reservados salvo que se acuerde otra cosa.
- La plantilla VEN-NIF (`js/templates.js`, objeto `TEMPLATES.vennif`) y su fixture de pruebas
  (`tests/fixtures/ve_ven_nif.json`) se distribuyen bajo **LGPL-3.0**. Consulta [NOTICE](NOTICE) y
  la copia de la licencia en [third-party/LGPL-3.0.txt](third-party/LGPL-3.0.txt).
