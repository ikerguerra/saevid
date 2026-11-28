---
id: CA-CHK-001
tipo: CA
titulo: "Criterio — Checkout como invitado, cálculo en servidor por zona y pago Sandbox idempotente"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-CHK-001]]"
  - "[[RF-CHK-002]]"
---

# ✅ CA-CHK-001: Criterio — Checkout como invitado, cálculo en servidor por zona y pago Sandbox idempotente

- **Cobertura automatizada:** `tests/e2e/checkout-sandbox.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Checkout transaccional con autoridad monetaria en servidor y pasarela Sandbox

  Scenario: Detección automática de zona por país y código postal e inmunidad en servidor
    Given un comprador invitado en "/es/checkout" con un sillín "Saevid SCR" (195,00 € / 19500 céntimos)
    When introduce país "España" y código postal "35001" (Canarias) o país "Alemania", acepta las condiciones de venta y envía la orden incluso si el payload del navegador manipula el precio a 100 céntimos
    Then el servidor deduce automáticamente la zona de envío correspondiente sin selector manual duplicado, ignora el precio del cliente, recalcula el total desde la base de datos en centavos (19500 + tarifa de envío de zona) y conserva los datos del formulario ante cualquier error o retroceso

  Scenario: Confirmación de pago en modo Sandbox y envío de correo transaccional
    Given una orden de pago iniciada en la pasarela en modo Sandbox
    When la pasarela confirma el pago exitoso (Tarjeta, Bizum o PayPal simulado)
    Then el sistema actualiza el pedido a estado "pagado" de forma idempotente, vacía el carrito, muestra la pantalla de confirmación con el número de pedido y dispara el correo transaccional al comprador
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-CHK-001]], [[RF-CHK-002]]
<!-- /AUTO:TRAZABILIDAD -->
