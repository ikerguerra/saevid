---
id: RF-CAT-003
tipo: RF
titulo: "Asistente de recomendación Saevid Saddle Finder y comparador visual de siluetas"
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

# RF-CAT-003: Asistente de recomendación Saevid Saddle Finder y comparador visual de siluetas

## Enunciado
El sistema debe proporcionar un asistente interactivo de 3 pasos (modalidad ciclista, preferencia de apertura antiprostática y anchura o longitud de apoyo) que recomiende de forma razonada el modelo o modelos óptimos del catálogo, acompañado de un comparador visual que permita superponer a escala las siluetas geométricas de dos sillines seleccionados.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-002]]
- **Casos de uso:** [[CU-001]]
- **Entidades:** [[Producto]]
- **Criterios de aceptación (CA):** [[CA-CAT-002]]
- **Preguntas abiertas / Evolución (PA):** [[PA-003]]
- **Implementación y tests (`@spec`):** `src/components/CatalogExplorer.astro`, `src/pages/en/saddles/index.astro`, `src/pages/es/sillines/index.astro`
<!-- /AUTO:TRAZABILIDAD -->
