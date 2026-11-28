---
id: ENT-004
tipo: ENT
titulo: "Pedido y Líneas de Pedido"
estado: borrador
actualizado: 2026-11-28
---

# 🧱 Pedido (`ENT-004`)

- **Tabla física:** `public.pedidos` (y detalle en `public.lineas_pedido`)
- **Modelo relacional general:** [[Modelo de datos]]

## Descripción y Reglas de Integridad
Representa una orden de compra generada por un comprador (invitado o autenticado) junto con la instantánea inmutable de las líneas adquiridas y los importes calculados en servidor en **centavos de `EUR`**.

- **Atributos clave:**
  - `numero_pedido` legible único (p. ej. `SAE-2026-0001`).
  - `estado` (`pendiente_pago`, `pagado`, `en_fabricacion`, `enviado`, `entregado`, `devuelto_20_dias`, `cancelado`).
  - Datos de comprador, dirección postal y `zona_envio` (`espana_peninsula`, `espana_islas`, `union_europea`, `internacional`).
  - Importes en centavos (`subtotal_centimos`, `descuento_centimos`, `envio_centimos`, `impuestos_centimos`, `total_centimos >= 0`) cumpliendo `total_centimos = subtotal_centimos - descuento_centimos + envio_centimos`.
  - En cada línea de pedido se congela el nombre del modelo, acabado, color, cantidad y `precio_unitario_centimos` vigente en el instante de la compra.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos funcionales vinculados:** [[RF-ADM-001]], [[RF-CAR-002]], [[RF-CHK-001]], [[RF-CHK-002]]
<!-- /AUTO:TRAZABILIDAD -->
