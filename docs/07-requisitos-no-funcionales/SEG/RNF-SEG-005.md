---
id: RNF-SEG-005
tipo: RNF
titulo: "Integridad monetaria y autoridad de precios en servidor"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEG-005: Integridad monetaria y autoridad de precios en servidor

## Enunciado
El sistema debe calcular precios, descuentos, impuestos, gastos de envío e importes totales exclusivamente en el servidor utilizando unidades mínimas enteras de moneda (céntimos), ignorando cualquier importe o descuento enviado desde el navegador.

## Criterio de verificación
Pruebas de manipulación de payload en checkout confirmando que el servidor recalcula el total desde catálogo/reglas vigentes y rechaza inconsistencias.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Decisiones de arquitectura (ADR):** [[ADR-002]], [[ADR-003]]
- **Preguntas abiertas / Evolución (PA):** [[PA-001]], [[PA-009]]
- **Implementación y tests (`@spec`):** `src/lib/server/pricing.ts`, `src/pages/api/checkout/index.ts`, `src/pages/api/cupones/validar.ts`
<!-- /AUTO:TRAZABILIDAD -->
