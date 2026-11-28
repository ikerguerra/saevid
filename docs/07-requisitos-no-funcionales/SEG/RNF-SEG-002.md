---
id: RNF-SEG-002
tipo: RNF
titulo: "Validación en servidor y prevención de inyección"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEG-002: Validación en servidor y prevención de inyección

## Enunciado
El sistema debe validar, tipar y sanitizar en el lado del servidor toda entrada procedente del cliente antes de procesarla o persistirla, protegiendo contra inyección de código, XSS y falsificación de peticiones entre sitios (CSRF).

## Criterio de verificación
Rechazo controlado (HTTP 400/422) ante entradas maliciosas y auditoría `/security-audit` limpia.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
