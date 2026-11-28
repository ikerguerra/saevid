---
id: CA-CAT-001
tipo: CA
titulo: "Criterio — Propuesta de valor, catálogo oficial de 7 modelos con ofertas y localización ES/EN"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-CAT-001]]"
  - "[[RF-CAT-005]]"
---

# ✅ CA-CAT-001: Criterio — Propuesta de valor, catálogo oficial de 7 modelos con ofertas y localización ES/EN

- **Cobertura automatizada:** `tests/e2e/catalogo.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Escaparate flagship, catálogo de 7 modelos y navegación bilingüe ES/EN

  Scenario: Visualización Above the Fold de la propuesta de valor artesanal
    Given un visitante que accede a la portada en "/es/"
    When la página completa su renderizado inicial
    Then visualiza en el primer pantallazo el rango de peso "60–80 g", la fabricación artesanal en autoclave en Gijón y la garantía de "20 días de prueba"
    And visualiza los 7 modelos oficiales ("Alien", "Alien Corto", "S1.2", "S1.2 Ancho", "S2", "Delta", "SCR") con sus precios en euros e indicador de oferta en "Alien Corto" (170,80 €) y "Delta" (190,80 €)

  Scenario: Conmutación de idioma Español a Inglés preservando ruta y carrito
    Given un comprador que ha añadido un sillín al carrito estando en "/es/sillines/alien"
    When selecciona el selector de idioma hacia Inglés ("EN")
    Then el sistema redirige a la ruta equivalente "/en/saddles/alien" con todos los textos y especificaciones traducidos al inglés
    And el carrito conserva intacta la variante añadida y su precio
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-CAT-001]], [[RF-CAT-005]]
- **Implementación y tests (`@spec`):** `tests/catalogo-finder.spec.ts`
<!-- /AUTO:TRAZABILIDAD -->
