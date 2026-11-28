---
id: ENT-003
tipo: ENT
titulo: "Cupón Promocional"
estado: borrador
actualizado: 2026-11-28
---

# 🧱 Cupon (`ENT-003`)

- **Tabla física:** `public.cupones`
- **Modelo relacional general:** [[Modelo de datos]]

## Descripción y Reglas de Integridad
Representa un código promocional aplicable en el carrito y validado en el servidor antes del pago.

- **Atributos clave:**
  - `codigo` único normalizado en mayúsculas.
  - `tipo_descuento` (`porcentaje` o `fijo_centimos`).
  - `valor_descuento` (`INTEGER > 0`, con restricción `<= 100` si es porcentaje).
  - `pedido_minimo_centimos` (`INTEGER >= 0`), fechas de vigencia (`valido_desde`, `valido_hasta`), límite de usos y bandera `activo`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos funcionales vinculados:** [[RF-ADM-001]], [[RF-CAR-002]], [[RF-CHK-001]]
- **Implementación y tests (`@spec`):** `src/lib/server/repo.ts`
<!-- /AUTO:TRAZABILIDAD -->
