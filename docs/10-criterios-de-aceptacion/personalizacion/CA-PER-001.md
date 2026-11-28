---
id: CA-PER-001
tipo: CA
titulo: "Criterio — Solicitud guiada de diseño personalizado en Saevid Custom Studio"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-PER-001]]"
---

# ✅ CA-PER-001: Criterio — Solicitud guiada de diseño personalizado en Saevid Custom Studio

- **Cobertura automatizada:** `tests/e2e/custom-studio.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Solicitud de diseño personalizado en Saevid Custom Studio

  Scenario: Preselección contextual y envío válido de solicitud Custom con boceto adjunto
    Given un ciclista que pulsa "Personalizar" desde la ficha "/es/sillines/alien" llegando a "/es/personalizacion?modelo=alien&acabado=mate"
    When verifica que "Alien" y "Mate" vienen preseleccionados, selecciona un chip guía o describe los colores de su cuadro, adjunta una imagen PNG válida de 2 MB e introduce su nombre y correo
    And envía el formulario
    Then el servidor valida la entrada, registra la solicitud en estado "pendiente", envía correo de confirmación y muestra el código de seguimiento de la solicitud

  Scenario: Rechazo de archivo adjunto con formato o tamaño no permitido
    Given un usuario en el formulario de "/es/personalizacion"
    When intenta adjuntar un archivo ejecutable o superior al tamaño máximo permitido
    Then el sistema bloquea el envío y muestra un mensaje accesible indicando los formatos de imagen/PDF y peso máximo aceptados
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-PER-001]]
- **Implementación y tests (`@spec`):** `src/components/CustomStudioView.astro`, `tests/hito2-carrito-custom.spec.ts`
<!-- /AUTO:TRAZABILIDAD -->
