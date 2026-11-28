---
id: RNF-SEO-001
tipo: RNF
titulo: "Rastreabilidad e indexabilidad sin dependencia de JS"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEO-001: Rastreabilidad e indexabilidad sin dependencia de JS

## Enunciado
El sistema debe entregar el contenido textual principal y los enlaces de navegación directamente en el HTML inicial de cada página indexable, junto con directivas válidas de rastreo (`robots.txt`), mapa del sitio actualizado (`sitemap.xml`) y URL canónica autorreferenciada.

## Criterio de verificación
Inspección de HTML inicial sin ejecución de JS y respuestas HTTP 200 en `/robots.txt` y `/sitemap.xml`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Decisiones de arquitectura (ADR):** [[ADR-001]]
- **Preguntas abiertas / Evolución (PA):** [[PA-008]]
<!-- /AUTO:TRAZABILIDAD -->
