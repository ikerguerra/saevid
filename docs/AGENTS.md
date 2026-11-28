# AGENTS.md — Documentación SRS de Saevid

Este repositorio (`docs/`) es una **bóveda de Obsidian** con el **SRS** (especificación de requisitos, ISO/IEC/IEEE 29148) de **Saevid** (`arquetipo: ecommerce`).

E-commerce oficial de Saevid

Todo está en **español** y en Markdown plano.

## Estado
Este fichero no guarda el estado del SRS para evitar desfase. El estado único vive en `00-inicio/Estado.md`:
- **Versión y cifras**: las genera `boveda.py indices` a partir de `00-inicio/Historial de cambios.md` y de las notas.
- **Siguiente paso** y **lo ya decidido**: se editan a mano en el mismo cambio que los altera.

Léelo siempre antes de trabajar en el contenido del SRS o escribir código.

## Mapa de la bóveda
| Carpeta | Contenido |
|---|---|
| `00-inicio/` | [Inicio](00-inicio/Inicio.md), [Estado](00-inicio/Estado.md), Convenciones, Historial de cambios |
| `01-introduccion/` | Introducción (propósito, contexto, referencias) y Glosario |
| `02-alcance/` | Alcance (dentro/fuera), supuestos, restricciones y dependencias |
| `03-objetivos/` | `OBJ-NNN` |
| `04-necesidades/` | `NEC-NNN` y `actores/` |
| `05-casos-de-uso/` | `CU-NNN` |
| `06-requisitos-funcionales/` | `<modulo>/RF-<MOD>-NNN` y Matriz de permisos (si aplica) |
| `07-requisitos-no-funcionales/` | `<categoria>/RNF-<CAT>-NNN` (núcleo universal obligatorio + pack de arquetipo) |
| `08-interfaces-externas/` | `IE-NNN` (pasarelas, APIs, analítica, correo, CMS, etc.) |
| `09-modelo-de-datos/` | Modelo de datos (`erDiagram`) y `entidades/` |
| `10-criterios-de-aceptacion/` | `<modulo>/CA-<MOD>-NNN` (Gherkin) |
| `11-trazabilidad/` | Matriz de trazabilidad (generada automáticamente) |
| `12-decisiones/` | `ADR-NNN` y decisiones pendientes |
| `13-preguntas-abiertas/` | `PA-NNN` |
| `14-stack/` | [Stack](14-stack/Stack.md): índice y una subcarpeta únicamente por cada componente real del proyecto (ej. `web/`, `datos/`, `servidor/`, `infra/`) con sus ADR asociados |
| `15-guia-de-estilos/` | [Guía de estilos](15-guia-de-estilos/Guia%20de%20estilos.md): sistema visual y design tokens del proyecto (color, tipografía, espaciado, superficies, componentes) con una nota por tema (`Estilo <tema>`) |
| `90-anexos/` | `maquetas/` (maquetas HTML aprobadas), `diagramas/` (`.excalidraw` originales), `adjuntos/` (`adjuntos/plantillas/` para referencias visuales y frames de vídeo), `usuario/` (borradores y briefing del cliente), `scripts/` (incluye `estilos/estilos.py`), `planes/` (informes comparativos fuera de validación) y `generados/` (ignorado por Git) |
| `99-plantillas/` | Una plantilla por tipo de nota |

## Convenciones
@00-inicio/Convenciones.md

## Reglas obligatorias para el Agente
1. **Cero invención**: no inventes requisitos, copys finales ni datos del negocio. Si falta información, usa la skill `/pregunta-abierta` y marca cualquier supuesto provisional con `> [!warning] Hipótesis`.
2. **IDs estables**: nunca renumeres ni reutilices IDs. Para retirar un elemento, cambia su estado a `estado: descartado`.
3. **Requisitos atómicos y agnósticos**: un requisito = un comportamiento verificable, redactado con «El sistema debe…» y **sin tecnologías de implementación**. Las tecnologías se deciden en `12-decisiones/` (`ADR-NNN`) y se documentan en `14-stack/`.
4. **Relaciones unidireccionales y bloques automáticos**: respeta el sentido de relaciones de `Convenciones.md`. **Nunca edites a mano** los bloques `<!-- AUTO:… -->`.
5. **Validación tras cada cambio en el SRS**: ejecuta siempre los scripts de validación antes de dar una tarea documental por terminada:
```bash
python .claude/skills/validar-boveda/scripts/boveda.py indices
python .claude/skills/validar-boveda/scripts/boveda.py validar
```
No des el trabajo por terminado con errores. Cualquier aviso debe revisarse y explicarse.
6. **Trazabilidad de estado**: actualiza `actualizado:` en las notas modificadas, añade una línea en `00-inicio/Historial de cambios.md` si el cambio es relevante y actualiza `00-inicio/Estado.md` si cambia el siguiente paso o las decisiones cerradas.
7. **Diagramas originales**: no modifiques archivos `.excalidraw` de `90-anexos/diagramas/`. Refleja sus cambios en diagramas Mermaid.
8. **Wikilinks**: `[[Nombre]]` apunta a `Nombre.md` en cualquier carpeta (nombres únicos). En frontmatter YAML van entrecomillados: `"[[NEC-001]]"`.
9. **Git**: trabaja en la rama `dev`. Solo realiza commits cuando el usuario lo pida explícitamente.
10. **Remoto primero**: antes de modificar archivos al inicio de sesión (y antes de versionar `00-inicio/Historial de cambios.md`), ejecuta `git fetch` y `git status -sb`. Si la rama local está detrás (`behind`) o divergida, **no modifiques nada**: muestra `git log --oneline HEAD..@{u}` y espera confirmación para hacer `pull`. Si el `fetch` falla, avisa antes de continuar.
11. **Verificación en navegador (Vibe Coding)**: ningún módulo de interfaz o ruta web se considera terminado sin pasar la auditoría en vivo mediante el MCP `chrome-devtools-mcp` siguiendo la skill `/browser-qa-devtools`.

## Skills disponibles

### Gobernanza y SRS
| Skill | Uso |
|---|---|
| `/kickoff-discovery` | Entrevista estructurada inicial a partir de `90-anexos/usuario/` para levantar el SRS v0.1 |
| `/nuevo-requisito RF <MOD> "título"` · `RNF <CAT> "título"` | Crear un requisito atómico con trazabilidad |
| `/nuevo-cu <MOD> "título"` | Crear un caso de uso |
| `/nuevo-criterio <ID-RF>` | Crear un criterio de aceptación (Gherkin) |
| `/nueva-entidad <Nombre>` | Crear una entidad y actualizar el `erDiagram` |
| `/pregunta-abierta nueva "…"` · `resolver PA-NNN "respuesta"` | Registrar o resolver preguntas abiertas y propagar la respuesta |
| `/nuevo-adr "título"` | Registrar una decisión de arquitectura y reflejarla en `14-stack/` |
| `/revisar-requisitos <MOD\|CAT\|ID>` | Auditoría de calidad ISO 29148 |
| `/validar-boveda` | Regenerar índices y validar integridad |
| `/listar-requisitos [--con-descartados] [--salida <ruta>]` | Exportar listado de RF y RNF a `90-anexos/generados/` |
| `/validar-skills [--corregir]` | Verificar symlinks de skills en el entorno activo |

### Estándares de ingeniería y QA web
| Skill | Uso |
|---|---|
| `/design-direction` | Extraer ADN visual de referencias, congelar `15-guia-de-estilos/`, generar maquetas HTML estáticas en `90-anexos/maquetas/` y volcar tokens a código |
| `/content-strategy-audit` | Auditoría estratégica de contenido, marketing, CRO e inteligencia competitiva (web autónoma + contexto opcional) con informe Antes/Después en `90-anexos/planes/` |
| `/ux-a11y-responsive` | Reglas de semántica HTML, WCAG 2.1 AA, diseño *mobile-first* y tokens |
| `/seo-geo-aeo` | Reglas de SEO técnico, datos estructurados (AEO) y optimización generativa (GEO) |
| `/legal-es-ue` | Cumplimiento RGPD/LSSI, consentimiento de cookies bloqueante y avisos legales |
| `/browser-qa-devtools` | Auditoría en vivo con `chrome-devtools-mcp` (consola, red, 375/768/1440px, A11y, SEO) |
| `/responsive-ux-review` | Auditoría UX/UI responsive profunda (5 viewports, ergonomía móvil, capturas) con parcheo delegado a modelo rápido y re-verificación |
| `/ux-flow-audit` | Auditoría profunda de flujos de pantalla, sencillez, carga cognitiva y Coste de Interacción (Recorrido Cognitivo + Heurísticas de Nielsen + diagramas Mermaid) en pre-código o en vivo |
| `/security-audit` | Auditoría de seguridad (`cloudflare/security-audit-skill`) antes de cerrar hitos |

### Agentes personalizados (`.agents/agents/` y `.claude/agents/`)
| Agente | Rol |
|---|---|
| `responsive-ux-reviewer` | Product Designer y auditor UX/UI responsive (5 viewports, inspección sin editar código, delega a `responsive-ux-patcher`) |
| `responsive-ux-patcher` | Subagente rápido (`flash`) para aplicación quirúrgica de parches responsive/UX aprobados |
| `ux-flow-architect` | Arquitecto UX y auditor de flujos de pantalla (`model: inherit`; evalúa sencillez y Coste de Interacción pre-código o en vivo, delega Quick Wins a `ux-flow-patcher`) |
| `ux-flow-patcher` | Subagente rápido (`flash`) para aplicación quirúrgica de Quick Wins UX aprobados sin alterar rutas ni lógica |

## Búsquedas rápidas
- Nota por ID: `**/RF-MOD-001.md` o `**/RNF-ACC-001.md`.
- Impacto de cambios: sección «Trazabilidad (auto)» o búsqueda `[[NombreEntidad]]`.
- Estado y cobertura: `00-inicio/Estado.md` y `11-trazabilidad/Matriz de trazabilidad.md`.
