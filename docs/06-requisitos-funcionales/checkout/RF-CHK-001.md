---
id: RF-CHK-001
tipo: RF
titulo: "Cálculo en servidor de envíos por zona, desglose precontractual y checkout como invitado"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-004]]"
casos_de_uso:
  - "[[CU-004]]"
entidades:
  - "[[Pedido]]"
  - "[[Cupon]]"
interfaces: []
---

# RF-CHK-001: Cálculo en servidor de envíos por zona, desglose precontractual y checkout como invitado

## Enunciado
El sistema debe permitir completar el proceso de checkout sin exigir el registro previo de una cuenta —conservando en sesión los datos introducidos ante retrocesos o errores de validación—, deduciendo automáticamente la zona de envío desde el país y el código postal del comprador (España Peninsular, Islas, Unión Europea o Internacional) y recalculando en el servidor en centavos de euro el subtotal desde el catálogo oficial, el descuento por cupón, los gastos de envío y los impuestos incluidos, exigiendo la aceptación expresa de las condiciones de venta y del derecho de desistimiento antes de proceder al pago.

> [!warning] Hipótesis
> Las tarifas de envío por zona geográfica y las condiciones operativas detalladas de la devolución en la prueba de 20 días operan bajo los valores parametrizados pendientes de confirmación en `[[PA-004]]` y `[[PA-006]]`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-004]]
- **Casos de uso:** [[CU-004]]
- **Entidades:** [[Cupon]], [[Pedido]]
- **Criterios de aceptación (CA):** [[CA-CHK-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-002]], [[ADR-003]]
- **Preguntas abiertas / Evolución (PA):** [[PA-004]], [[PA-006]]
- **Implementación y tests (`@spec`):** `src/components/CheckoutView.astro`, `src/lib/server/pricing.ts`, `src/pages/api/checkout/envio.ts`, `src/pages/api/checkout/index.ts`, `src/pages/en/checkout.astro`, `src/pages/es/checkout.astro`
<!-- /AUTO:TRAZABILIDAD -->
