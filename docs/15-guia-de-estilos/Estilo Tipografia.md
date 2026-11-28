---
id: EST-002
tipo: ESTILO
titulo: "Estilo Tipografía — Jerarquía Industrial y Métricas Monumentales"
estado: vigente
actualizado: 2026-11-28
requisitos:
  - "[[RNF-ACC-001]]"
  - "[[RNF-UX-003]]"
---

# 🔤 EST-002: Estilo Tipografía — Jerarquía Industrial y Métricas Monumentales

Referencia principal: [[Guia de estilos]].

## 1. Familias Tipográficas

- **`--font-display` (`'Space Grotesk'`, 500/600/700):** Titulares de portada, nombres de modelo en Hero (`Nuevo ALIEN 76G`, `Saevid Alien Carbon`) y las 3 métricas gigantes de ingeniería (`76g`, `143mm`, `270mm`). Tracking cerrado (`letter-spacing: -0.03em`).
- **`--font-sans` (`'Plus Jakarta Sans'`, 400/500/600/700):** Navegación, cuerpo editorial, títulos de tarjeta en mayúsculas limpias (`11px`, `font-weight: 700`), precios, tablas y preguntas frecuentes.
- **`--font-mono` (`'JetBrains Mono'`, 400/500/600):** Códigos SKU, referencias de pedido y selectores técnicos.

## 2. Escala Tipográfica (`:root`)

| Token CSS | Valor | Aplicación |
| :--- | :--- | :--- |
| `--text-hero` | `clamp(3rem, 8.4vw, 6.8rem)` | Titular monumental del Hero (`line-height: 0.96`) con degradado metálico vertical (`#FFFFFF` → `#6B6B6B`) situado en `z-index: 1` detrás del recorte transparente del sillín. |
| `--text-4xl` | `clamp(2.4rem, 5vw, 4.1rem)` | Titular asimétrico de dos líneas en la Ficha Luxury PDP (línea 1 en `#F5F5F5`, línea 2 en `#828282`). |
| `--text-metric` | `clamp(2.5rem, 5vw, 4rem)` | Bloque de 3 métricas clave (`76g`, `143mm`, `270mm`) en blanco puro `#F5F5F5` sin colorear las unidades. |
| `--text-3xl` | `2.125rem` (`34px`) | Titular del banner de asesoramiento (`¿Necesitas asesoramiento?`). |
| `--text-2xl` | `1.5rem` (`24px`) | Encabezados de sección (`Elige un sillín...`, `Tabla comparativa`, `Preguntas frecuentes`). |
| `--text-base` | `1rem` (`16px`) | Precios en tarjetas de producto y cuerpo general. |
| `--text-sm` | `0.875rem` (`14px`) | Preguntas del acordeón FAQ y subtítulos de sección. |
| `--text-xs` | `0.75rem` (`12px`) | Texto de botones, párrafos de detalle técnico y celdas de tabla comparativa. |

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RNF-ACC-001]], [[RNF-UX-003]]
- **Implementación y tests (`@spec`):** `src/styles/tokens.css`
<!-- /AUTO:TRAZABILIDAD -->
