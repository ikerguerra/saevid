---
id: ENT-005
tipo: ENT
titulo: "Solicitud de Personalización (Saevid Custom Studio)"
estado: borrador
actualizado: 2026-11-28
---

# 🧱 SolicitudCustom (`ENT-005`)

- **Tabla física:** `public.solicitudes_custom`
- **Modelo relacional general:** [[Modelo de datos]]

## Descripción y Reglas de Integridad
Representa un encargo o solicitud de presupuesto enviado desde *Saevid Custom Studio* (`/personalizacion`) para diseñar un sillín de carbono a medida.

- **Atributos clave:**
  - Relación con el [[Producto]] base elegido (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta` o `SCR`).
  - `acabado_preferido` (`brillo` o `mate`) y `nivel_personalizacion` (`color_serie`, `grafica_medida`, `replica_cuadro`).
  - `descripcion_diseno` (colores, marca/modelo de bicicleta, textos o banderas deseados).
  - `url_adjunto_boceto` opcional (archivo de imagen o PDF validado en tipo MIME y tamaño máximo).
  - `estado` (`pendiente`, `en_revision`, `presupuestada`, `aceptada`, `descartada`) y notas internas del administrador.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos funcionales vinculados:** [[RF-ADM-001]], [[RF-PER-001]]
- **Implementación y tests (`@spec`):** `src/lib/server/repo.ts`
<!-- /AUTO:TRAZABILIDAD -->
