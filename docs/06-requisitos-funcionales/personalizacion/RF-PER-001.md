---
id: RF-PER-001
tipo: RF
titulo: "Solicitud guiada de diseño a medida en Saevid Custom Studio con adjunto de referencia"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-003]]"
casos_de_uso:
  - "[[CU-003]]"
entidades:
  - "[[Producto]]"
  - "[[SolicitudCustom]]"
interfaces:
  - "[[IE-002]]"
---

# RF-PER-001: Solicitud guiada de diseño a medida en Saevid Custom Studio con adjunto de referencia

## Enunciado
El sistema debe disponer de una página dedicada de personalización (`/personalizacion`) que muestre los niveles de acabado artesanal, una galería de diseños reales y un formulario guiado —preseleccionando automáticamente el modelo base y acabado cuando el usuario accede desde una ficha de producto e incluyendo opciones rápidas de inspiración— para describir los colores o diseño requerido y adjuntar opcionalmente un archivo de referencia validado, registrando la solicitud y enviando confirmación por correo electrónico al cliente y al taller.

> [!warning] Hipótesis
> Los suplementos orientativos de tarifa y plazos estimados en días laborables mostrados en la guía de personalización quedan sujetos a confirmación definitiva en `[[PA-005]]`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-003]]
- **Casos de uso:** [[CU-003]]
- **Entidades:** [[Producto]], [[SolicitudCustom]]
- **Interfaces externas:** [[IE-002]]
- **Criterios de aceptación (CA):** [[CA-PER-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-002]]
- **Preguntas abiertas / Evolución (PA):** [[PA-005]], [[PA-007]]
- **Implementación y tests (`@spec`):** `src/components/CustomStudioView.astro`, `src/lib/server/validation.ts`, `src/pages/api/custom-studio.ts`, `src/pages/en/custom-studio.astro`, `src/pages/es/personalizacion.astro`
<!-- /AUTO:TRAZABILIDAD -->
