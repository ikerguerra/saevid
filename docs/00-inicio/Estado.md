---
id: DOC-EST-001
tipo: DOC
titulo: "Estado del SRS — Saevid"
estado: borrador
actualizado: 2026-11-28
---

# Estado del SRS — Saevid

**Arquetipo:** `ecommerce`

<!-- AUTO:CIFRAS -->
- **Versión vigente del SRS:** `v0.2.0` (2026-11-28)
- **Total de notas activas en bóveda (excl. anexos y plantillas):** **99**

| Tipo | Cantidad |
| :--- | :---: |
| `OBJ` | 4 |
| `NEC` | 5 |
| `ACT` | 2 |
| `CU` | 5 |
| `RF` | 12 |
| `RNF` | 22 |
| `IE` | 3 |
| `ENT` | 5 |
| `CA` | 8 |
| `ADR` | 3 |
| `PA` | 10 |
| `STACK` | 4 |
| `ESTILO` | 5 |
| `DOC` | 9 |
| `INDICE` | 2 |

| Estado | Cantidad |
| :--- | :---: |
| `abierta` | 7 |
| `aceptado` | 3 |
| `borrador` | 71 |
| `resuelta` | 3 |
| `vigente` | 15 |
<!-- /AUTO:CIFRAS -->

## Lo ya decidido
- Ejecutada y aprobada la auditoría estratégica de contenidos, CRO e inteligencia competitiva (`/content-strategy-audit`) en `docs/90-anexos/planes/auditoria-estrategia-contenido-2026-11-28.md`.
- Completado `/kickoff-discovery` (3 rondas) y levantado el **SRS `v0.1.0` validado** para la propuesta comercial integral de **Saevid** (a desplegar en `https://saevid.ikerguerra.es` con directiva `noindex` para no interferir con `saevid.com`):
  - **Catálogo y precios (`[[PA-001]]` resuelta):** 7 modelos oficiales (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`) con precios oficiales al céntimo (`159,00 €` a `195,00 €`), etiqueta de oferta y variantes de acabado (`Brillo`/`Mate`) y color.
  - **Diferenciadores funcionales:** Tabla Comparativa Unificada, recomendador en 3 pasos (*Saevid Saddle Finder*), comparador de siluetas a escala, verificador de raíles `7 x 8,5 mm` y página dedicada *Saevid Custom Studio* (`/personalizacion`) con subida validada de boceto/foto.
  - **Transaccional y alcance (`[[PA-008]]` y `[[PA-009]]` resueltas):** E-commerce bilingüe (`ES`/`EN`), carrito con cupones promocionales, checkout como invitado con cálculo de envío en servidor, pasarela en modo Sandbox/Test, notificaciones por correo y panel de administración (`/admin`).
- Ejecutado y congelado `/design-direction`:
  - Extraídos los 15 fotogramas Antes/Después del vídeo de referencia en `docs/90-anexos/adjuntos/plantillas/frames/`.
  - Aprobadas las 3 maquetas HTML estáticas con filtro Anti-AI-Slop y recorte PNG transparente del sillín en `docs/90-anexos/maquetas/` (`00-styleguide-tokens.html`, `01-home-estructura.html`, `02-pdp-luxury-sillin.html`).
  - Congelada la Guía de Estilos en `docs/15-guia-de-estilos/` (`[[Guia de estilos]]` + `[[Estilo Color]]`, `[[Estilo Tipografia]]`, `[[Estilo Espaciado y Geometria]]`, `[[Estilo Componentes]]` y `[[Estilo Movimiento]]`).
- Completada la auditoría `/ux-flow-audit` (Modo A) en `docs/90-anexos/planes/auditoria-flujos-ux-2026-11-28.md` y aplicados sus hallazgos (`FLW-01` a `FLW-08`) al SRS y maquetas:
  - Hero clicable con PNG transparente sin recuadro ni botón superpuesto, Buy Box en apertura superior de PDP con selectores agrupados y compatibilidad inline `7×8,5 mm`, *Mini-Carrito Drawer* inmediato, deducción automática de zona de envío desde País + CP, preselección en *Custom Studio* y confirmaciones/estados vacíos en `/admin`.
- Aprobadas las decisiones de arquitectura y stack (`[[ADR-001]]` Astro 5 + Tailwind v4 + `@fontsource` + i18n `ES/EN`, `[[ADR-002]]` PostgreSQL/Supabase + Zod, `[[ADR-003]]` Checkout Sandbox idempotente) en `docs/12-decisiones/` y `docs/14-stack/`.

## Siguiente paso
- Inicializar la base técnica del proyecto en `src/` (transferencia literal de `tokens.css`, fuentes autohospedadas, `BaseLayout.astro`, `SeoHead.astro` con soporte `noindex`, catálogo de 7 modelos e i18n `ES/EN`) e implementar iterativamente los módulos del SRS verificando cada hito con `npm run qa` y `/browser-qa-devtools`.
