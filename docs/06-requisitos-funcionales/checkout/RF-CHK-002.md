---
id: RF-CHK-002
tipo: RF
titulo: "Procesamiento de pago en modo Sandbox, registro de pedido y confirmación por correo"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-004]]"
casos_de_uso:
  - "[[CU-004]]"
entidades:
  - "[[Pedido]]"
interfaces:
  - "[[IE-001]]"
  - "[[IE-002]]"
---

# RF-CHK-002: Procesamiento de pago en modo Sandbox, registro de pedido y confirmación por correo

## Enunciado
El sistema debe procesar la transacción de compra a través de la pasarela de pagos en modo Sandbox/Test permitiendo simular pagos con tarjeta bancaria, carteras digitales, Bizum o PayPal, registrar de forma idempotente el pedido confirmado con su identificador único y enviar un correo electrónico transaccional de confirmación al comprador con el resumen completo de la orden.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-004]]
- **Casos de uso:** [[CU-004]]
- **Entidades:** [[Pedido]]
- **Interfaces externas:** [[IE-001]], [[IE-002]]
- **Criterios de aceptación (CA):** [[CA-CHK-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-003]]
- **Preguntas abiertas / Evolución (PA):** [[PA-009]]
- **Implementación y tests (`@spec`):** `src/components/CheckoutView.astro`, `src/pages/api/checkout/index.ts`
<!-- /AUTO:TRAZABILIDAD -->
