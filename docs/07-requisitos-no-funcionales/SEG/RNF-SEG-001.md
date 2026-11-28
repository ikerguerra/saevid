---
id: RNF-SEG-001
tipo: RNF
titulo: "Cabeceras de seguridad HTTP"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEG-001: Cabeceras de seguridad HTTP

## Enunciado
El sistema debe servir todas las respuestas bajo HTTPS con cabeceras de seguridad restrictivas que mitiguen ejecución de scripts no autorizados, secuestro de clics, rastreo indebido y detección errónea de tipos MIME (`CSP`, `HSTS`, `X-Frame-Options`/`frame-ancestors`, `X-Content-Type-Options`, `Referrer-Policy`).

## Criterio de verificación
Inspección de cabeceras HTTP en staging y producción.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
