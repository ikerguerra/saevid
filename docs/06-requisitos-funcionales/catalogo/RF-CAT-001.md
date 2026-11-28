---
id: RF-CAT-001
tipo: RF
titulo: "Presentación de propuesta de valor y catálogo oficial de los 7 modelos con precios y ofertas"
estado: borrador
actualizado: 2026-11-28
necesidades:
  - "[[NEC-001]]"
casos_de_uso:
  - "[[CU-001]]"
entidades:
  - "[[Producto]]"
  - "[[VarianteProducto]]"
interfaces: []
---

# RF-CAT-001: Presentación de propuesta de valor y catálogo oficial de los 7 modelos con precios y ofertas

## Enunciado
El sistema debe mostrar en la portada la propuesta de valor diferencial de Saevid (peso real de 60 a 80 gramos, fabricación artesanal en autoclave en Gijón, prueba de satisfacción de 20 días y garantía de 2 años) con acceso directo clicable en el Hero hacia el modelo protagonista y al recomendador, junto con el catálogo de los 7 modelos oficiales de sillines (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta` y `SCR`), presentando sus precios exactos en euros con impuestos incluidos y destacando visualmente el precio de oferta cuando el modelo tenga un descuento activo.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Necesidades:** [[NEC-001]]
- **Casos de uso:** [[CU-001]]
- **Entidades:** [[Producto]], [[VarianteProducto]]
- **Criterios de aceptación (CA):** [[CA-CAT-001]]
- **Decisiones de arquitectura (ADR):** [[ADR-001]], [[ADR-002]]
- **Preguntas abiertas / Evolución (PA):** [[PA-001]], [[PA-007]]
- **Implementación y tests (`@spec`):** `src/components/HomeStorefront.astro`, `src/data/catalog.ts`, `src/pages/en/handcrafted-spain.astro`, `src/pages/en/index.astro`, `src/pages/es/fabricacion-asturias.astro`, `src/pages/es/index.astro`, `src/pages/index.astro`
<!-- /AUTO:TRAZABILIDAD -->
