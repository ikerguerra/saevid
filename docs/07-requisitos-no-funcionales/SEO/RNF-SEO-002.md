---
id: RNF-SEO-002
tipo: RNF
titulo: "Metadatos únicos y jerarquía de encabezados"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEO-002: Metadatos únicos y jerarquía de encabezados

## Enunciado
El sistema debe renderizar en cada vista indexable un `<title>` y una meta descripción únicos, metadatos de compartición social (Open Graph) y una jerarquía de encabezados con exactamente un `<h1>` y sin saltos de nivel.

## Criterio de verificación
Auditoría de DOM en todas las rutas públicas: 0 títulos duplicados y 1 único `<h1>` por vista.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
