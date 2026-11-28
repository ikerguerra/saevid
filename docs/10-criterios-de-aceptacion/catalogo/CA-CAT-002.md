---
id: CA-CAT-002
tipo: CA
titulo: "Criterio — Filtrado, Tabla Comparativa Unificada, Saddle Finder y siluetas a escala"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-CAT-002]]"
  - "[[RF-CAT-003]]"
---

# ✅ CA-CAT-002: Criterio — Filtrado, Tabla Comparativa Unificada, Saddle Finder y siluetas a escala

- **Cobertura automatizada:** `tests/e2e/comparador-finder.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Comparación técnica, recomendación guiada Saddle Finder y superposición de siluetas

  Scenario: Filtrado por disciplina y canal antiprostático en catálogo
    Given un ciclista en la vista de catálogo y comparador "/es/sillines"
    When activa los filtros "MTB" y "Con canal antiprostático"
    Then el listado muestra los modelos compatibles ("Alien" y "Alien Corto") y oculta los exclusivos de carretera sin apertura ("Delta", "SCR")
    And la Tabla Comparativa Unificada muestra peso, ancho, largo, raíles "7 x 8,5 mm" y precio de los 7 modelos

  Scenario: Recomendación guiada en 3 pasos con Saevid Saddle Finder
    Given un ciclista que abre el asistente "Saevid Saddle Finder"
    When selecciona en el paso 1 "Carretera / Contrarreloj", en el paso 2 "Sin canal abierto (carcasa continua)" y en el paso 3 "Ancho 140 mm y nariz corta 240 mm"
    Then el sistema recomienda el modelo "Saevid Delta (60 g · 240 x 140 mm)" explicando el motivo biomecánico y ofreciendo acceso directo a su ficha

  Scenario: Superposición visual de siluetas a escala
    Given un ciclista en el comparador de siluetas
    When selecciona comparar "Saevid Alien (270 x 143 mm)" frente a "Saevid SCR (240 x 127 mm)"
    Then el sistema superpone ambos contornos a escala real mostrando la diferencia de 30 mm de longitud y 16 mm de anchura
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-CAT-002]], [[RF-CAT-003]]
- **Implementación y tests (`@spec`):** `tests/catalogo-finder.spec.ts`
<!-- /AUTO:TRAZABILIDAD -->
