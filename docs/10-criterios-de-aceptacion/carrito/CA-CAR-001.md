---
id: CA-CAR-001
tipo: CA
titulo: "Criterio — Persistencia del carrito y validación en servidor de cupones promocionales"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-CAR-001]]"
  - "[[RF-CAR-002]]"
---

# ✅ CA-CAR-001: Criterio — Persistencia del carrito y validación en servidor de cupones promocionales

- **Cobertura automatizada:** `tests/e2e/carrito-cupones.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Gestión de carrito persistente y aplicación de códigos promocionales

  Scenario: Adición de variante configurada desde compra rápida y apertura de Drawer
    Given un comprador en "/es/" que pulsa el botón de compra rápida en la tarjeta de "Saevid Alien"
    When el sistema procesa la acción
    Then añade 1 unidad de "Saevid Alien (Carbono Visto Mate)" por 189,00 € (18900 céntimos) y abre de inmediato el Drawer lateral de carrito permitiendo cambiar a "Brillo" o ir al checkout
    And al recargar la página o navegar a otra sección el carrito persiste intacto

  Scenario: Aplicación de cupón promocional válido y rechazo de cupón expirado
    Given un carrito con subtotal de 189,00 €
    When el comprador aplica un código promocional activo del 10 %
    Then el servidor valida el cupón y devuelve un descuento de 18,90 € (1890 céntimos) dejando el importe neto en 170,10 € (17010 céntimos)
    When intenta aplicar un código inexistente o caducado
    Then el servidor rechaza el código con estado 422 y muestra el motivo sin alterar el subtotal
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-CAR-001]], [[RF-CAR-002]]
- **Implementación y tests (`@spec`):** `tests/hito2-carrito-custom.spec.ts`
<!-- /AUTO:TRAZABILIDAD -->
