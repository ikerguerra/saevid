---
id: EST-004
tipo: ESTILO
titulo: "Estilo Componentes y Filtro Anti-AI-Slop"
estado: vigente
actualizado: 2026-11-28
requisitos:
  - "[[RNF-ACC-002]]"
  - "[[RNF-UX-003]]"
  - "[[RNF-UX-004]]"
---

# 🧩 EST-004: Estilo Componentes y Filtro Anti-AI-Slop

Referencia principal: [[Guia de estilos]].

## 1. Anatomía Obligatoria de los Componentes Clave

1. **Hero Principal (Home):**
   - Titular monumental en una sola línea (`Nuevo ALIEN 76G`) con degradado vertical blanco-gris (`#FFFFFF` a `#6B6B6B`) en `z-index: 1`.
   - Imagen del sillín en **PNG recortado con fondo 100 % transparente (`alpha = 0`)** en `z-index: 2`, pisando levemente la base del titular sin ningún recuadro negro traslúcido ni botones superpuestos encima de la pieza.
   - Línea inferior discreta en mayúsculas grises (`11px`, `letter-spacing: 0.14em`).
2. **Tarjeta de Producto (`p-card`):**
   - Fondo `#0D0D0D`, borde `1px solid #181818`, radio `4px`.
   - **Sin etiquetas/pills en las esquinas superiores.**
   - Orden vertical estricto: 1) Imagen recortada del sillín, 2) 3 micropuntos indicadores (`6px`, el primero en `--accent-primary`), 3) Nombre del modelo en mayúsculas (`11px bold`), 4) Precio en blanco (`<del>` gris si hay oferta), 5) Fila inferior con botón `Ver sillín` (`border: 1px solid #4A4A4A`) + botón cuadrado `40×40px` en `--accent-primary` con icono de carrito.
3. **Bloque Luxury PDP (Métricas + 6 Iconos en Anillo + 3 Tarjetas Macro):**
   - 3 métricas gigantes en blanco puro (`76g`, `143mm`, `270mm`) separadas solo por líneas verticales `1px solid #181818`.
   - 6 cajas cuadradas `#0E0E0E` donde cada icono técnico lineal va encerrado dentro de un **anillo circular de `46×46px` con borde `1px solid #4A4A4A`**.
   - 3 tarjetas fotográficas macro debajo (`#0C0C0C`) y bloques zig-zag con fotografía real de fibra de carbono fundida en negro.
4. **Tabla Comparativa:**
   - Sin caja exterior ni cabeceras coloreadas. Miniatura fotográfica de cada sillín en el `<thead>`, líneas horizontales `1px solid #181818` y columna del modelo activo destacada únicamente con fondo `#0D0D0D`.

## 2. Reglas Hacer / No Hacer (Filtro Anti-AI-Slop)

| Hacer (Diseño Industrial Humano) | Prohibido (Clichés de IA eliminados) |
| :--- | :--- |
| Usar PNGs con canal alfa 100 % transparente o fotos sobre negro puro `#080808`. | Usar recuadros oscuros traslúcidos sobre texto o SVGs infantiles para representar un sillín. |
| Reservar `#E59819` exclusivamente a botones de acción/compra, estrellas y punto activo. | Poner píldoras (`border-radius: 9999px`) con fondo ámbar traslúcido y borde brillante encima de títulos o cards. |
| Mantener números de métricas en blanco puro `#F5F5F5`. | Colorear la unidad (`g`, `mm`) en amarillo dentro del número gigante. |
| Redactar copy técnico limpio y directo. | Abusar de listas con `✓`, cadenas de puntos medios `·` o flechas `→` en los botones. |

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RNF-ACC-002]], [[RNF-UX-003]], [[RNF-UX-004]]
- **Implementación y tests (`@spec`):** `src/components/CartDrawer.astro`, `src/components/CatalogExplorer.astro`, `src/components/Footer.astro`, `src/components/Header.astro`, `src/components/HomeStorefront.astro`, `src/components/ProductLuxuryView.astro`, `src/styles/global.css`
<!-- /AUTO:TRAZABILIDAD -->
