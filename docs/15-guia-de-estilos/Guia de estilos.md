---
id: EST-000
tipo: DOC
titulo: "Guía de estilos — Saevid"
estado: vigente
actualizado: 2026-11-28
---

# Guía de estilos — Saevid

Sistema visual y reglas de dirección de arte congeladas tras `/design-direction` que deben heredar **todos los componentes y vistas** del proyecto.

## Estado de dirección visual
- **Estado:** **Aprobado y Congelado** (`2026-11-28`).
- **Dirección de Arte:** *Achromatic Carbon Autoclave & Anodized Bronze/Gold* (`#080808` / `#0E0E0E` / `#E59819`).
- **Referencias visuales:** Fotogramas extraídos del vídeo de referencia en `docs/90-anexos/adjuntos/plantillas/frames/` (`before-01..03.png` y `after-01..12.png`).
- **Maquetas HTML aprobadas:**
  - `docs/90-anexos/maquetas/00-styleguide-tokens.html`
  - `docs/90-anexos/maquetas/01-home-estructura.html`
  - `docs/90-anexos/maquetas/02-pdp-luxury-sillin.html`
- **Contrato de tokens en código:** `src/styles/tokens.css`

## Módulos de estilo
- [[Estilo Color]] (`EST-001`) — Paleta acromática de carbono puro, acento oro/bronce anodizado y ratios WCAG 2.1 AA/AAA.
- [[Estilo Tipografia]] (`EST-002`) — Escala tipográfica (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) y tratamiento de titulares en eje Z.
- [[Estilo Espaciado y Geometria]] (`EST-003`) — Retícula `1240px`, escala de espaciado `4px/8px`, radios técnicos sobrios (`4px–8px`) y divisores `1px`.
- [[Estilo Componentes]] (`EST-004`) — Reglas estrictas de **Hacer / No hacer (Filtro Anti-AI-Slop)** para Hero, tarjetas de producto, métricas, anillos de iconos y tabla comparativa.
- [[Estilo Movimiento]] (`EST-005`) — Transiciones secas de precisión industrial (`140ms ease-out`) y respeto a `prefers-reduced-motion`.

## Regla de herencia obligatoria
Ningún componente nuevo puede introducir colores hexadecimales arbitrarios, grises con tinte azulado (`#161920`), píldoras brillantes (`border-radius: 9999px`) sobre titulares o tarjetas, ni patrones descartados en la lista Anti-AI-Slop de [[Estilo Componentes]].
