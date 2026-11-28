---
id: CA-CAT-003
tipo: CA
titulo: "Criterio — Ficha técnica de producto, selector Brillo/Mate y compatibilidad de raíles 7x8,5 mm"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-CAT-004]]"
---

# ✅ CA-CAT-003: Criterio — Ficha técnica de producto, selector Brillo/Mate y compatibilidad de raíles 7x8,5 mm

- **Cobertura automatizada:** `tests/e2e/pdp-sillin.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Configuración de ficha de sillín y verificación técnica de compatibilidad

  Scenario: Selección de acabado Brillo/Mate y consulta de compatibilidad mecánica
    Given un ciclista en la ficha "/es/sillines/s1-2"
    When alterna el selector de acabado entre "Brillo" y "Mate" y selecciona un color de serie
    Then la vista previa refleja la configuración elegida y actualiza el identificador de variante lista para añadir al carrito
    And la ficha muestra el bloque de compatibilidad de raíles de carbono "7 x 8,5 mm", el límite de peso del ciclista, el par máximo de apriete en "Nm" y el enlace directo a su variante hermana "S1.2 Ancho (143 mm)"
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-CAT-004]]
- **Implementación y tests (`@spec`):** `tests/catalogo-finder.spec.ts`
<!-- /AUTO:TRAZABILIDAD -->
