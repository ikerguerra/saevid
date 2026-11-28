---
id: RF-CAT-005
tipo: RF
titulo: "Navegación y localización bilingüe Español e Inglés (ES/EN)"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-001]]"
casos_de_uso:
  - "[[CU-001]]"
  - "[[CU-002]]"
entidades:
  - "[[Producto]]"
interfaces: []
---

# RF-CAT-005: Navegación y localización bilingüe Español e Inglés (ES/EN)

## Enunciado
El sistema debe ofrecer todas las páginas del escaparate, fichas de producto, herramientas de comparación, formulario de personalización y flujo de compra íntegramente localizados en español (`/es/`) e inglés (`/en/`), permitiendo cambiar de idioma en cualquier momento manteniendo la ruta equivalente y el contenido del carrito.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-001]]
- **Casos de uso:** [[CU-001]], [[CU-002]]
- **Entidades:** [[Producto]]
- **Criterios de aceptación (CA):** [[CA-CAT-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-001]]
- **Preguntas abiertas / Evolución (PA):** [[PA-008]]
- **Implementación y tests (`@spec`):** `src/components/Header.astro`, `src/i18n/ui.ts`, `src/pages/en/custom-studio.astro`, `src/pages/en/index.astro`, `src/pages/en/saddles/[slug].astro`, `src/pages/en/saddles/index.astro`, `src/pages/es/index.astro`
<!-- /AUTO:TRAZABILIDAD -->
