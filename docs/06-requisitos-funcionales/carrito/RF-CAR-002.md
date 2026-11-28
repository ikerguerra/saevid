---
id: RF-CAR-002
tipo: RF
titulo: "Validación y aplicación en servidor de códigos promocionales en carrito"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-004]]"
casos_de_uso:
  - "[[CU-004]]"
entidades:
  - "[[Cupon]]"
  - "[[Pedido]]"
interfaces: []
---

# RF-CAR-002: Validación y aplicación en servidor de códigos promocionales en carrito

## Enunciado
El sistema debe permitir introducir un código promocional en el carrito o checkout, verificar en el servidor su existencia, vigencia e importe mínimo requerido y aplicar el descuento correspondiente en centavos de euro sobre el subtotal, mostrando un mensaje claro si el cupón es inválido o ha expirado.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-004]]
- **Casos de uso:** [[CU-004]]
- **Entidades:** [[Cupon]], [[Pedido]]
- **Criterios de aceptación (CA):** [[CA-CAR-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-003]]
- **Implementación y tests (`@spec`):** `src/components/CartPageView.astro`, `src/lib/server/pricing.ts`, `src/lib/server/validation.ts`, `src/pages/api/cupones/validar.ts`, `src/pages/en/cart.astro`, `src/pages/es/carrito.astro`
<!-- /AUTO:TRAZABILIDAD -->
