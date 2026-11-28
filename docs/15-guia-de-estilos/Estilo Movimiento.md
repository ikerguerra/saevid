---
id: EST-005
tipo: ESTILO
titulo: "Estilo Movimiento — Microinteracciones Secas y Reduced Motion"
estado: vigente
actualizado: 2026-11-28
requisitos:
  - "[[RNF-ACC-002]]"
  - "[[RNF-REND-001]]"
  - "[[RNF-UX-003]]"
---

# ⚡ EST-005: Estilo Movimiento — Microinteracciones Secas y Reduced Motion

Referencia principal: [[Guia de estilos]].

## 1. Principios de Movimiento
- **Precisión mecánica (`--transition-fast: 140ms ease-out`):** Las interacciones de hover sobre botones, tarjetas de producto y miniaturas de galería responden de forma inmediata y seca (`140ms`), evitando rebotes elásticos (*spring*), desplazamientos verticales exagerados (`translateY`) o resplandores lentos que penalicen la percepción de sobriedad técnica.
- **Cero CLS (`RNF-REND-001`):** Todas las imágenes de sillines y miniaturas reservan su relación de aspecto explícita para evitar desplazamientos de layout durante la carga.
- **Respeto a `prefers-reduced-motion: reduce`:** Cuando el sistema operativo del usuario solicita reducir el movimiento, todas las transiciones y desplazamientos suaves de scroll se desactivan instantáneamente (`transition-duration: 0.01ms !important; scroll-behavior: auto !important;`).

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RNF-ACC-002]], [[RNF-REND-001]], [[RNF-UX-003]]
- **Implementación y tests (`@spec`):** `src/styles/global.css`
<!-- /AUTO:TRAZABILIDAD -->
