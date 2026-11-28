---
id: STK-WEB-001
tipo: STACK
titulo: "Stack Web — Astro 5, Tailwind v4, Tokens CSS e i18n ES/EN"
estado: vigente
actualizado: 2026-11-28
---

# 🌐 Stack Web — Astro 5, Tailwind v4, Tokens CSS e i18n ES/EN

- **Framework:** Astro 5 (`src/pages/`, `src/layouts/BaseLayout.astro`, `src/components/`).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`) + contrato único de tokens congelado en `src/styles/tokens.css` (volcado literal desde `docs/90-anexos/maquetas/00-styleguide-tokens.html`).
- **Fuentes autohospedadas (`font-src 'self'`):** `@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`.
- **Internacionalización (`ES` / `EN`):** Diccionarios tipados en `src/i18n/` y rutas paralelas `/es/...` y `/en/...` con `hreflang` y conmutador que preserva la ruta equivalente.
- **Control `noindex` de entorno demo:** `PUBLIC_DEMO_NOINDEX` aplicado en `SeoHead.astro` para evitar indexación de `saevid.ikerguerra.es`.
- **Calidad y QA:** Biome (`npm run lint`), `astro check` (`npm run check`), Playwright + `@axe-core/playwright` (`npm run test:e2e`).

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
