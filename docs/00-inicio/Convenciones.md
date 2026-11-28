---
id: DOC-CON-001
tipo: DOC
titulo: "Convenciones de la Bóveda SRS (ISO/IEC/IEEE 29148)"
estado: vigente
actualizado: 2026-11-28
---

# 📐 Convenciones de la Bóveda SRS

## 1. Reglas Fundamentales (Resumidas en `CLAUDE.md`)
1. **Regla Zero-Invention:** No inventar requisitos, endpoints, columnas de base de datos ni reglas de negocio en código. Toda duda funcional abre una `[[PA-NNN]]` en `13-preguntas-abiertas/`. Si algo depende de un supuesto temporal, debe marcarse con `> [!warning] Hipótesis`.
2. **IDs estables (`Regla 2`):** Nunca renumerar ni reutilizar identificadores. Numeración correlativa y prefijos normalizados según tabla de frontmatter.
3. **Separación Requisitos vs Implementación (`Regla 3`):**
   - Todo `RF-<MOD>-NNN` y `RNF-<CAT>-NNN` describe **un único comportamiento verificable** en `## Enunciado` redactado con **«El sistema debe…»** y **sin mencionar frameworks, librerías ni proveedores** (p. ej. sin Astro, Supabase, Stripe, Cloudflare, React o PostgreSQL).
   - Las elecciones tecnológicas residen exclusivamente en `08-interfaces-externas/`, `12-decisiones/` (`ADR-*`) y `14-stack/`.
4. **Relaciones en un solo sentido (`Regla 4`):**
   - Cada nota declara únicamente sus dependencias hacia niveles superiores o entidades que consume:
     - `NEC` → `objetivos`, `actores`
     - `CU` → `necesidades`, `actores`
     - `RF` → `necesidades`, `casos_de_uso`, `entidades`, `interfaces`
     - `RNF` → `objetivos`, `necesidades`, `interfaces`
     - `CA` → `requisitos`
     - `ADR` → `requisitos`
     - `PA` → `afecta`
   - Prohibido escribir claves inversas manuales (`criterios`, `adrs`, `referenciado_por`, etc.); `boveda.py indices` calcula las inversas dentro de `<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->`.

## 2. Esquema de Frontmatter y Estados Permitidos

| Tipo | Prefijo / Carpeta | Estados Válidos |
| :--- | :--- | :--- |
| `OBJ` | `03-objetivos/OBJ-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `NEC` / `ACT` | `04-necesidades/` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `CU` | `05-casos-de-uso/CU-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `RF` | `06-requisitos-funcionales/<mod>/RF-<MOD>-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `RNF` | `07-requisitos-no-funcionales/<cat>/RNF-<CAT>-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `IE` | `08-interfaces-externas/IE-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `ENT` | `09-modelo-de-datos/entidades/<Nombre>.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `CA` | `10-criterios-de-aceptacion/<mod>/CA-<MOD>-NNN.md` | `borrador`, `propuesto`, `aprobado`, `implementado`, `verificado`, `descartado` |
| `ADR` | `12-decisiones/ADR-NNN.md` | `propuesto`, `aceptado`, `sustituido`, `descartado` |
| `PA` | `13-preguntas-abiertas/PA-NNN.md` | `abierta`, `resuelta`, `descartada` |
| `DOC` / `INDICE` / `STACK` / `ESTILO` | Varias | `vigente`, `borrador`, `descartado` |

## 3. Convenciones Técnicas Transversales del Código
- **Moneda en BD y Lógica:** Enteros (`INTEGER`) en **centavos de `EUR`** con IVA incluido (ej. `28500` = `285,00 €`).
- **Trazabilidad Código ↔ SRS:** Los ficheros bajo `src/`, `tests/` y `scripts/` usan `// @spec docs/<ruta>.md` y las migraciones SQL usan `-- Ref: SRS [[<Nota>]]`.
- **Pipeline de Calidad y Aprobación de Requisitos (DoD):** Cualquier requisito (`RF`/`RNF`) solo alcanza estado `verificado` (`VERIFIED`) tras superar íntegramente las 6 Puertas de `[[DoD-Verification-Standards]]`, quedar trazado en `[[Traceability-Matrix]]` y ser validado mediante la pirámide y pipeline CI/CD definidos en `[[Testing-CI-Strategy]]` (`pnpm run test:ci` y `pnpm run test:e2e`); cualquier modificación de la bóveda debe superar `boveda.py indices` y `boveda.py validar`.
