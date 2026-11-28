---
id: RF-CAR-001
tipo: RF
titulo: "Gestión persistente del carrito de compra con variantes configuradas"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-004]]"
casos_de_uso:
  - "[[CU-002]]"
  - "[[CU-004]]"
entidades:
  - "[[Producto]]"
  - "[[VarianteProducto]]"
interfaces: []
---

# RF-CAR-001: Gestión persistente del carrito de compra con variantes configuradas

## Enunciado
El sistema debe permitir al comprador añadir variantes configuradas de sillines (modelo, acabado `Brillo`/`Mate` y color de serie) al carrito de compra —asignando la variante por defecto `Carbono Visto Mate` en las acciones de compra rápida desde tarjetas y desplegando de inmediato un panel lateral de confirmación (*Drawer*) donde ajustar acabado, cantidad o iniciar el checkout—, persistir el estado del carrito entre recargas y cambios de página y mostrar el subtotal actualizado en euros con impuestos incluidos.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-004]]
- **Casos de uso:** [[CU-002]], [[CU-004]]
- **Entidades:** [[Producto]], [[VarianteProducto]]
- **Criterios de aceptación (CA):** [[CA-CAR-001]]
- **Implementación y tests (`@spec`):** `src/components/CartDrawer.astro`, `src/components/CartPageView.astro`, `src/pages/en/cart.astro`, `src/pages/es/carrito.astro`
<!-- /AUTO:TRAZABILIDAD -->
