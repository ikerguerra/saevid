---
id: RF-LEG-001
tipo: RF
titulo: "Páginas legales de Saevid, gestor bloqueante de cookies RGPD y protección noindex del dominio demo"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-001]]"
  - "[[NEC-004]]"
casos_de_uso:
  - "[[CU-001]]"
  - "[[CU-004]]"
entidades: []
interfaces:
  - "[[IE-003]]"
---

# RF-LEG-001: Páginas legales de Saevid, gestor bloqueante de cookies RGPD y protección noindex del dominio demo

## Enunciado
El sistema debe publicar las páginas de Aviso Legal, Política de Privacidad, Política de Cookies, Condiciones Generales de Venta y Garantía/Prueba de 20 días con los datos identificativos de Saevid en Gijón, presentar un banner de consentimiento de cookies con bloqueo previo de analítica no esencial y emitir directivas `noindex` mientras opere en el dominio demostrativo (`saevid.ikerguerra.es`) para impedir la duplicidad de indexación frente a `saevid.com`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-001]], [[NEC-004]]
- **Casos de uso:** [[CU-001]], [[CU-004]]
- **Interfaces externas:** [[IE-003]]
- **Criterios de aceptación (CA):** [[CA-LEG-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-001]]
- **Preguntas abiertas / Evolución (PA):** [[PA-010]]
- **Implementación y tests (`@spec`):** `src/components/CookieBanner.astro`, `src/components/Footer.astro`, `src/components/SeoHead.astro`, `src/pages/aviso-legal.astro`, `src/pages/en/warranty.astro`, `src/pages/es/garantia.astro`, `src/pages/politica-de-cookies.astro`, `src/pages/politica-de-privacidad.astro`
<!-- /AUTO:TRAZABILIDAD -->
