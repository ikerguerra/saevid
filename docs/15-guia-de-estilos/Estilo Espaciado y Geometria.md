---
id: EST-003
tipo: ESTILO
titulo: "Estilo Espaciado y Geometría — Retícula, Radios Técnicos y Divisores 1px"
estado: vigente
actualizado: 2026-11-28
requisitos:
  - "[[RNF-UX-001]]"
  - "[[RNF-UX-002]]"
  - "[[RNF-UX-003]]"
---

# 📐 EST-003: Estilo Espaciado y Geometría — Retícula, Radios Técnicos y Divisores 1px

Referencia principal: [[Guia de estilos]].

## 1. Contenedor y Retícula Responsive
- **Ancho máximo (`--container-max`):** `1240px` en Home y catálogo; `1200px` en ficha Luxury PDP; `880px` en bloques de lectura centrada (FAQs y Reseñas).
- **Padding lateral:** `--space-6` (`24px`) en escritorio y `--space-4` (`16px`) en móvil (`375px`).
- **Comportamiento Mobile-First (`375px`):**
  - Las categorías de producto utilizan desplazamiento horizontal (`overflow-x: auto; scroll-snap-type: x mandatory`) para no consumir toda la altura de la pantalla móvil antes de mostrar los sillines.
  - El grid de tarjetas de producto pasa de `4 columnas` (`> 980px`) a `2 columnas` compactas en tablet y móvil.

## 2. Radios y Bordes Técnicos
- **Radios contenidos (cero burbujas):**
  - `--radius-sm: 4px` (botones, tarjetas de producto, cajas de iconos técnicos, inputs).
  - `--radius-md: 6px` (banner de asesoramiento).
  - `--radius-lg: 8px` (contenedores mayores).
- **Ausencia de sombras difusas:** La separación entre planos se logra mediante cambios sutiles de luminancia acromática (`#080808` → `#0E0E0E` → `#121212`) y líneas arquitectónicas secas de `1px solid var(--border-subtle)` (`#181818`).
- **Única sombra permitida:** `filter: drop-shadow(0 24px 36px rgba(0, 0, 0, 0.9))` aplicada exclusivamente sobre el recorte PNG transparente del sillín en el Hero para darle volumen físico sobre las letras del título.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RNF-UX-001]], [[RNF-UX-002]], [[RNF-UX-003]]
- **Implementación y tests (`@spec`):** `src/styles/tokens.css`
<!-- /AUTO:TRAZABILIDAD -->
