# Auditoría de Flujos y Experiencia de Usuario (UX) — Saevid

- **Fecha:** 2026-11-28
- **Modo de ejecución:** `Modo A (Pre-código: SRS y maquetas)`
- **Arquetipo:** `ecommerce`
- **Persona evaluada:** **Carlos (41 años)**, ciclista amateur de carretera y MTB XC que entra desde su móvil por primera vez buscando rebajar peso en su bicicleta, sin conocer la nomenclatura interna de Saevid (`S1.2`, `SCR`, `Delta`) y con dudas sobre si un sillín 100 % carbono sin espuma será cómodo o compatible con su tija.
- **Tareas críticas evaluadas (Red Routes):**
  1. **Elegir el sillín adecuado y configurarlo** (`/` → comparador / *Saddle Finder* → ficha PDP).
  2. **Comprar un sillín aplicando cupón en Checkout Sandbox** (añadir al carrito → cupón → envío y pago invitado).
  3. **Solicitar un diseño personalizado en *Saevid Custom Studio*** (`/personalizacion`).
  4. **Gestionar pedidos y solicitudes en Backoffice** (`/admin`).

---

## 1. Resumen Ejecutivo
- **Diagnóstico general de sencillez e intuición:** El SRS `v0.1.0` y las maquetas HTML definen una estética industrial *premium* excelente y cubren todas las herramientas necesarias (*Saddle Finder*, tabla comparativa, *Custom Studio*, *Guest Checkout*), pero el recorrido actual presenta **fricción de orden y visibilidad entre pantallas**: el Hero de portada dejó la pieza sin acción directa clicable, la maqueta de ficha de producto (`02-pdp`) entierra el Buy Box real debajo de 4 bloques editoriales largos, y el checkout pide seleccionar manualmente zonas de envío que el sistema debería deducir automáticamente del código postal y país.
- **Conteo de hallazgos:** `P0: 1` · `P1: 5` · `P2: 2` (`QUICK-WIN-UX: 2` · `ESTRUCTURAL: 6`).
- **Top 3 mejoras de mayor impacto en usabilidad:**
  1. **Devolver un acceso directo limpio al Hero (`FLW-01`):** Mantener la fotografía PNG transparente del sillín 100 % limpia sobre el título `Nuevo ALIEN 76G` (sin recuadros ni botones encima), pero enlazar la imagen/pieza y añadir un par de acciones limpias debajo de la línea de origen (`Ver Alien 76g` · `Encontrar mi sillín`) para que el primer pantallazo no sea un callejón sin salida.
  2. **Reordenar la Ficha Luxury PDP poniendo el Buy Box arriba (`FLW-02` + `FLW-03`):** Colocar el configurador de compra (`Alien Estándar / Corto` + `Mate / Brillo` + compatibilidad de raíles `7 × 8,5 mm` + `Añadir al carrito`) **arriba del pliegue** en la apertura de producto, seguido inmediatamente por el storytelling Luxury (`Ultralight beyond extreme`, 3 métricas, 6 anillos técnicos, zig-zag, tabla comparativa, FAQ y reseñas).
  3. **Absorber complejidad en Carrito, Checkout y *Custom Studio* (`FLW-04`, `FLW-05`, `FLW-06`):** Añadir un *Mini-Carrito Drawer* inmediato al pulsar el botón cuadrado de compra en tarjetas, deducir la zona de envío automáticamente desde País + Código Postal (*Ley de Tesler*) y preseleccionar modelo/acabado al saltar desde una ficha hacia *Saevid Custom Studio*.

### Resumen de Coste de Interacción por Tarea
| Tarea crítica | Pasos actuales (diseño) | Pasos propuestos | Campos obligatorios | Fricción principal detectada | Nivel de claridad actual |
|---|---|---|---|---|---|
| 1. Elegir modelo y configurarlo | 4 pasos con scroll largo (>2500 px hasta Buy Box) | 3 pasos directos (Buy Box en apertura) | 0 (selección por clic) | Hero sin CTA y Buy Box enterrado en sección 4 de `02-pdp` | **Medio** |
| 2. Comprar con cupón (Checkout) | 5 pasos (sin drawer de confirmación + zona manual) | 3 pasos (Drawer → Envío auto por CP → Pago) | 7 (reducibles desde 9) | Selección manual redundante de `zona_envio` y posible pérdida al volver atrás | **Medio-Bajo** |
| 3. Solicitud *Saevid Custom Studio* | 3 pasos (formulario en blanco sin preselección) | 2 pasos (preselección desde ficha + guía visual) | 5 | El usuario debe recordar y reescribir el modelo/acabado visto en la ficha | **Medio** |
| 4. Gestión en Backoffice `/admin` | 3 pasos (sin estado vacío ni confirmación destructiva) | 3 pasos con red de seguridad | Variable según acción | Falta estado vacío guiado y diálogo antes de cancelar/descartar | **Medio** |

---

## 2. Recorrido Cognitivo Paso a Paso e Historias de Fallo

### Tarea 1: Elegir el sillín adecuado y configurarlo (`01-home-estructura.html` → `02-pdp-luxury-sillin.html`)
| Paso | Pantalla / Ruta | Acción esperada | Intención | Visibilidad | Asociación (Scent) | Feedback | Observación / Fallo |
|---|---|---|---|---|---|---|---|
| 1 | `/` (`01-home`) | Tocar el sillín protagonista o iniciar la elección de modelo | Sí | **No** | **No** | **No** | `FLW-01`: Tras quitar el CTA flotante de la foto, ni el sillín tiene enlace (`pointer-events: none`) ni hay CTA debajo del Hero. |
| 2 | `/` (`01-home`) | Explorar categorías o tarjetas (`Ver sillín` / botón carrito) | Sí | Sí | Parcial | **No** | `FLW-04`: Los 3 puntos bajo la foto en `p-card` no explican variantes y el botón cuadrado de carrito no define si abre drawer o confirma acabado por defecto. |
| 3 | `/sillines/alien` (`02-pdp`) | Configurar variante (`270 mm` vs `Corto`, `Mate` vs `Brillo`) y añadir al carrito | Sí | **No** | Parcial | **No** | `FLW-02` / `FLW-03`: El `#buybox` real está en la sección 4 (debajo del Hero Luxury, 3 métricas, 6 iconos, 3 tarjetas macro y zig-zag). Además las opciones mezclan geometría y acabado en un solo grupo plano. |

- **Prueba de camino infeliz (*Unhappy Path*):** Si Carlos entra desde Google o desde un enlace directo a `/es/sillines/alien` en móvil (`375px`), ve `Saevid Alien Carbon` y un botón `Comprar por 189.00€` que simplemente hace scroll largo hasta `#buybox`; si pulsa "Atrás" tras revisar `Alien Corto`, no tiene claro qué acabado quedó seleccionado.
- **Historias de Fallo (*Failure Stories*):**
  - **En Paso 1 (`FLW-01`):** *Qué espera el usuario:* Tocar el gran sillín del Hero o ver una acción clara justo debajo para entrar a su ficha o al recomendador. *Qué encuentra:* Una imagen con `pointer-events: none` y texto estático en gris sin enlaces. *Consecuencia probable:* Confusión en los primeros 3 segundos y scroll errático.
  - **En Paso 3 (`FLW-02`):** *Qué espera el usuario:* Ver arriba el selector de acabado (`Mate`/`Brillo`), compatibilidad de su tija (`7×8,5 mm`) y el botón de añadir al carrito. *Qué encuentra:* Cuatro bloques de marketing antes del configurador real. *Consecuencia probable:* Rebote o pulsaciones repetidas sin entender cómo elegir `Alien Corto` o acabado `Brillo`.

### Tarea 2: Comprar con cupón en Checkout Sandbox (`CU-004`, `RF-CAR-001/002`, `RF-CHK-001/002`)
| Paso | Pantalla / Ruta | Acción esperada | Intención | Visibilidad | Asociación (Scent) | Feedback | Observación / Fallo |
|---|---|---|---|---|---|---|---|
| 1 | `/` o `/sillines/*` | Añadir sillín al carrito y verificar qué variante se añadió | Sí | Sí | Sí | **No** | `FLW-04`: Falta especificar un *Mini-Carrito Drawer* inmediato que muestre la variante añadida (`Mate` por defecto), permita cambiarla o ir directo a Checkout. |
| 2 | `/carrito` | Aplicar código promocional y ver nuevo total | Sí | Sí | Sí | Sí | Correcto en `CA-CAR-001` (feedback 422 claro si caduca). |
| 3 | `/checkout` | Rellenar datos de envío, aceptar condiciones y pagar (Sandbox) | Sí | Sí | Parcial | Parcial | `FLW-05`: `RF-CHK-001` pide elegir `zona_envio` manualmente aparte de país/CP y no exige preservar los datos del formulario si falla el pago Sandbox o si el usuario vuelve al carrito. |

- **Prueba de camino infeliz (*Unhappy Path*):** Si el usuario elige "Pagar con Tarjeta (Sandbox)" pero introduce una tarjeta rechazada de prueba o pulsa «Volver atrás» para añadir un cupón olvidado en el carrito, corre riesgo de perder los campos de dirección escritos si no hay persistencia de borrador en sesión.

### Tarea 3: Solicitar diseño a medida en *Saevid Custom Studio* (`CU-003`, `RF-PER-001`)
| Paso | Pantalla / Ruta | Acción esperada | Intención | Visibilidad | Asociación (Scent) | Feedback | Observación / Fallo |
|---|---|---|---|---|---|---|---|
| 1 | `/sillines/alien` → `/personalizacion` | Pulsar «Solicitar diseño» desde un modelo concreto | Sí | Sí | Sí | **No** | `FLW-06`: `CU-003` obliga a volver a elegir en `/personalizacion` qué modelo base y acabado estaba mirando el usuario. |
| 2 | `/personalizacion` | Rellenar descripción de diseño y adjuntar foto de la bici | Sí | Parcial | Parcial | Sí | `FLW-06`: Un campo abierto en blanco sin chips guía de inspiración ni rango orientativo de plazo/respuesta genera bloqueo mental ("¿qué escribo aquí?"). |

### Tarea 4: Gestión en Backoffice (`/admin`, `CU-005`, `RF-ADM-001`)
| Paso | Pantalla / Ruta | Acción esperada | Intención | Visibilidad | Asociación (Scent) | Feedback | Observación / Fallo |
|---|---|---|---|---|---|---|---|
| 1 | `/admin` | Revisar pedidos nuevos y solicitudes Custom | Sí | Sí | Sí | Parcial | `FLW-07`: No se especifican estados vacíos guiados ni confirmación explícita antes de marcar un pedido como `cancelado` o una solicitud como `descartada`. |

---

## 3. Catálogo Priorizado de Hallazgos (`FLW-NN`)

### P0 — Bloqueantes
#### `FLW-01` — Hero de portada sin elemento interactivo ni puerta de entrada al catálogo
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `docs/90-anexos/maquetas/01-home-estructura.html` y futura portada `/es/` (`/en/`).
- **Heurística / Ley infringida:** `H3 Control y libertad` · `Ley de Fitts` · `Information Scent`
- **Evidencia observada:** En `01-home-estructura.html` (líneas 263–284 y 656–662), `.hero-visual-wrap` tiene `pointer-events: none;` y ni la imagen PNG del sillín ni el subtítulo inferior enlazan a ninguna vista.
- **Impacto en el usuario real:** El visitante que llega por primera vez a la Home no tiene ninguna acción clicable en el primer pantallazo (*Above the Fold*) para entrar al producto protagonista o lanzar el recomendador *Saddle Finder*.
- **Solución concreta propuesta:** Mantener el PNG transparente del sillín 100 % limpio (sin recuadros ni botones encima de la imagen), convertir el bloque de imagen en un enlace accesible hacia la ficha del modelo protagonista (`Alien 76g`) y colocar justo debajo de la línea de origen una fila discreta de dos acciones: botón primario compacto `Ver Alien — 189.00€` y enlace secundario `Encontrar mi sillín (15 s)`.

---

### P1 — Fricción UX Alta
#### `FLW-02` — Buy Box de compra enterrado en la sección 4 de la Ficha Luxury PDP (`02-pdp`)
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `docs/90-anexos/maquetas/02-pdp-luxury-sillin.html` y futura ruta `/es/sillines/[slug]`.
- **Heurística / Ley infringida:** `Ley de Jakob` · `H8 Diseño estético y minimalista` · `Coste de Interacción`
- **Evidencia observada:** En `02-pdp-luxury-sillin.html`, el visitante pasa primero por `.luxury-hero` (solo botón de ancla `#buybox`), luego `.engineering-showcase` (3 métricas + 6 anillos + 3 tarjetas macro) y `.zigzag-wrap`, antes de llegar por fin a `#buybox`.
- **Impacto en el usuario real:** En móvil, el comprador que viene desde una tarjeta de catálogo pulsando `Ver sillín` tiene que hacer más de 2500 px de scroll solo para ver las miniaturas del producto, elegir `Brillo`/`Mate` y añadirlo al carrito.
- **Solución concreta propuesta:** Invertir el orden superior de la ficha de producto (`02-pdp`): abrir directamente con el **Buy Box interactivo** (galería + selector `Geometría` + selector `Acabado` + `Añadir al carrito` + bloque `Custom Studio`) arriba del pliegue, y desplegar a continuación la narrativa **Luxury Engineering** (titular `Ultralight beyond extreme`, 3 métricas gigantes, 6 anillos técnicos, 3 tarjetas macro, zig-zag, tabla comparativa, FAQs y reseñas).

#### `FLW-03` — Selectores de variante sin agrupación clara y compatibilidad de tija separada del Buy Box
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `docs/90-anexos/maquetas/02-pdp-luxury-sillin.html` y `RF-CAT-004`.
- **Heurística / Ley infringida:** `Ley de Hick-Hyman` · `H6 Reconocimiento antes que recuerdo` · `Ley de Proximidad`
- **Evidencia observada:** En `02-pdp-luxury-sillin.html`, `.variant-row` agrupa en una única fila plana 4 botones mezclando dos dimensiones distintas (`Alien 270 mm`, `Alien Corto`, `Acabado Mate`, `Acabado Brillo`), y la especificación de raíles `7 × 8,5 mm` y límite de peso no aparece junto al botón de compra.
- **Impacto en el usuario real:** Aumenta la carga cognitiva al elegir configuración y obliga a buscar por la página si el sillín vale para su tija antes de añadir al carrito.
- **Solución concreta propuesta:** Separar en el Buy Box los selectores con etiquetas explícitas (`1. Geometría`, `2. Acabado`, `3. Color`) y colocar un enlace/acordeón compacto de **Especificaciones y Compatibilidad (7×8,5 mm · Máx. Nm · Máx. kg)** inmediatamente debajo del botón `Añadir al carrito`.

#### `FLW-04` — Compra rápida en tarjetas sin feedback de Drawer ni acabado por defecto explícito
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `01-home-estructura.html`, `RF-CAR-001` y `CU-002`.
- **Heurística / Ley infringida:** `H1 Visibilidad del estado del sistema` · `Ley de Tesler`
- **Evidencia observada:** Las tarjetas de producto de `01-home-estructura.html` tienen un botón cuadrado de carrito inmediato, pero el SRS (`RF-CAR-001`, `CU-002`) no define qué variante añade por defecto ni si se abre un *Mini-Carrito Drawer* con feedback visual inmediato y posibilidad de cambiar el acabado (`Mate` ↔ `Brillo`).
- **Impacto en el usuario real:** Al pulsar el botón de carrito desde la portada en móvil, el usuario no sabe qué acabado añadió ni tiene acceso directo al checkout sin buscar el icono superior.
- **Solución concreta propuesta:** Definir en `RF-CAR-001` y `CU-002` que el botón de compra rápida añade la variante por defecto (`Carbono Visto Mate`) y despliega automáticamente un **Drawer lateral de carrito** con confirmación clara, selector rápido `Mate / Brillo` en línea, acceso a cupón y botón `Finalizar compra`.

#### `FLW-05` — Selección manual redundante de zona de envío y falta de persistencia de formulario en Checkout
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `CU-004`, `RF-CHK-001` y futuro `/es/checkout`.
- **Heurística / Ley infringida:** `Ley de Tesler` · `H3 Control y libertad` · `H5 Prevención de errores`
- **Evidencia observada:** `CU-004` paso 2 indica: *"introduce sus datos de envío y selecciona su zona geográfica (España, Unión Europea o Internacional)"*, lo que duplica información ya presente en País + Código Postal, y `RF-CHK-001` no especifica retención del borrador si el usuario retrocede o falla el pago Sandbox.
- **Impacto en el usuario real:** Un usuario de Canarias o Baleares puede elegir por error `España Peninsular` (desajustando el cálculo de envío hasta llegar al resumen) o perder su dirección escrita al pulsar Atrás.
- **Solución concreta propuesta:** Absorber en el servidor/cliente la detección automática de `zona_envio` a partir de `País` + `Código Postal` (ej. `07xxx` Baleares, `35/38/51/52xxx` Canarias/Ceuta/Melilla, resto `ES` Peninsular) mostrando el coste calculado al instante, y persistir el borrador de datos de envío localmente mientras dure la sesión de checkout.

#### `FLW-06` — Pérdida de contexto al saltar a *Saevid Custom Studio* y formulario en blanco sin guía
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `CU-003`, `RF-PER-001` y futura ruta `/es/personalizacion`.
- **Heurística / Ley infringida:** `H6 Reconocimiento antes que recuerdo` · `H10 Ayuda y documentación contextual` · `Efecto Gradiente de Meta`
- **Evidencia observada:** En `02-pdp-luxury-sillin.html`, pulsar `Solicitar diseño` lleva a `/personalizacion` sin pasar parámetros de contexto, y `RF-PER-001` pide descripción libre del diseño sin chips de guía ni expectativa clara de plazo/presupuesto.
- **Impacto en el usuario real:** Obliga a volver a elegir modelo/acabado y provoca bloqueo ante el campo de texto vacío.
- **Solución concreta propuesta:** Preseleccionar modelo y acabado vía query string (`?modelo=alien&acabado=mate`), añadir chips seleccionables de inspiración (`Colores de mi cuadro`, `Nombre / Bandera`, `Minimalista`), mostrar un paso a paso claro (`Sin pago previo · Recibes boceto y presupuesto en X h`) y mantener los campos en un máximo de 5 obligatorios.

---

### P2 — Pulido de Sencillez y Microcopy
#### `FLW-07` — Estados vacíos accionables y confirmación antes de acciones destructivas en `/admin`
- **Tipo de cambio:** `ESTRUCTURAL`
- **Ruta / Pantalla / Archivo probable:** `CU-005`, `RF-ADM-001` y futuro `/admin`.
- **Heurística / Ley infringida:** `H5 Prevención de errores` · `H10 Ayuda y documentación contextual`
- **Evidencia observada:** `RF-ADM-001` y `CA-ADM-001` no especifican confirmación explícita al cancelar un pedido o descartar una solicitud Custom, ni el diseño de estado vacío cuando no hay registros filtrados.
- **Solución concreta propuesta:** Añadir a `RF-ADM-001` confirmación explícita ante transiciones terminales (`cancelado`, `descartada`) y estados vacíos con acción de limpieza de filtros o creación inicial.

#### `FLW-08` — Enlaces rotos/genéricos en tarjeta Custom de Home y detalle de acordeón/galería en `02-pdp`
- **Tipo de cambio:** `QUICK-WIN-UX`
- **Ruta / Pantalla / Archivo probable:** `docs/90-anexos/maquetas/01-home-estructura.html` y `02-pdp-luxury-sillin.html`.
- **Heurística / Ley infringida:** `H1 Visibilidad del estado` · `H4 Consistencia` · `RNF-ACC-002`
- **Evidencia observada:** En `01-home-estructura.html`, la tarjeta `SAEVID CUSTOM STUDIO` enlaza a `02-pdp-luxury-sillin.html` en lugar de `#asesoramiento` o `/personalizacion`; en `02-pdp-luxury-sillin.html`, el acordeón FAQ muestra `+` incluso cuando el primer `<details open>` está desplegado y las miniaturas `.thumb-box` usan `<div>` en vez de `<button type="button" aria-pressed="...">`.
- **Solución concreta propuesta:** Convertir `.thumb-box` en `<button type="button">` accesibles con `aria-pressed`, alternar `+` / `−` en `details[open] summary span` mediante CSS/HTML y corregir el destino de la tarjeta `Saevid Custom Studio`.

---

## 4. Rediseño y Simplificación de Flujos (*Actual vs. Propuesto*)

### Flujo 1: De Portada / Ficha de Producto a Compra Confirmada
- **Palancas aplicadas:**
  - *Eliminado:* Selección manual duplicada de `zona_envio` en Checkout (`FLW-05`) y salto ciego sin botón en el Hero (`FLW-01`).
  - *Absorbido por el sistema (Tesler):* Detección automática de zona de envío desde País + CP, acabado por defecto explícito (`Mate`) en compra rápida y preselección automática del modelo al abrir *Custom Studio* (`FLW-06`).
  - *Movido a Revelación Progresiva (Hick):* El storytelling Luxury completo (`Ultralight beyond extreme`, 6 anillos, zig-zag, comparativa) pasa justo debajo del Buy Box (`FLW-02`) para no bloquear la compra ni la consulta de variantes.
  - *Clarificado (Scent / Feedback):* Apertura inmediata de *Mini-Carrito Drawer* tras añadir desde Home o Ficha (`FLW-04`).

#### Flujo Actual (en SRS v0.1.0 + Maquetas)
```mermaid
flowchart LR
  A["/ (Hero sin enlace directo)"] --> B["Scroll o clic en Card"]
  B --> C["/sillines/alien (4 bloques antes del Buy Box)"]
  C --> D["Scroll >2500px hasta #buybox (selectores mezclados)"]
  D --> E["Añadir al carrito (sin Drawer definido)"]
  E --> F["/checkout: Datos + Selección manual de Zona + Pago"]
```

#### Flujo Propuesto (Simplificado)
```mermaid
flowchart LR
  A["/ (Hero clicable + CTA debajo limpio)"] --> B["/sillines/alien (Buy Box arriba del pliegue)"]
  B --> C["Drawer Carrito inmediato (cambiar Mate/Brillo o Cupón)"]
  C --> D["/checkout Invitado (Zona auto desde País+CP + Borrador persistente)"]
  D --> E["Pago Sandbox -> Confirmación + Email"]
  B -.->|"Si busca a medida (?modelo=alien)"| F["/personalizacion (Preseleccionado + Chips guía)"]
```

---

## 5. Plan de Acción y Puente con el SRS (Pendiente de aprobación)

### Bloque 1 — `QUICK-WIN-UX` (Listos para aplicar en maquetas / futura implementación con `ux-flow-patcher`)
- [ ] `FLW-08`: En `docs/90-anexos/maquetas/02-pdp-luxury-sillin.html`, convertir `.thumb-box` en `<button type="button">` accesibles con `aria-pressed` y cambiar el indicador `+` de `<details open>` a `−` vía CSS; en `01-home-estructura.html`, apuntar la tarjeta `Saevid Custom Studio` hacia `#asesoramiento`.

### Bloque 2 — `ESTRUCTURAL` (Requiere actualización previa de SRS y Maquetas antes de programar)
- **Casos de uso (`CU-NNN`) a revisar:**
  - `[[CU-001]]` y `[[CU-002]]`: reflejar el enlace limpio del Hero, el orden *Buy Box primero → Showcase Luxury debajo* en las fichas de producto y el comportamiento de *Mini-Carrito Drawer* con variante por defecto (`Carbono Visto Mate`) al usar compra rápida.
  - `[[CU-003]]`: incorporar preselección de modelo/acabado vía URL (`?modelo=...&acabado=...`) y chips guía en *Saevid Custom Studio*.
  - `[[CU-004]]`: eliminar el paso manual de selección de `zona_envio` deduciéndola automáticamente en servidor/cliente a partir de `País` + `Código Postal`, y exigir persistencia temporal del borrador del formulario ante errores o retroceso.
  - `[[CU-005]]`: incluir estados vacíos guiados y confirmación previa ante transiciones terminales (`cancelado`, `descartada`).
- **Requisitos funcionales (`RF`) o Criterios Gherkin (`CA-NNN`) sugeridos:**
  - Actualizar `[[RF-CAT-004]]`, `[[RF-CAR-001]]`, `[[RF-PER-001]]`, `[[RF-CHK-001]]` y `[[RF-ADM-001]]` junto con sus criterios `[[CA-CAT-003]]`, `[[CA-CAR-001]]`, `[[CA-PER-001]]`, `[[CA-CHK-001]]` y `[[CA-ADM-001]]`.
- **Maquetas HTML (`90-anexos/maquetas/`) a actualizar:**
  - `01-home-estructura.html`: hacer clicable la pieza del Hero y añadir debajo de la línea de origen las dos acciones limpias (`Ver Alien — 189.00€` y `Encontrar mi sillín`), manteniendo la imagen PNG 100 % libre de botones superpuestos.
  - `02-pdp-luxury-sillin.html`: situar el `#buybox` interactivo (con selectores agrupados `1. Geometría` / `2. Acabado` y compatibilidad de raíles `7×8,5 mm`) en la parte superior de la ficha y colocar inmediatamente debajo el showcase Luxury.
- **Preguntas abiertas (`PA-NNN`):** Ninguna nueva requerida (todas las reglas técnicas pendientes siguen cubiertas por `PA-002` a `PA-007` y `PA-010`).
