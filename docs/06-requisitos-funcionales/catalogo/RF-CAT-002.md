---
id: RF-CAT-002
tipo: RF
titulo: "Filtrado instantáneo y Tabla Comparativa Unificada de sillines por disciplina y anatomía"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-002]]"
casos_de_uso:
  - "[[CU-001]]"
entidades:
  - "[[Producto]]"
interfaces: []
---

# RF-CAT-002: Filtrado instantáneo y Tabla Comparativa Unificada de sillines por disciplina y anatomía

## Enunciado
El sistema debe permitir filtrar el catálogo y consultar una tabla comparativa unificada de los 7 modelos de sillines según disciplina ciclista (`Carretera`, `MTB`, `Triatlón/CRI`), anchura (`127 mm`, `140 mm`, `143 mm`), longitud (`240 mm`, `267–270 mm`), presencia de canal antiprostático, peso en gramos y precio vigente.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-002]]
- **Casos de uso:** [[CU-001]]
- **Entidades:** [[Producto]]
- **Criterios de aceptación (CA):** [[CA-CAT-002]]
- **Preguntas abiertas / Evolución (PA):** [[PA-003]]
- **Implementación y tests (`@spec`):** `src/components/CatalogExplorer.astro`, `src/components/HomeStorefront.astro`, `src/pages/en/saddles/index.astro`, `src/pages/es/sillines/index.astro`
<!-- /AUTO:TRAZABILIDAD -->
