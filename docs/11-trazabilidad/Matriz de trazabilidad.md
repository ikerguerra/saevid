---
id: IND-TRA-001
tipo: INDICE
titulo: "Matriz de Trazabilidad — Saevid"
estado: vigente
actualizado: 2026-11-28
---

# Matriz de Trazabilidad — Saevid

<!-- AUTO:TRAZABILIDAD -->
### Cobertura de Requisitos Funcionales (`RF`)

| RF | Título | Estado | Objetivos (`OBJ`) | Necesidades (`NEC`) | Casos de Uso (`CU`) | Criterios (`CA`) | Decisiones (`ADR`) | PAs (`PA`) | Código (`@spec`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [[RF-ADM-001]] | Panel de administración para gestión de pedidos, solicitudes Custom, catálogo y cupones | `borrador` | [[OBJ-003]], [[OBJ-004]] | [[NEC-005]] | [[CU-005]] | [[CA-ADM-001]] | [[ADR-002]] | — | `5` archivo(s) |
| [[RF-CAR-001]] | Gestión persistente del carrito de compra con variantes configuradas | `borrador` | [[OBJ-001]], [[OBJ-004]] | [[NEC-004]] | [[CU-002]], [[CU-004]] | [[CA-CAR-001]] | — | — | `4` archivo(s) |
| [[RF-CAR-002]] | Validación y aplicación en servidor de códigos promocionales en carrito | `borrador` | [[OBJ-001]], [[OBJ-004]] | [[NEC-004]] | [[CU-004]] | [[CA-CAR-001]] | [[ADR-003]] | — | `6` archivo(s) |
| [[RF-CAT-001]] | Presentación de propuesta de valor y catálogo oficial de los 7 modelos con precios y ofertas | `borrador` | [[OBJ-001]], [[OBJ-003]] | [[NEC-001]] | [[CU-001]] | [[CA-CAT-001]] | [[ADR-001]], [[ADR-002]] | [[PA-001]], [[PA-007]] | `7` archivo(s) |
| [[RF-CAT-002]] | Filtrado instantáneo y Tabla Comparativa Unificada de sillines por disciplina y anatomía | `borrador` | [[OBJ-002]] | [[NEC-002]] | [[CU-001]] | [[CA-CAT-002]] | — | [[PA-003]] | `4` archivo(s) |
| [[RF-CAT-003]] | Asistente de recomendación Saevid Saddle Finder y comparador visual de siluetas | `borrador` | [[OBJ-002]] | [[NEC-002]] | [[CU-001]] | [[CA-CAT-002]] | — | [[PA-003]] | `3` archivo(s) |
| [[RF-CAT-004]] | Ficha técnica de producto con selector de acabado, verificador de raíles 7x8,5 mm y enlace a variantes hermanas | `borrador` | [[OBJ-001]], [[OBJ-002]], [[OBJ-003]] | [[NEC-002]], [[NEC-003]] | [[CU-002]] | [[CA-CAT-003]] | — | [[PA-002]], [[PA-003]], [[PA-004]] | `6` archivo(s) |
| [[RF-CAT-005]] | Navegación y localización bilingüe Español e Inglés (ES/EN) | `borrador` | [[OBJ-001]], [[OBJ-003]] | [[NEC-001]] | [[CU-001]], [[CU-002]] | [[CA-CAT-001]] | [[ADR-001]] | [[PA-008]] | `7` archivo(s) |
| [[RF-CHK-001]] | Cálculo en servidor de envíos por zona, desglose precontractual y checkout como invitado | `borrador` | [[OBJ-001]], [[OBJ-004]] | [[NEC-004]] | [[CU-004]] | [[CA-CHK-001]] | [[ADR-002]], [[ADR-003]] | [[PA-004]], [[PA-006]] | `6` archivo(s) |
| [[RF-CHK-002]] | Procesamiento de pago en modo Sandbox, registro de pedido y confirmación por correo | `borrador` | [[OBJ-001]], [[OBJ-004]] | [[NEC-004]] | [[CU-004]] | [[CA-CHK-001]] | [[ADR-003]] | [[PA-009]] | `2` archivo(s) |
| [[RF-LEG-001]] | Páginas legales de Saevid, gestor bloqueante de cookies RGPD y protección noindex del dominio demo | `borrador` | [[OBJ-001]], [[OBJ-003]], [[OBJ-004]] | [[NEC-001]], [[NEC-004]] | [[CU-001]], [[CU-004]] | [[CA-LEG-001]] | [[ADR-001]] | [[PA-010]] | `8` archivo(s) |
| [[RF-PER-001]] | Solicitud guiada de diseño a medida en Saevid Custom Studio con adjunto de referencia | `borrador` | [[OBJ-001]], [[OBJ-003]] | [[NEC-003]] | [[CU-003]] | [[CA-PER-001]] | [[ADR-002]] | [[PA-005]], [[PA-007]] | `5` archivo(s) |

### Cobertura de Requisitos No Funcionales (`RNF`)

| RNF | Título | Estado | Objetivos (`OBJ`) | Interfaces (`IE`) | Decisiones (`ADR`) | PAs (`PA`) | Código (`@spec`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [[RNF-ACC-001]] | Conformidad WCAG 2.1 nivel AA y contraste cromático | `borrador` | — | — | — | — | — |
| [[RNF-ACC-002]] | Navegación por teclado y foco visible | `borrador` | — | — | — | — | — |
| [[RNF-ACC-003]] | Semántica, etiquetas y alternativas textuales | `borrador` | — | — | — | — | — |
| [[RNF-LEG-001]] | Bloqueo efectivo de cookies y rastreadores no esenciales | `borrador` | — | — | — | [[PA-010]] | — |
| [[RNF-LEG-002]] | Información legal y consentimiento en formularios | `borrador` | — | — | — | — | `1` archivo(s) |
| [[RNF-LEG-003]] | Transparencia precontractual y derecho de desistimiento | `borrador` | — | — | — | [[PA-004]], [[PA-005]], [[PA-006]] | — |
| [[RNF-REND-001]] | Umbrales de Core Web Vitals | `borrador` | — | — | [[ADR-001]] | — | — |
| [[RNF-REND-002]] | Optimización de recursos multimedia y tipografías | `borrador` | — | — | — | — | — |
| [[RNF-SEG-001]] | Cabeceras de seguridad HTTP | `borrador` | — | — | [[ADR-002]] | — | — |
| [[RNF-SEG-002]] | Validación en servidor y prevención de inyección | `borrador` | — | — | — | — | — |
| [[RNF-SEG-003]] | Protección de secretos y mínimo privilegio | `borrador` | — | — | [[ADR-002]] | — | `2` archivo(s) |
| [[RNF-SEG-004]] | Mitigación de abuso en puntos de entrada públicos | `borrador` | — | — | — | — | — |
| [[RNF-SEG-005]] | Integridad monetaria y autoridad de precios en servidor | `borrador` | — | — | [[ADR-002]], [[ADR-003]] | [[PA-001]], [[PA-009]] | `3` archivo(s) |
| [[RNF-SEG-006]] | Delegación de datos de pago e idempotencia transaccional | `borrador` | — | — | [[ADR-003]] | [[PA-009]] | — |
| [[RNF-SEO-001]] | Rastreabilidad e indexabilidad sin dependencia de JS | `borrador` | — | — | [[ADR-001]] | [[PA-008]] | — |
| [[RNF-SEO-002]] | Metadatos únicos y jerarquía de encabezados | `borrador` | — | — | [[ADR-001]] | — | — |
| [[RNF-SEO-003]] | Datos estructurados y respuestas directas (AEO) | `borrador` | — | — | — | — | `3` archivo(s) |
| [[RNF-SEO-004]] | Descubrimiento y legibilidad para motores generativos (GEO) | `borrador` | — | — | — | [[PA-007]] | — |
| [[RNF-UX-001]] | Adaptabilidad multidispositivo sin desbordamiento | `borrador` | — | — | — | — | — |
| [[RNF-UX-002]] | Ergonomía táctil y movimiento reducido | `borrador` | — | — | — | — | — |
| [[RNF-UX-003]] | Estados de interfaz explícitos | `borrador` | — | — | — | — | — |
| [[RNF-UX-004]] | Persistencia de cesta y validación de disponibilidad | `borrador` | — | — | — | [[PA-002]], [[PA-003]] | — |

### Resumen de Cobertura

- **Requisitos Funcionales (`RF`):** 12 (`0` sin `CA`)
- **Requisitos No Funcionales (`RNF`):** 22
- **Decisiones de Arquitectura (`ADR`):** 3
- **Preguntas / Evolución (`PA`):** 10
<!-- /AUTO:TRAZABILIDAD -->
