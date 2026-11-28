---
id: RF-ADM-001
tipo: RF
titulo: "Panel de administración para gestión de pedidos, solicitudes Custom, catálogo y cupones"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-005]]"
casos_de_uso:
  - "[[CU-005]]"
entidades:
  - "[[Producto]]"
  - "[[VarianteProducto]]"
  - "[[Cupon]]"
  - "[[Pedido]]"
  - "[[SolicitudCustom]]"
interfaces: []
---

# RF-ADM-001: Panel de administración para gestión de pedidos, solicitudes Custom, catálogo y cupones

## Enunciado
El sistema debe proporcionar un panel de administración restringido a usuarios con rol de administrador que permita listar y actualizar el estado de los pedidos —exigiendo confirmación explícita ante transiciones terminales de cancelación o descarte y mostrando estados vacíos guiados cuando no existan registros—, consultar las solicitudes de *Saevid Custom Studio* con sus archivos adjuntos, editar precios, ofertas o disponibilidad de los productos del catálogo y activar o desactivar cupones promocionales.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-005]]
- **Casos de uso:** [[CU-005]]
- **Entidades:** [[Cupon]], [[Pedido]], [[Producto]], [[SolicitudCustom]], [[VarianteProducto]]
- **Criterios de aceptación (CA):** [[CA-ADM-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-002]]
- **Implementación y tests (`@spec`):** `src/lib/server/auth.ts`, `src/pages/admin/index.astro`, `src/pages/admin/login.astro`, `src/pages/api/admin/action.ts`, `src/pages/api/admin/login.ts`
<!-- /AUTO:TRAZABILIDAD -->
