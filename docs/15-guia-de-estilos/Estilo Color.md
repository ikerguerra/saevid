---
id: EST-001
tipo: ESTILO
titulo: "Estilo Color — Paleta Acromática Carbono y Bronce/Oro Anodizado"
estado: vigente
actualizado: 2026-11-28
requisitos:
  - "[[RNF-ACC-001]]"
  - "[[RNF-UX-003]]"
---

# 🎨 EST-001: Estilo Color — Paleta Acromática Carbono y Bronce/Oro Anodizado

Referencia principal: [[Guia de estilos]].

## 1. Tokens Semánticos de Color (`:root`)

| Token CSS | Valor Hex / RGBA | Uso Semántico | Ratio Contraste WCAG 2.1 |
| :--- | :--- | :--- | :--- |
| `--surface-bg` | `#080808` | Lienzo principal negro carbón acromático puro (cero tinte azul). | Base (`1:1`) |
| `--surface-elevated` | `#0E0E0E` | Cajas técnicas, banda de confianza y miniaturas de categoría. | Sutil sobre `#080808` |
| `--surface-card` | `#121212` | Tarjetas de producto en reposo y cabeceras activas. | Sutil sobre `#080808` |
| `--surface-card-hover` | `#171717` | Estado hover de tarjetas interactivas. | — |
| `--surface-input` | `#0C0C0C` | Campos de formulario y selectores. | — |
| `--text-primary` | `#F5F5F5` | Titulares, métricas gigantes (`76g`, `143mm`) y precios. | **18.6:1 (AAA)** vs `#080808` |
| `--text-secondary` | `#9E9E9E` | Cuerpo descriptivo, subtítulos y filas de tabla comparativa. | **7.6:1 (AAA)** vs `#080808` |
| `--text-muted` | `#7E7E7E` | Notas al pie, precios tachados (`<del>`) y microcopy de origen. | **4.9:1 (AA)** vs `#080808` |
| `--text-on-accent` | `#080808` | Texto e iconos sobre botones de acento `--accent-primary`. | **9.4:1 (AAA)** vs `#E59819` |
| `--accent-primary` | `#E59819` | **Exclusivo CTAs de compra**, punto activo de carrusel y estrellas. | **9.4:1 (AAA)** vs `#080808` |
| `--accent-primary-hover` | `#F2A829` | Hover de botones de acción primaria. | **11.1:1 (AAA)** vs `#080808` |
| `--border-subtle` | `#181818` | Líneas divisorias de tabla comparativa y bordes de tarjeta. | — |
| `--border-default` | `#222222` | Bordes de inputs, acordeón FAQ y contenedores. | — |
| `--border-strong` | `#4A4A4A` | Borde de botón secundario (`Ver sillín`) y anillos circulares de iconos (`1px`). | **> 3.0:1 (AA UI)** |

## 2. Regla Inquebrantable del Color de Acento
Siguiendo el procedimiento del vídeo de referencia: **el color `--accent-primary` (`#E59819`) se utiliza única y exclusivamente para llamadas a la acción reales (CTAs de compra), el indicador activo de carrusel y las estrellas de valoración**. Queda prohibido usarlo como fondo de barras informativas, bordes de tarjetas o textos decorativos.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RNF-ACC-001]], [[RNF-UX-003]]
- **Implementación y tests (`@spec`):** `src/styles/tokens.css`
<!-- /AUTO:TRAZABILIDAD -->
