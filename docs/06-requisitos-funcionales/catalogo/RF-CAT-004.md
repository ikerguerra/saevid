---
id: RF-CAT-004
tipo: RF
titulo: "Ficha técnica de producto con selector de acabado, verificador de raíles 7x8,5 mm y enlace a variantes hermanas"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-002]]"
  - "[[NEC-003]]"
casos_de_uso:
  - "[[CU-002]]"
entidades:
  - "[[Producto]]"
  - "[[VarianteProducto]]"
interfaces: []
---

# RF-CAT-004: Ficha técnica de producto con selector de acabado, verificador de raíles 7x8,5 mm y enlace a variantes hermanas

## Enunciado
El sistema debe situar en la apertura superior de cada ficha de sillín el bloque interactivo de compra con selectores agrupados de geometría hermana (`S1.2` ↔ `S1.2 Ancho`, `Alien` ↔ `Alien Corto`, `Delta` ↔ `SCR`), acabado (`Brillo` o `Mate`) y decoración de serie, el sello de prueba de satisfacción de 20 días y la información inmediata de compatibilidad mecánica (raíles de `7 x 8,5 mm`, límite de peso del ciclista y par máximo de apriete en `Nm`), desplegando debajo la presentación editorial de ingeniería, métricas y tabla comparativa.

> [!warning] Hipótesis
> Los valores numéricos exactos de límite de peso del ciclista (`kg`), par de apriete (`Nm`) y cotas secundarias pendientes de confirmación directa por el fabricante se parametrizan conforme a `[[PA-002]]` y `[[PA-003]]`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-002]], [[NEC-003]]
- **Casos de uso:** [[CU-002]]
- **Entidades:** [[Producto]], [[VarianteProducto]]
- **Criterios de aceptación (CA):** [[CA-CAT-003]]
- **Preguntas abiertas / Evolución (PA):** [[PA-002]], [[PA-003]], [[PA-004]]
- **Implementación y tests (`@spec`):** `src/components/ProductLuxuryView.astro`, `src/data/catalog.ts`, `src/pages/en/compatibility-guide.astro`, `src/pages/en/saddles/[slug].astro`, `src/pages/es/guia-compatibilidad.astro`, `src/pages/es/sillines/[slug].astro`
<!-- /AUTO:TRAZABILIDAD -->
