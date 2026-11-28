# AGENTS.md — Saevid

- **Arquetipo:** `ecommerce`
- **Documentación SRS (fuente de verdad):** `docs/`

Antes de escribir código o modificar requisitos, lee y sigue íntegramente:
- `docs/AGENTS.md`
- `docs/00-inicio/Estado.md`

## Flujo obligatorio
1. **Inicio y Dirección Visual:**
   - Deposita briefing/notas en `docs/90-anexos/usuario/` y ejecuta `/kickoff-discovery`.
   - *(Opcional / Recomendado)* Ejecuta `/content-strategy-audit` para auditar la estrategia de contenidos, analizar competidores y definir el mapa de URLs, propuesta de valor y copy base en `docs/90-anexos/planes/`.
   - Deposita referencias visuales/frames en `docs/90-anexos/adjuntos/plantillas/` y ejecuta `/design-direction` para congelar `docs/15-guia-de-estilos/` y las maquetas HTML estáticas en `docs/90-anexos/maquetas/` (puedes hacerlo antes o después del kickoff, pero siempre antes de maquetar componentes finales).
   - *(Opcional / Recomendado)* Usa el agente `ux-flow-architect` (skill `/ux-flow-audit`) sobre el SRS y las maquetas antes de programar para validar sencillez, carga cognitiva y Coste de Interacción.
2. **Desarrollo:** respeta `/ux-a11y-responsive`, `/seo-geo-aeo` y `/legal-es-ue` heredando siempre los tokens y la guía congelada.
3. **Cierre de módulo/hito:** ejecuta `/browser-qa-devtools` (con `chrome-devtools-mcp`) y `/security-audit`. Usa el agente `responsive-ux-reviewer` (skill `/responsive-ux-review`) para auditorías profundas de UX móvil y parcheo asistido con modelo rápido, y el agente `ux-flow-architect` (skill `/ux-flow-audit`) para auditar los flujos reales en navegador.
