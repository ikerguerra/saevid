---
id: CA-LEG-001
tipo: CA
titulo: "Criterio — Textos legales de Saevid, bloqueo previo de cookies RGPD y directiva noindex en demo"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-LEG-001]]"
---

# ✅ CA-LEG-001: Criterio — Textos legales de Saevid, bloqueo previo de cookies RGPD y directiva noindex en demo

- **Cobertura automatizada:** `tests/e2e/legal-rgpd.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Cumplimiento legal RGPD/LSSI y aislamiento SEO del entorno demostrativo

  Scenario: Bloqueo de analítica no esencial antes del consentimiento y simetría Aceptar/Rechazar
    Given un visitante que entra por primera vez al sitio sin preferencias guardadas
    When se carga la página inicial
    Then no se ejecuta ningún script ni cookie de analítica de terceros
    And el banner de cookies ofrece botones de "Aceptar" y "Rechazar" con el mismo peso visual

  Scenario: Presencia de directiva noindex en el dominio demostrativo y datos legales de Gijón
    Given cualquier página servida bajo el dominio demostrativo "saevid.ikerguerra.es"
    When se inspeccionan las cabeceras/metaetiquetas y las páginas legales
    Then incluye la directiva "noindex" para no competir con "saevid.com"
    And las páginas legales muestran la dirección física "Camino de la Escuela, 8, Nave 19B, 33390 Gijón, Asturias" y las condiciones de la garantía de 2 años y prueba de 20 días
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-LEG-001]]
<!-- /AUTO:TRAZABILIDAD -->
