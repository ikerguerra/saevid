---
id: ENT-002
tipo: ENT
titulo: "Variante de Producto (Acabado Brillo/Mate y Color de Serie)"
estado: borrador
actualizado: 2026-11-28
---

# 🧱 VarianteProducto (`ENT-002`)

- **Tabla física:** `public.variantes_producto`
- **Modelo relacional general:** [[Modelo de datos]]

## Descripción y Reglas de Integridad
Representa las configuraciones comprables directamente en carrito de un [[Producto]]: combinación de acabado superficial (`brillo` o `mate`) y decoración o color de serie (`Carbono Visto`, `Blanco`, `Rojo`, `Amarillo`, `Azul`, `Verde`, etc.).

- **Atributos clave:**
  - `sku` único por variante.
  - `acabado` (`CHECK (acabado IN ('brillo', 'mate'))`).
  - `suplemento_centimos` (`INTEGER >= 0`) sobre el precio vigente del modelo base.
  - `stock_disponible` (`INTEGER >= 0`) e indicador de fabricación bajo pedido.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos funcionales vinculados:** [[RF-ADM-001]], [[RF-CAR-001]], [[RF-CAT-001]], [[RF-CAT-004]]
<!-- /AUTO:TRAZABILIDAD -->
