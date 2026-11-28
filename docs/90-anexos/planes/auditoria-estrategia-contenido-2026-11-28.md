# Auditoría y Estrategia de Contenido — Saevid

- **Fecha:** 2026-11-28
- **Modo de ejecución:** `Modo A (Auditoría de web existente)`
- **Arquetipo:** `ecommerce`
- **URL analizada:** https://www.saevid.com
- **Contexto adicional aportado:** Notas del cliente en [`docs/90-anexos/usuario/saevid.md`](../usuario/saevid.md) (objetivo de modernizar la web actual dándole un posicionamiento y acabado *premium* acorde al alto valor económico y artesanal de sus sillines de carbono, acompañado de vídeo de referencia visual en `docs/90-anexos/adjuntos/plantillas/`).

---

## 1. Resumen Ejecutivo
- **Diagnóstico en 3 líneas:** Saevid posee un producto de ingeniería artesanal de élite (**sillines 100 % fibra de carbono de 60 a 80 g fabricados a mano en Gijón en autoclave**, con **20 días de prueba de satisfacción** y personalización a medida), pero su web actual (catálogo clásico con estética utilitaria, `<title>` genérico `"Saevid"` y fichas técnicas fragmentadas) proyecta una percepción de tienda antigua que choca con un ticket de **159 € a +200 €**. Mientras referentes como **Berk Composites**, **Darimo** o **Fizik** justifican tickets de 250–399 € mediante narrativa de ingeniería aeroespacial/artesanal, selectores interactivos de geometría (*Saddle Finder*), fotografía macro del trenzado de carbono y avisos claros de compatibilidad de raíles (`7 x 8,5 mm`), Saevid entierra sus mayores activos de conversión (la garantía de prueba de 20 días y el servicio *Custom*) en enlaces secundarios o formularios manuales.
- **Top 3 prioridades de mayor retorno:**
  1. **Reposicionamiento *Above the Fold* y Prueba de 20 Días sin Riesgo:** Transformar la portada en una experiencia *flagship* de alta ingeniería («Sillines de Carbono Ultraligeros (60–80 g) Hechos a Mano en España») integrando el **reverso de riesgo de 20 días de prueba** y la **fabricación en autoclave en Gijón** directamente junto al CTA principal y en cada ficha de producto.
  2. **Comparador Biomecánico / *Saddle Finder* y Tabla Técnica Unificada:** Resolver la principal fricción de compra online de un sillín 100 % carbono sin acolchado (¿qué ancho necesito: `127 mm`, `140 mm` o `143 mm`?, ¿con o sin canal prostático?, ¿carretera/CRI o MTB?) mediante una tabla comparativa directa (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`) y un recomendador rápido en 3 pasos.
  3. **Experiencia Interactiva de Personalización (*Saevid Custom Studio*) y Guía de Compatibilidad de Tija:** Reemplazar el flujo opaco de «contactar por formulario para diseño personalizado» por un flujo guiado y visual (acabado Brillo vs. Mate, carta de colores, vinilo/pintura a medida, sobrecoste y plazo estimado), acompañado de un bloque claro de **compatibilidad de raíles `7 x 8,5 mm`, límite de peso del ciclista y par de apriete dinamométrico (`Nm`)**.

### Cuadro de Puntuación (6 Pilares)
| Pilar | Puntuación (0–10) | Hallazgo principal (con evidencia) |
|---|---|---|
| 1. Claridad y Propuesta de Valor (Test 5 s) | **4.5 / 10** | Se entiende que vende sillines de carbono, pero el `<title>` de portada es solo `"Saevid"` y el primer pantallazo muestra un listado/carrusel clásico sin destacar en < 5 s sus 3 ventajas competitivas letales: **60–80 g reales**, **hechos a mano en autoclave en Asturias** y **20 días de prueba con reembolso**. |
| 2. Arquitectura, Intención y Canibalización | **5.0 / 10** | Catálogo plano por nombre de modelo (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`). El usuario que no conoce la nomenclatura interna de Saevid no sabe qué significa «SCR» o «S1.2» ni tiene aterrizajes por disciplina (Carretera, MTB/XC, Triatlón/CRI) o anchura de isquiones. |
| 3. Copywriting, Persuasión y CRO | **4.0 / 10** | Fichas de producto telegráficas centradas en medidas aisladas. La personalización a medida exige leer una página de instrucciones y enviar un formulario de contacto en lugar de guiar la configuración en la propia ficha. No se resuelven en el punto de clic las objeciones sobre comodidad sin espuma ni compatibilidad con tijas. |
| 4. E-E-A-T y Señales de Confianza | **5.5 / 10** | Tiene fundamentos reales muy sólidos (dirección física verificable en Camino de la Escuela 8, Gijón; fabricación en molde abierto al vacío y autoclave; garantía de 2 años y 20 días de prueba; pagos con RedSys, Bizum, PayPal), pero carece de fotos en báscula real por lote, historia visual del taller, pruebas de fatiga y reseñas verificadas por disciplina. |
| 5. AEO y GEO (Respuestas e IA) | **3.5 / 10** | Faltan tablas comparativas HTML entre los 7 modelos, no hay bloques FAQ estructurados (compatibilidad con tijas tipo Ritchey/Specialized/Darimo, pares de apriete en `Nm`, límite de peso del ciclista por modelo) y los datos técnicos clave están dispersos en texto libre. |
| 6. Coherencia de Voz y Encaje con Arquetipo | **4.5 / 10** | Existe una brecha severa entre la excelencia física del producto (artesanía europea en fibra de carbono que compite en tiendas gourmet como *R2-Bike* o *Dulight*) y la interfaz/voz actual de e-commerce tradicional con ofertas tachadas permanentes (`170,80 €`, `190,80 €`) que erosionan la percepción de marca *premium*. |

---

## 2. Radiografía del Negocio e ICP
- **Modelo y ticket:** E-commerce D2C (*Direct-to-Consumer*) de fabricación propia bajo pedido/stock artesanal (con distribución selecta B2B en tiendas europeas especializadas). Ticket medio alto para un único componente periférico: **159,00 € – 195,00 €** en serie (más suplemento en diseños *Custom* `[DATO_CLIENTE]`). Compra de **alta consideración técnica y emocional**.
- **Ámbito geográfico y posicionamiento:** Fabricación 100 % en **Gijón (Asturias, España)** con vocación de venta **nacional e internacional (Unión Europea y global)**. Posicionamiento objetivo: **Ingeniería artesanal española en fibra de carbono ultraligera (*Boutique Performance & Weight Weenie*)**, donde Saevid ofrece pesos de récord (60–80 g) a un precio significativamente más competitivo (159–195 €) que sus rivales artesanales europeos (Berk o Schmolke: 250–450 €), lo que exige elevar la percepción visual para que ese precio se perciba como **valor directo de fábrica** y no como «gama inferior».
- **Decisor / ICP principal:**
  1. **El Ciclista *Weight Weenie* / Competidor (Carretera, XC/Maratón, Crono/Triatlón):** Ciclista experimentado (30–55 años) con bicicleta de gama alta (4.000 € – 12.000 €), obsesionado con rebajar gramos reales en báscula (pasar de un sillín de 180 g a uno de 62–76 g ahorra más de 100 g de golpe por ~180 €) y con la estética limpia del carbono visto o conjuntado con el color de su cuadro.
  2. **El Montador / Boutique Builder & Biomecánico:** Talleres de montajes a la carta (*dream builds*) que buscan componentes europeos fiables, personalizables al color del cuadro del cliente y con trato directo con el fabricante.
- **Disparador de búsqueda (*Trigger*):**
  - Montaje de una bicicleta ultraligera a la carta o actualización (*upgrade*) para bajar la bici de la barrera de los 6,8 kg (carretera) o 9,5 kg (MTB XC).
  - Recomendación en foros especializados (*ForoMTB*, *Weight Weenies*) o visualización de un sillín Saevid personalizado en una grupeta o prueba ciclista.
- **Objeciones reales que frenan la conversión:**
  1. **Miedo a la incomodidad extrema («Es 100 % carbono sin espuma, ¿aguantaré rutas de 4 horas?»):** El comprador desconoce cómo funciona la flexión controlada de la carcasa de carbono y teme comprar un sillín rígido e insufrible. *(Antídoto que Saevid ya tiene pero no explota visualmente: **20 días de prueba real con devolución del dinero**).*
  2. **Duda de elección de modelo y talla («¿Alien, S1.2, S2, Delta o SCR? ¿127 mm o 143 mm?»):** Sin una guía biomecánica ni tabla comparativa lado a lado, el usuario se paraliza entre 7 variantes con nombres crípticos.
  3. **Incompatibilidad mecánica o miedo a rotura («¿Valen los raíles de `7 x 8,5 mm` para mi tija? ¿Soportará mi peso en MTB?»):** Los raíles ovalados de carbono requieren conocer qué cabezales de tija (apriete vertical vs. lateral) son compatibles, cuál es el peso máximo del ciclista (ej. 85 kg vs. 95 kg `[DATO_CLIENTE]`) y qué par de apriete exacto en `Nm` aplicar.
  4. **Incertidumbre sobre plazos de fabricación y coste del *Custom* («Si lo pido personalizado o en color, ¿cuánto tarda y cuánto cuesta extra?»):** Al ser fabricación artesanal en autoclave, no saber si el envío es en 24/48 h o bajo fabricación de X días genera abandono de carrito.
  5. **Fricción visual de confianza (*Percepción pre-rediseño*):** Una web con estética anticuada genera dudas inconscientes al pagar ~190 € con tarjeta si el usuario no conoce previamente la reputación histórica de Saevid en el pelotón.
- **Conversiones:**
  - **Macro-conversión:** Compra directa en e-commerce de sillín de serie o configurado (Brillo/Mate/Color) y solicitud cerrada de pedido *Custom*.
  - **Micro-conversiones:** Uso del *Saddle Finder* / Comparador de modelos, descarga/consulta de guía de compatibilidad de tijas y pares de apriete, y envío de boceto/consulta rápida en *Saevid Custom Studio*.

---

## 3. Inteligencia Competitiva

### Matriz Comparativa
| Competidor | Perfil (Directo / SERP / Referente) | Propuesta Above the Fold | Arquitectura de URLs | Contenido / Herramientas | Señales E-E-A-T | CRO / Captación |
|---|---|---|---|---|---|---|
| **[Berk Composites](https://www.berk-composites.com)** | **Directo** (Artesanal carbono Europa — Eslovenia) | Posicionamiento de alta costura en carbono (*Handmade in Slovenia*, modelos Lupina / Dila, estética oscura y fotografía macro de trama 3K/UD). | Limpia por familia (`/product/berk-lupina/`, `/berk-dila/`), separando longitud (Standard/Short), ancho (`132/144/150 mm`) y acabado. | Especificación clara de límite de peso (**100 kg**), opciones de trama (UD, 3K) y guía de formas (T-shape vs. V-shape). | Historia de Jure Berk (ex-ciclista y artesano de composites), producción in-house en Eslovenia, presencia en montajes WorldTour. | Configurador de variantes en ficha (ancho, acabado, acolchado/carbono desnudo) con actualización de precio y peso estimado. |
| **[Darimo Carbon](https://darimo.eu)** | **Directo / Referente Nacional** (Artesanal carbono ultraligero — Valencia, España) | Ingeniería extrema *Weight Weenie* hecha a mano en España. Enfoque en récords mundiales de peso con seguridad estructural probada. | Categorías técnicas puras (`/en/shop/`, fichas por componente con selectores profundos de acabado UD/3K, mate/brillo y colores de vinilo). | Documentación técnica exhaustiva: manuales PDF de par de apriete, límites de peso, laminado a medida para ciclistas >90 kg. | Transparencia de ingeniería, ensayos ISO, fotos reales en báscula digital, fabricación en Llíria (Valencia). | Selectores de personalización integrados directamente antes de añadir al carrito (sin obligar a salir a un formulario externo salvo *bespoke* extremo). |
| **[Essax](https://www.essax.es)** | **Directo Nacional** (Fabricante español de sillines — Alicante) | «Sillines hechos a mano en España» con foco en biomecánica, salud perineal y gamas por disciplina (Carretera, MTB, Triatlón, Línea Carbono Catí ~80 g). | Estructurada por disciplina de ciclismo y línea tecnológica, más sección de biomecánica y corporativa. | Argumentario biomecánico sobre apoyo de isquiones y rotación pélvica. | Sello de fabricación nacional, colaboraciones con equipos y estudios biomecánicos. | Filtrado por modalidad ciclista y selectores de ancho/raíl claros en ficha. |
| **[Gelu Carbon Creation](https://gelucarboncreation.com)** | **Directo Ibérico** (Artesanal 100 % carbono — Portugal) | «The lightest carbon saddles in the world» (desde 38 g hasta 85 g), fabricación artesanal en fibra pre-preg y autoclave. | Catálogo segmentado por serie (`K-Series`, `E-Series`, `F-Series`, `S-Series`) con iconografía de disciplinas aptas. | Iconos rápidos por ficha: peso en gramos, dimensiones (`L x W`), límite de peso del ciclista, disciplinas permitidas (Road / MTB / Gravel) y si es *avelanado/antiprostático*. | Artesanía aeroespacial/nautica aplicada al ciclismo en Portugal, certificaciones de resistencia. | Ficha técnica visual tipo *HUD* donde el ciclista ve de un vistazo límite de kg y uso permitido antes de comprar. |
| **[Fizik](https://www.fizik.com)** *(+ **[R2-Bike](https://r2-bike.com)** en SERP)* | **Referente Aspiracional UX** *(y líder SERP Weight Weenie)* | Fotografía editorial de alto contraste, narrativa de rendimiento («00 Carbon», «Adaptive») y acceso directo al **Saddle Finder**. | Taxonomía dual impecable: por **Disciplina** (`/road/`, `/mtb/`, `/triathlon/`) y por **Familia/Forma** (`Argo Short-Nose`, `Antares`, `Aliante`). | **Saddle Finder interactivo** (disciplina + posición + ancho), fotos macro del carbono y en *R2-Bike* **foto propia en báscula real** y ficha técnica estandarizada. | Garantía de devolución destacada (*"Not the right fit for your ride?"*), avisos de compatibilidad de raíl `7x9 mm` en ficha, reseñas verificadas. | Venta guiada en 3 clics, microcopy antifricción bajo el botón de compra y selectores visuales de ancho y acabado sin recarga. |

### Paridad de Mercado (Mínimo exigible hoy)
- **Fotografía de producto de alto contraste y detalle macro:** El comprador de carbono ultraligero exige ver la pureza del tejido trenzado/UD, la diferencia real entre **acabado Brillo y Mate**, el perfil lateral (curvatura longitudinal) y la vista cenital (forma en T o pera y canal antiprostático).
- **Tabla de especificaciones técnicas estandarizada en cada PDP:** Peso real en gramos (`± tolerance`), largo (`mm`), ancho de apoyo (`mm`), sección de raíles (`7 x 8,5 mm`), **límite de peso máximo del ciclista (`kg`)**, **par máximo de apriete (`Nm`)** y disciplinas homologadas (`Carretera`, `MTB XC`, `Gravel`, `Triatlón/CRI`).
- **Selector visual de variantes en la propia ficha:** Elegir acabado (`Brillo` / `Mate`), decoración estándar/color y ancho (`127 mm` vs. `143 mm` cuando aplique como en `S1.2`) con cambio instantáneo de imagen.
- **Arquitectura navegable tanto por Modelo como por Disciplina Ciclista:** Un ciclista nuevo busca «sillín carbono MTB ultraligero» o «sillín carbono corto contrarreloj», no «Saevid SCR».

### Brechas de Diferenciación (*White Space* — Dónde ganar rápido)
1. **La Garantía de Prueba de 20 Días como Arma Nuclear de Conversión:** Ningún fabricante artesanal europeo de sillines 100 % carbono (*full carbon* de 60–80 g) convierte su política de **«Pruébalo 20 días en tu bicicleta y, si no te adaptas, te devolvemos el dinero»** en el eje central de su propuesta de valor. Destacar esto con estética *premium* elimina de raíz la objeción nº 1 del mercado («¿y si un sillín sin acolchado me resulta incómodo?»).
2. **Relación Peso/Precio Directa de Fábrica en España (60–80 g por 159–195 €):** Mientras Berk, Schmolke o Gelu superan los 280–420 € para bajar de 80 g, Saevid fabrica artesanalmente en autoclave en Gijón entre **159 € y 195 €**. Presentado con una interfaz de lujo técnico (y no con precios tachados de oferta perpetua), Saevid se posiciona como la compra maestra inteligente del *weight weenie* europeo.
3. **Comparador Visual y Biomecánico de los 7 Modelos Saevid:** Hoy incluso los blogs y tiendas externas (*Bike Gourmet*, *R2-Bike*, *TodoMountainBike*) tienen que explicar la diferencia entre `Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta` y `SCR`. Crear en la web oficial la matriz visual definitiva (con superposición de siluetas 240 mm vs. 270 mm y anchos 127 / 140 / 143 mm) posicionará a Saevid como fuente autoritativa nº 1 en SEO y motores de IA (AEO/GEO).
4. ***Saevid Custom Studio* (Personalización artesanal accesible):** Convertir la personalización estética (colores a juego con cuadros Pinarello, Specialized, Canyon, Orbea, nombres/banderas, brillo/mate) en una experiencia aspiracional con galería real de trabajos hechos en el taller de Gijón.

---

## 4. Diagnóstico Detallado por Pilares

### 1. Claridad y Propuesta de Valor (4.5 / 10)
- **Evidencia actual:** El `<title>` de la Home es únicamente `Saevid`, desaprovechando los 60 caracteres más valiosos para el SEO y el CTR en Google. La estructura de portada entra directamente a bloques de catálogo comercial tradicional sin un *Hero* editorial que articule qué hace único a un sillín Saevid frente a un sillín de carbono asiático de molde cerrado o frente a un sillín de gran serie.
- **Lo que sí funciona y debe conservarse:** La mención a la **fabricación artesanal en España (Gijón)** mediante **molde abierto al vacío y curado en autoclave**, la horquilla de peso real (**60–80 g**), la **prueba de satisfacción de 20 días** y los **2 años de garantía**.
- **Qué mejorar:** Subir esos cuatro pilares al primer pantallazo (*Above the Fold*) con un titular de autoridad técnica, fotografía macro de carbono iluminada sobre fondo oscuro/neutro de alto contraste y doble puerta de entrada: **«Explorar Sillines (60–80 g)»** y **«Comparar Modelos / Encontrar mi Talla»**.

### 2. Arquitectura, Intención y Canibalización (5.0 / 10)
- **Evidencia actual:** La navegación principal lista los modelos por su nombre propio (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`) y relega al pie de página páginas críticas de conversión como `Cómo hacer un diseño personalizado` y `Garantía`.
- **Fricción detectada:**
  - `S1.2` (`127 mm`) y `S1.2 Ancho` (`143 mm`), o `Alien` (`270 mm`) y `Alien Corto`, se perciben como elementos sueltos sin explicar si son variantes geométricas de una misma familia o modelos distintos.
  - No existen *landings* ni filtros rápidos que respondan a la intención real de búsqueda: **Carretera Ultraligero**, **MTB / Cross-Country (XC)**, **Triatlón / Contrarreloj (240 mm UCI)** o **Sillines Antiprostáticos de Carbono**.
  - La página de **Personalización (`Custom`)** está oculta como texto de ayuda en el *footer*, cuando debería ser un pilar de menú principal (junto a *Sillines*, *Comparador / Guía de Tallas*, *Personalización Custom* y *Fabricación en Asturias*).

### 3. Copywriting, Persuasión y CRO (4.0 / 10)
- **Evidencia actual:**
  - Uso de precios con decimales de descuento perpetuo (`170,80 €` en Alien Corto, `190,80 €` en Delta) que en psicología de precios de lujo/alto rendimiento reducen la percepción de ingeniería exclusiva frente a precios redondos y transparentes (`159 €`, `189 €`, `195 €`).
  - Las descripciones de producto explican datos básicos (peso, ancho, largo, raíles `7 x 8,5 mm`, acabado brillo/mate), pero no explican **por qué es cómodo sin acolchado** (comportamiento elástico del laminado de carbono en la zona de apoyo de los isquiones) ni **para qué tipo de rotación pélvica o disciplina está diseñado cada modelo**.
  - El flujo de diseño personalizado remite al formulario genérico de contacto seleccionando el asunto *"Diseños personalizados"*, sin un configurador o formulario guiado con subida de idea/color del cuadro, acabado y presupuesto orientativo.

### 4. E-E-A-T y Señales de Confianza (5.5 / 10)
- **Activos reales a conservar íntegramente:**
  - Identidad empresarial real y localizable: **Camino de la Escuela, 8, Nave 19B, 33390 Gijón (Asturias, España)**, teléfono `+34 622 811 636` y correo `info@saevid.com`.
  - Métodos de pago de máxima confianza en España y Europa: **RedSys (tarjeta), Bizum, PayPal y transferencia bancaria**.
  - Garantía oficial de **2 años** + **Garantía de satisfacción de 20 días**.
- **Brechas críticas de E-E-A-T (`[DATO_CLIENTE]`):**
  - Faltan fotografías y vídeo corto del **proceso real en el taller de Gijón** (laminado manual de fibras unidireccionales y trenzadas, embolsado al vacío, curado en autoclave y pesaje final en báscula de precisión).
  - Faltan **cifras de autoridad** (año de fundación de Saevid, miles de sillines fabricados, países a los que exporta, ciclistas o equipos que compiten con Saevid `[DATO_CLIENTE]`).
  - Falta desglosar con total transparencia las **condiciones exactas de la prueba de 20 días** (¿se puede montar con pasta de carbono?, ¿cómo proteger los raíles durante la prueba para que sea apto para reembolso?, ¿quién asume el porte de vuelta? `[DATO_CLIENTE]`).

### 5. AEO y GEO (Respuestas e IA) (3.5 / 10)
- **Evidencia actual:** Cuando un usuario pregunta a un motor generativo (ChatGPT, Perplexity, Google AI Overviews) *"¿Qué sillín de carbono ultraligero hecho en España recomiendas para MTB o carretera?"* o *"¿Cuál es el límite de peso y par de apriete del sillín Saevid Alien?"*, los motores tienen que extraer datos de tiendas de terceros (*R2-Bike*, *Bike Gourmet*, *Dulight.fr*) porque en `saevid.com` faltan:
  - Una **tabla comparativa HTML semántica** (`<table>`) con los 7 modelos y todas sus métricas técnicas.
  - Bloques **FAQ de respuesta directa (40–60 palabras)** sobre límite de peso del ciclista, compatibilidad con tijas de raíl ovalado `7 x 8,5 mm`, mantenimiento y diferencias entre modelos.
  - Marcado JSON-LD completo de `Product` (con `weight`, `width`, `length`, `material: "Carbon Fiber"`, `countryOfOrigin: "ES"`, `offers` y `hasMerchantReturnPolicy` de 20 días) y `Organization` / `LocalBusiness` (fabricante en Gijón).

### 6. Coherencia de Voz y Encaje con Arquetipo (4.5 / 10)
- **Diagnóstico:** El arquetipo es un **e-commerce D2C de especialista monoproducto de alto rendimiento (*Boutique Performance E-commerce*)**. El catálogo es corto (7 modelos base + variantes de acabado/color + servicio *Custom* + accesorios derivados `[DATO_CLIENTE]`), lo cual es una ventaja enorme: **no necesita una tienda masiva tipo supermercado con barras laterales abarrotadas**, sino una experiencia editorial, limpia y técnica donde cada uno de los 7 sillines se presente como una pieza de ingeniería de precisión.

---

## 5. Estrategia de Arquitectura, Clusters y Activos Diferenciadores

### Mapa de Contenido Actual: Qué Conservar, Qué Mejorar y Qué Eliminar

| Elemento de `saevid.com` | Decisión | Detalle de la acción estratégica |
|---|---|---|
| **Propuesta "Pruébalo 20 días" + 2 años de garantía** | **Conservar y Elevar** | Pasar del *footer* a un *badge* de confianza fijo en el *Hero*, en el *sticky buy box* de cada ficha de producto y en una sección explicativa transparente. |
| **Gama de 7 modelos (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`)** | **Conservar y Reestructurar** | Mantener todos los modelos activos `[DATO_CLIENTE: confirmar si hay descatalogados o nuevos]`, agrupando visualmente las familias (`S1.2 Estándar 127 mm` ↔ `S1.2 Ancho 143 mm`; `Alien 270 mm` ↔ `Alien Corto`) y añadiendo etiquetas claras de uso (`Carretera / MTB`, `Solo Carretera / CRI`, `Con canal antiprostático`). |
| **Opciones de acabado (`Brillo` / `Mate`) y colores de serie** | **Conservar y Mejorar UX** | Reemplazar desplegables planos por un **selector visual interactivo** con previsualización real del acabado sobre el carbono. |
| **Servicio "Cómo hacer un diseño personalizado"** | **Transformar en Landing de Conversión** | Elevar del *footer* al menú principal bajo **`/personalizacion` (*Saevid Custom*)**, con galería de diseños reales, pasos claros, precios/plazos orientativos `[DATO_CLIENTE]` y formulario estructurado de solicitud. |
| **Proceso técnico (Molde abierto al vacío + Autoclave en Gijón + Raíles UD/Trenzado)** | **Conservar y Expandir** | Es el corazón del E-E-A-T de Saevid. Convertir en una sección visual de ingeniería («Cómo fabricamos un sillín de 60 g en Asturias») con infografía de capas de carbono. |
| **Métodos de pago (RedSys, Bizum, PayPal, Transferencia) y NAP en Gijón** | **Conservar** | Mantener visibles en ficha, *checkout* y *footer* como señal de seguridad y cercanía. |
| **Title genérico `"Saevid"`, estética de tienda clásica y precios de oferta con céntimos sueltos (`170,80 €`)** | **Reescribir / Corregir** | Optimizar `<title>` y `<meta description>` por intención de búsqueda, adoptar diseño *premium* de alto contraste y normalizar la estrategia de precios `[DATO_CLIENTE]`. |

### Mapa de URLs y Contenidos Propuesto
*(Nota: Si se cambia la estructura de URLs antiguas de PrestaShop, se documentará mapa de redirecciones `301` para conservar toda la autoridad SEO acumulada por el dominio `saevid.com`).*

| URL propuesta | Intención | Embudo | Demanda (Cualitativa SERP) | Acción | Objetivo / Nota estratégica |
|---|---|---|---|---|---|
| `/` | Navegacional / Comercial | BOFU / MOFU | **Alta** (Marca + *"sillines de carbono hechos en España"*) | **Reescribir / Rediseñar** | *Flagship Home*: Propuesta de valor en < 5 s (60–80 g, Autoclave en Gijón, 20 días de prueba), selector rápido por disciplina, comparativa de los 7 modelos, bloque *Custom* y prueba social. |
| `/sillines` | Comercial / Transaccional | BOFU | **Alta** (*"sillín carbono ultraligero"*, *"comprar sillín fibra de carbono"*) | **Optimizar / Crear Hub** | Catálogo + **Comparador interactivo y filtros instantáneos** por Disciplina (Carretera, MTB, Triatlón/CRI), Ancho (`127 / 140 / 143 mm`), Canal Antiprostático (Sí/No) y Peso (`60–80 g`). |
| `/sillines/alien` | Transaccional | BOFU | **Media-Alta** (*"Saevid Alien"*, *"sillín carbono antiprostático MTB carretera"*) | **Reescribir PDP** | Ficha insignia polivalente (Carretera/MTB/Triatlón, `143 x 270 mm`, `~76–79 g`, canal central). Conexión directa o selector hacia `Alien Corto`. |
| `/sillines/alien-corto` | Transaccional | BOFU | **Media-Alta** (*"Saevid Alien corto"*, *"sillín carbono short nose antiprostático"*) | **Reescribir PDP** | Ficha orientada a la tendencia actual de sillines cortos (*short-fit*) con alivio prostático para carretera, MTB y gravel. |
| `/sillines/s1-2` *(con selector `127 mm` / `Ancho 143 mm` o URL dedicada `/sillines/s1-2-ancho`)* | Transaccional | BOFU | **Media** (*"Saevid S1.2"*, *"Saevid S1.2 ancho"*) | **Optimizar / Conectar** | El clásico ultraligero minimalista de Saevid (`~78–80 g`), permitiendo alternar sin fricción entre el ancho de `127 mm` y el `143 mm` según distancia de isquiones. |
| `/sillines/s2` | Transaccional | BOFU | **Media** (*"Saevid S2"*, *"Saevid S2 curve"*) | **Reescribir PDP** | Sillín polivalente Carretera/MTB (`127 mm`, `~78–80 g`) con geometría ergonómica evolucionada de la serie S. |
| `/sillines/delta` | Transaccional | BOFU | **Media-Nicho** (*"Saevid Delta"*, *"sillín carbono 60 gramos contrarreloj triatlón"*) | **Reescribir PDP** | Hiper-especializado para Carretera, Crono (CRI) y Triatlón (`240 x 140 mm`, normativa UCI, **60 g**, flexión optimizada en isquiones). |
| `/sillines/scr` | Transaccional | BOFU | **Media-Nicho** (*"Saevid SCR"*, *"sillín carbono 60g carretera"*) | **Reescribir PDP** | Tope de gama ultraligero de carretera y CRI (`240 x 127 mm`, **60–62 g**) para ciclistas que buscan el mínimo peso absoluto. |
| `/personalizacion` | Comercial / Transaccional | MOFU / BOFU | **Media** (*"sillín carbono personalizado"*, *"personalizar sillín bicicleta"*) | **Elevación Estratégica** | Sustituye a la página oculta *"Cómo hacer un diseño personalizado"*. Galería de sillines *Custom*, opciones de acabado/color/diseño y formulario guiado de encargo. |
| `/guia-eleccion-y-compatibilidad` | Informacional / Comercial | MOFU | **Alta (AEO/GEO)** (*"cómo elegir ancho sillín carbono"*, *"compatibilidad raíles carbono 7x8.5 tija"*) | **Crear nueva** | Activo citable #1: Guía de tallas de isquiones (`127 vs 140 vs 143 mm`), compatibilidad de tijas con raíles `7 x 8,5 mm`, pares de apriete (`Nm`) y límites de peso. |
| `/fabricacion-artesanal-asturias` | Informacional / Marca | TOFU / MOFU | **Nicho (E-E-A-T)** (*"fabricante carbono ciclismo España"*, *"Saevid Gijón"*) | **Crear nueva** | Storytelling de ingeniería: del tejido de carbono preimpregnado al vacío y autoclave en Gijón. Justifica el valor *premium* de la marca. |
| `/garantia-y-prueba-20-dias` | Comercial / Confianza | BOFU | **Media** | **Optimizar** | Condiciones claras y transparentes de la prueba de 20 días, garantía de 2 años y política de envíos/devoluciones ( o *Crash Replacement* si aplica `[DATO_CLIENTE]`). |
| `/contacto` + `/aviso-legal` + `/privacidad` + `/cookies` + `/condiciones-venta` | Navegacional / Legal | BOFU | Baja | **Mantener / Adaptar RGPD-LSSI** | Cumplimiento íntegro de `/legal-es-ue` (LSSI-CE, RGPD, derecho de desistimiento y excepciones en productos personalizados a medida según Art. 103 TRLGDCU). |

### Estrategia de Enlazado Interno (Hub & Spoke)
- **De la Home (`/`) y el Hub (`/sillines`) a las Fichas (PDPs):** Enlazado semántico mediante tarjetas comparativas con anclas descriptivas que incluyan modelo + atributo diferencial (ej. *«Saevid Alien (143 mm · Antiprostático · Carretera y MTB)»*, *«Saevid Delta (60 g · 240 mm · Carretera y Triatlón)»*).
- **Enlazado Cruzado Geométrico en Fichas (Cross-linking anti-rebote):**
  - En `/sillines/s1-2` (`127 mm`) → enlace directo de variante: *«¿Necesitas mayor anchura de apoyo en isquiones? Ver versión S1.2 Ancho (143 mm)»*.
  - En `/sillines/alien` (`270 mm`) → enlace directo: *«¿Prefieres nariz corta para posición agresiva o acoplado? Ver versión Alien Corto»*.
  - En `/sillines/scr` (`127 mm`, 60 g) ↔ `/sillines/delta` (`140 mm`, 60 g): *«Mismo peso pluma de 60 g y 240 mm UCI: elige SCR para isquiones estrechos (127 mm) o Delta para apoyo ancho (140 mm)»*.
- **Del Hub Técnico (`/guia-eleccion-y-compatibilidad`) y `/personalizacion` a las *Money Pages*:** Cada respuesta técnica sobre compatibilidad de tijas o anchura enlaza directamente al modelo recomendado con su CTA de compra o configuración.

### Activos Citables y de Conversión propuestos (*Linkable / Interactive Assets*)
1. **Recomendador Interactivo *Saevid Saddle Finder* (3 clics, 15 segundos):**
   - **Qué es:** Un selector ligero en `/sillines` y en la Home que pregunta: 1) *¿Qué disciplina practicas?* (Carretera / MTB XC / Triatlón-CRI / Ambas), 2) *¿Buscas apertura antiprostática?* (Sí / Indiferente / No), 3) *¿Qué anchura de apoyo o longitud prefieres?* (Estrecho 127 mm / Estándar-Ancho 140–143 mm / Nariz corta 240 mm).
   - **Qué objeción resuelve:** Elimina la parálisis de elección entre los 7 modelos y guía al usuario directamente al modelo exacto (ej. *Alien* vs *Delta* vs *S1.2 Ancho*).
2. **Matriz Comparativa Interactiva y Superposición de Siluetas (SVG 1:1):**
   - **Qué es:** Tabla técnica HTML/interactiva con los 7 sillines Saevid más un comparador visual de siluetas a escala real (`270 mm` vs `240 mm` de largo; `127 mm` vs `140 mm` vs `143 mm` de ancho).
   - **Qué tráfico y GEO captura:** Ningún competidor artesanal muestra las siluetas superpuestas a escala. Es un activo altamente enlazable en foros (*ForoMTB*, *Weight Weenies*, *Reddit r/cycling*) y perfectamente extraíble por motores de IA.
3. **Verificador de Compatibilidad de Tija y Raíles de Carbono (`7 x 8,5 mm`):**
   - **Qué es:** Bloque visual desplegable en cada ficha y en `/guia-eleccion-y-compatibilidad` que explica con esquemas simples cómo sujetan las tijas de apriete vertical (cunas estándar para raíl ovalado) frente a las tijas de apriete lateral (que requieren adaptadores para raíles de `7 x 8,5 mm`), junto con el par de apriete en `Nm` y la recomendación de pasta de montaje de carbono.
   - **Qué objeción resuelve:** Evita devoluciones por incompatibilidad mecánica y transmite autoridad de ingeniero fabricante.

---

## 6. Banco de Correcciones Concretas (*Antes → Después*)

### Página 1: `/` (Home — Flagship Store)
- **Actual (*Antes*):**
  - `<title>`: `Saevid`
  - `<meta description>`: Genérica o ausente según vista; portada con estructura de plantilla clásica donde los productos aparecen con precios de oferta (`170,80 €`) sin narrativa de ingeniería, sin comparador de los 7 modelos y con la prueba de 20 días y la personalización relegadas a bloques secundarios o *footer*.
- **Propuesta (*Después*):**
  - **`<title>`:** `Saevid | Sillines de Carbono Ultraligeros (60-80g) en España` *(60 caracteres)*
  - **`<meta description>`:** `Sillines 100% fibra de carbono hechos a mano en autoclave en Gijón. Entre 60 y 80 g para carretera, MTB y triatlón. Pruébalo 20 días y personalízalo.` *(150 caracteres)*
  - **`H1`:** `Sillines de fibra de carbono de 60 a 80 gramos. Laminados a mano en España.`
  - **Subtítulo:** `Ingeniería artesanal curada en autoclave en nuestro taller de Gijón. Diseñados para flexar bajo tus isquiones sin necesidad de acolchado, con acabados personalizados y 20 días de prueba real en tu bicicleta.`
  - **CTA Primario / Secundario + Microcopy:**
    - **CTA Primario:** `Explorar los 7 modelos` (ancla a catálogo/comparador)
    - **CTA Secundario:** `Encontrar mi sillín ideal (15 s)` (abre *Saddle Finder*)
    - **Microcopy antifricción bajo CTAs:** `✓ Prueba de satisfacción de 20 días · ✓ 2 años de garantía oficial · ✓ Envío directo desde fábrica en Gijón [DATO_CLIENTE: plazo envío]`
  - **Esquema de secciones (`H2` / `H3`):**
    1. `H2`: **Ingeniería ultraligera sin concesiones: cifras reales en báscula** *(Banda de autoridad: `60–80 g` peso real · `100 %` Fibra de carbono en autoclave · `20 días` de prueba · `Hecho en Asturias`)*.
    2. `H2`: **Encuentra tu geometría Saevid por disciplina**
       - `H3`: Carretera, Gravel y MTB XC Polivalente (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`)
       - `H3`: Carretera Aero, Contrarreloj (CRI) y Triatlón 240 mm (`Delta`, `SCR`)
    3. `H2`: **Comparativa técnica de la gama Saevid** *(Tabla HTML completa: Modelo, Peso, Ancho, Largo, Canal Antiprostático, Disciplinas, Precio)*.
    4. `H2`: **¿Por qué un sillín 100 % carbono Saevid es cómodo sin espuma?** *(Explicación biomecánica de la flexión controlada de la carcasa + aval de la prueba de 20 días)*.
    5. `H2`: **Saevid Custom Studio: tu sillín a juego con tu bicicleta** *(Selector visual Brillo vs. Mate, colores y galería de trabajos personalizados a medida)*.
    6. `H2`: **Fabricados uno a uno en Gijón: molde al vacío y curado en autoclave** *(Bloque E-E-A-T del taller y estructura de raíles `7 x 8,5 mm` con núcleo UD y malla trenzada)*.
    7. `H2`: **Preguntas frecuentes sobre nuestros sillines de carbono** *(Bloque AEO)*.
  - **Bloque FAQ / AEO (respuestas directas 40–60 palabras):**
    - *Pregunta:* **¿Es cómodo un sillín Saevid 100 % de carbono sin acolchado de espuma?**
    - *Respuesta directa:* Sí. A diferencia del plástico rígido, la carcasa de fibra de carbono laminada a mano de Saevid está diseñada con espesores variables para ofrecer una flexión controlada bajo los isquiones que absorbe las vibraciones del asfalto o sendero. Además, cuentas con 20 días de prueba real en tu bicicleta con garantía de reembolso.
    - *Pregunta:* **¿Qué diferencia hay entre los modelos Saevid Alien, S1.2, S2, Delta y SCR?**
    - *Respuesta directa:* Los modelos **Alien** (`143 mm`) y **Alien Corto** incluyen apertura antiprostática y sirven para carretera y MTB. **S1.2** (`127 mm` o `143 mm`) y **S2** (`127 mm`) son polivalentes para carretera y MTB con carcasa continua. **Delta** (`140 mm`) y **SCR** (`127 mm`) son modelos cortos de `240 mm` y `60 g` exclusivos para carretera y triatlón.
  - **Bloque E-E-A-T / Prueba social:** Fotos reales de cada modelo sobre báscula de precisión digital `[DATO_CLIENTE]`, galería de montajes de clientes reales con el peso total de sus bicicletas `[DATO_CLIENTE]` y sello de taller propio en Gijón (Asturias).
- **Justificación estratégica:** Pasa el Test de los 5 segundos con nota sobresaliente, posiciona las keywords transaccionales de mayor valor en el `<title>` y neutraliza las dos grandes barreras de entrada (miedo a la incomodidad y confusión entre los 7 modelos).

---

### Página 2: `/sillines` (Hub Comparador + Recomendador *Saddle Finder*)
- **Actual (*Antes*):** Listado de categoría estándar de tienda online donde solo se ven miniaturas, nombre del modelo y precio, obligando a abrir 7 pestañas distintas para comparar cuánto mide y cuánto pesa cada sillín.
- **Propuesta (*Después*):**
  - **`<title>`:** `Sillines de Carbono Ciclismo: Comparativa y Precios | Saevid` *(60 caracteres)*
  - **`<meta description>`:** `Compara los 7 sillines de carbono Saevid (Alien, S1.2, S2, Delta y SCR). Filtra por ancho (127-143 mm), peso (60-80 g), canal prostático y disciplina.` *(151 caracteres)*
  - **`H1`:** `Catálogo y Comparador de Sillines de Carbono Saevid`
  - **Subtítulo:** `Filtra por tu disciplina ciclista, anchura de isquiones o perfil antiprostático. Todos fabricados a mano en España con raíles de carbono de 7 x 8,5 mm.`
  - **CTA Primario / Secundario + Microcopy:**
    - **CTA Primario (en cada tarjeta):** `Configurar acabado y comprar`
    - **CTA Secundario (arriba del catálogo):** `Usar asistente de talla (3 pasos)`
    - **Microcopy:** `Precios con IVA incluido · Pago seguro con Tarjeta, Bizum o PayPal`
  - **Esquema de secciones (`H2` / `H3`):**
    1. `H2`: **Filtra tu sillín por disciplina y anatomía** *(Píldoras interactivas: `Todos` · `Carretera` · `MTB / XC` · `Triatlón / CRI` · `Con Canal Antiprostático` · `Ancho 143-140 mm` · `Estrecho 127 mm`)*.
    2. `H2`: **Gama Polivalente Carretera y MTB (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`)** *(Tarjetas con badges de peso real, dimensiones `L x A`, perfil lateral y precio)*.
    3. `H2`: **Gama Ultraligera 60 g Carretera, Crono y Triatlón (`Delta`, `SCR`)**
    4. `H2`: **Tabla comparativa técnica completa (7 modelos)**
    5. `H2`: **Cómo elegir el ancho correcto (127 mm vs. 140–143 mm)**
  - **Bloque FAQ / AEO (respuestas directas 40–60 palabras):**
    - *Pregunta:* **¿Qué ancho de sillín Saevid necesito según mis isquiones?**
    - *Respuesta directa:* Si tu distancia entre isquiones es estrecha o buscas máxima libertad de pedaleo interno, elige los modelos de **127 mm** (`S1.2`, `S2` o `SCR`). Si necesitas una plataforma de apoyo más amplia o mayor estabilidad pélvica, elige **140 mm** (`Delta`) o **143 mm** (`Alien`, `Alien Corto` y `S1.2 Ancho`). `[DATO_CLIENTE: confirmar rango exacto en mm de isquiones recomendado para 127 vs 143 mm]`
  - **Bloque E-E-A-T / Prueba social:** Tabla técnica verificada por fábrica con tolerancia de peso real (`± X g` `[DATO_CLIENTE]`) y enlace directo a compatibilidad de tijas.
- **Justificación estratégica:** Replica la mejor práctica de *Fizik* (venta guiada) y *R2-Bike* (comparación técnica transparente), acelerando la decisión de compra sin salir de la página.

---

### Página 3: `/sillines/alien` (Ficha de Producto Insignia Polivalente + Variante `Alien Corto`)
- **Actual (*Antes*):** Ficha escueta con selector básico, descripción breve de medidas (`79 gr`, `143 mm`, `270 mm`, raíles `7 x 8,5 mm`, prostático: sí) sin explicación ergonómica profunda ni resolución de dudas mecánicas en la página.
- **Propuesta (*Después*):**
  - **`<title>`:** `Sillín Saevid Alien Carbono (76-79g · 143mm) | Carretera y MTB` *(62 chars -> ajustar a 59: `Sillín Saevid Alien Carbono (76g · 143mm) | Carretera y MTB`)*
  - **`<meta description>`:** `Sillín 100% fibra de carbono Saevid Alien con canal antiprostático. Solo 76-79 g y 143 mm de ancho para carretera, MTB y triatlón. Pruébalo durante 20 días.` *(156 caracteres)*
  - **`H1`:** `Saevid Alien — Sillín de Carbono Antiprostático (76–79 g)`
  - **Subtítulo:** `Nuestro modelo más polivalente para Carretera, MTB y Triatlón. Plataforma de 143 mm de ancho con apertura central de alivio perineal y carcasa de flexión controlada.`
  - **CTA Primario / Secundario + Microcopy:**
    - **Selector en ficha:** Longitud (`Estándar 270 mm` | `Alien Corto [DATO_CLIENTE: largo exacto mm]`) · Acabado (`Carbono Brillo` | `Carbono Mate`) · Decoración (`Carbono Visto` | `Colores de serie` | `Solicitar Diseño Custom`).
    - **CTA Primario:** `Añadir al carrito — 189,00 €` *(o precio vigente aprobado `[DATO_CLIENTE]`)*
    - **CTA Secundario:** `Personalizar colores o diseño a medida`
    - **Microcopy:** `✓ 20 días de prueba en tu bici · ✓ Garantía de 2 años · ✓ Compatible con tijas para raíl 7x8,5 mm`
  - **Esquema de secciones (`H2` / `H3`):**
    1. `H2`: **Especificaciones técnicas verificadas** *(Tabla estructurada: Peso `76–79 g`, Ancho `143 mm`, Largo `270 mm`, Raíles `7 x 8,5 mm` carbono UD + malla trenzada, Canal prostático `Sí`, Disciplinas `Carretera / MTB / Gravel / Triatlón`, Límite de peso del ciclista `[DATO_CLIENTE] kg`, Par de apriete máx. `[DATO_CLIENTE] Nm`)*.
    2. `H2`: **Ergonomía y comportamiento dinámico: diseñado para rutas largas** *(Explicación del canal central y del reparto de presión en los 143 mm)*.
    3. `H2`: **¿Alien Estándar (270 mm) o Alien Corto?** *(Comparativa lado a lado para ayudar a decidir entre ambas longitudes)*.
    4. `H2`: **Guía de montaje y compatibilidad de tija (Raíles 7 x 8,5 mm)** *(Instrucciones claras sobre cabezales de apriete vertical vs. lateral y uso de llave dinamométrica)*.
    5. `H2`: **Preguntas frecuentes sobre el Saevid Alien**
  - **Bloque FAQ / AEO (respuestas directas 40–60 palabras):**
    - *Pregunta:* **¿El sillín Saevid Alien sirve para Mountain Bike (MTB) además de carretera?**
    - *Respuesta directa:* Sí. El Saevid Alien está estructuralmente reforzado mediante curado en autoclave y raíles con núcleo de carbono unidireccional y capa externa trenzada, lo que lo hace totalmente apto tanto para ciclismo de carretera y triatlón como para Mountain Bike (XC y Maratón), respetando siempre el límite de peso y par de apriete recomendados.
  - **Bloque E-E-A-T / Prueba social:** Foto real del Saevid Alien en báscula digital (`76 g`), detalle macro del puente del canal antiprostático y reseñas de ciclistas de carretera y MTB `[DATO_CLIENTE]`.
- **Justificación estratégica:** El *Alien* (y *Alien Corto*) reúne las características más demandadas hoy en el mercado (`143 mm` de ancho + canal antiprostático + apto para carretera y MTB). Una PDP de nivel *flagship* convertirá el tráfico comercial de mayor volumen.

---

### Página 4: `/sillines/delta` y `/sillines/scr` (Fichas de Gama Ultraligera 60 g — Carretera y Triatlón)
- **Actual (*Antes*):** Fichas separadas con texto mínimo (`60 gr`, `140 mm` en Delta / `127 mm` en SCR, `240 mm` de largo, uso exclusivo carretera) sin explicar por qué pesan 18–20 g menos que el resto de la gama ni para qué tipo de ciclista es cada uno.
- **Propuesta (*Después* — Ejemplo aplicado a `/sillines/delta` con conexión a `SCR`):**
  - **`<title>`:** `Sillín Saevid Delta Carbono (60g · 240mm) | Carretera y CRI` *(59 caracteres)*
  - **`<meta description>`:** `Solo 60 gramos en báscula. Sillín 100% carbono Saevid Delta de 240x140 mm (normativa UCI) para carretera, contrarreloj y triatlón. Hecho a mano en España.` *(154 caracteres)*
  - **`H1`:** `Saevid Delta — Sillín Ultraligero de 60 g (240 x 140 mm)`
  - **Subtítulo:** `Ingeniería de peso pluma para Carretera, Contrarreloj (CRI) y Triatlón. Longitud corta de 240 mm (mínimo UCI) y plataforma de 140 mm con alta flexión laminar en la zona de los isquiones.`
  - **CTA Primario / Secundario + Microcopy:**
    - **CTA Primario:** `Configurar y comprar`
    - **Selector cruzado en ficha:** `Ancho 140 mm (Modelo Delta — 60 g)` ↔ `Ancho 127 mm (Ver Modelo SCR — 60 g)`
    - **Microcopy:** `Uso exclusivo Carretera / CRI / Triatlón · Prueba de 20 días · Hecho a mano en Gijón`
  - **Esquema de secciones (`H2` / `H3`):**
    1. `H2`: **60 gramos reales: cómo logramos el peso más bajo sin sacrificar fiabilidad**
    2. `H2`: **Ficha técnica y normativa UCI (240 mm)** *(Peso `60 g`, Ancho `140 mm`, Largo `240 mm`, Raíles `7 x 8,5 mm`, Uso exclusivo `Carretera / Contrarreloj / Triatlón`, Límite de peso `[DATO_CLIENTE] kg`)*.
    3. `H2`: **¿Saevid Delta (140 mm) o Saevid SCR (127 mm)?** *(Explicación clara: ambos pesan ~60 g y miden 240 mm para carretera/crono; Delta ofrece 140 mm de apoyo con flexión laminar central y SCR ofrece perfil clásico estrecho de 127 mm)*.
    4. `H2`: **Compatibilidad de tija y par de apriete**
  - **Bloque FAQ / AEO (respuestas directas 40–60 palabras):**
    - *Pregunta:* **¿Por qué los sillines Saevid Delta y SCR son exclusivos para carretera y triatlón?**
    - *Respuesta directa:* Los modelos Delta y SCR están laminados al límite del ahorro de peso para alcanzar apenas **60 gramos** con una longitud compacta de **240 mm** (el mínimo reglamentario de la UCI). Su estructura está optimizada para las cargas del asfalto y posiciones aerodinámicas, por lo que para impactos de MTB debes elegir Alien, S1.2 o S2.
  - **Bloque E-E-A-T / Prueba social:** Fotografía del sillín marcando `60 g` en báscula y comparativa de ahorro de peso frente a sillines comerciales de 180–220 g (ahorro directo de hasta 150 g en el punto más alto de la bicicleta, reduciendo el balanceo al pedalear de pie).
- **Justificación estratégica:** Captura el nicho internacional *Weight Weenie* y de escaladores/triatletas que buscan específicamente sillines cortos de `240 mm` por debajo de 65 gramos.

---

### Página 5: `/personalizacion` (*Saevid Custom Studio* — Antes oculto en footer)
- **Actual (*Antes*):** Página informativa en el pie de página (`Cómo hacer un diseño personalizado`) que indica al usuario que vaya al formulario de contacto general y elija el asunto «Diseños personalizados», sin estructura persuasiva ni configurador guiado.
- **Propuesta (*Después*):**
  - **`<title>`:** `Sillines de Carbono Personalizados a Medida | Saevid Custom` *(59 caracteres)*
  - **`<meta description>`:** `Personaliza tu sillín de carbono Saevid en nuestro taller de Gijón: acabado brillo o mate, colores a juego con tu cuadro, logotipos y diseños exclusivos.` *(154 caracteres)*
  - **`H1`:** `Saevid Custom Studio: Tu Sillín de Carbono, Único como tu Bicicleta`
  - **Subtítulo:** `Como fabricamos cada sillín a mano en nuestro taller de Gijón, podemos personalizar el acabado (brillo o mate), los colores y la gráfica de cualquier modelo Saevid para igualar la estética exacta de tu cuadro.`
  - **CTA Primario / Secundario + Microcopy:**
    - **CTA Primario:** `Solicitar mi diseño personalizado` (ancla a formulario guiado en la misma página)
    - **CTA Secundario:** `Ver galería de sillines Custom reales`
    - **Microcopy:** `Presupuesto y boceto previo sin compromiso · Respuesta directa desde nuestro taller en Asturias`
  - **Esquema de secciones (`H2` / `H3`):**
    1. `H2`: **3 niveles de personalización artesanal**
       - `H3`: Nivel 1 — Acabado de la fibra (`Carbono Visto Brillo` vs. `Carbono Visto Mate`)
       - `H3`: Nivel 2 — Colores de serie y detalles a juego con tu montaje
       - `H3`: Nivel 3 — *Full Custom* (Nombres, banderas, logotipos, tramas o pintura especial `[DATO_CLIENTE: técnicas exactas: pintura/calca bajo laca/vinilo]`)
    2. `H2`: **Galería de inspiraciones: montajes reales de clientes Saevid** *(Grid filtrable con fotos de sillines personalizados `[DATO_CLIENTE]`)*.
    3. `H2`: **Cómo funciona el proceso en 4 pasos (Del boceto al autoclave)** *(1. Eliges modelo base · 2. Nos envías tu idea o foto de tu bici · 3. Confirmamos diseño y precio · 4. Fabricación artesanal y envío)*.
    4. `H2`: **Formulario guiado de solicitud Custom** *(Campos estructurados: Modelo deseado, Acabado Brillo/Mate, Descripción/Colores, Subida de imagen/boceto opcional, Datos de contacto)*.
  - **Bloque FAQ / AEO (respuestas directas 40–60 palabras):**
    - *Pregunta:* **¿Cuánto cuesta y cuánto tarda un sillín de carbono personalizado en Saevid?**
    - *Respuesta directa:* Los acabados en brillo o mate y los colores estándar se seleccionan directamente en la ficha de cada sillín. Para diseños *Custom* a medida, el suplemento y el plazo de fabricación dependen de la complejidad gráfica `[DATO_CLIENTE: indicar suplemento en € y plazo en días]`. Te enviamos presupuesto cerrado antes de fabricar.
  - **Bloque E-E-A-T / Prueba social:** Nota transparente sobre condiciones de garantía (2 años intactos) y política aplicable a productos fabricados a medida según especificaciones del cliente `[DATO_CLIENTE]`.
- **Justificación estratégica:** Convierte un servicio artesanal de altísimo valor percibido (que ningún fabricante industrial asiático puede igualar con plazos y garantía española) en un imán de conversión y diferenciación *premium*.

---

## 7. Hoja de Ruta Priorizada (Impacto vs. Esfuerzo)

### Quick Wins (Impacto Alto / Esfuerzo Bajo)
- [ ] **Reescritura de `<title>`, `<meta description>` y `H1`** en Home y las 7 fichas de sillines eliminando el title huérfano `"Saevid"` e inyectando keywords transaccionales + peso en gramos (`60–80 g`).
- [ ] **Promoción visual de la "Prueba de 20 días" y "Hecho a mano en Gijón"** al primer pantallazo (*Hero* de portada y *Buy Box* de todas las fichas de producto).
- [ ] **Tabla Comparativa Unificada de los 7 modelos** en la Home y en `/sillines` con todas las medidas (`L x A`), pesos, canal antiprostático y disciplinas.
- [ ] **Bloque de Compatibilidad de Raíles (`7 x 8,5 mm`), Par de Apriete (`Nm`) y Límite de Peso (`kg`)** visible en cada ficha de producto para derribar objeciones técnicas.
- [ ] **Unificación o enlazado directo de variantes geométricas** (`S1.2 127 mm` ↔ `S1.2 Ancho 143 mm`; `Alien` ↔ `Alien Corto`; `Delta 140 mm` ↔ `SCR 127 mm`).

### Mejoras Estructurales (Impacto Alto / Esfuerzo Medio)
- [ ] **Nueva Landing `/personalizacion` (*Saevid Custom Studio*)** en el menú principal con galería de trabajos reales y formulario guiado paso a paso (reemplazando la página oculta del *footer*).
- [ ] **Filtrado instantáneo por Disciplina y Anatomía en `/sillines`** (Carretera, MTB XC, Triatlón/CRI, Antiprostático, Ancho 127/140/143 mm).
- [ ] **Página `/guia-eleccion-y-compatibilidad`** optimizada para SEO, AEO y GEO con respuestas directas de 40–60 palabras y marcado JSON-LD (`FAQPage`, `Product`, `Organization`).
- [ ] **Página `/fabricacion-artesanal-asturias`** mostrando el proceso real de molde abierto al vacío y curado en autoclave en Gijón.

### Activos de Autoridad y Escala (Largo Plazo)
- [ ] **Asistente interactivo *Saevid Saddle Finder*** (cuestionario de 3 pasos en cliente sin latencia que recomienda el sillín exacto según disciplina, posición y anchura de isquiones).
- [ ] **Comparador visual de siluetas SVG a escala 1:1** para superponer la forma de un `Alien` (`270 x 143 mm`) frente a un `Delta` (`240 x 140 mm`) o un `S1.2` (`267 x 127 mm`).
- [ ] **Galería de *"Dream Builds"* de clientes** (fotos de bicicletas completas con sillín Saevid, modelo instalado, peso total de la bici y testimonio del ciclista).
- [ ] **Versión multi-idioma (`ES` / `EN` / `FR` / `DE`)** con `hreflang` para capturar la demanda directa del mercado *Weight Weenie* en Alemania, Francia, Reino Unido y resto de Europa sin depender solo de distribuidores.

---

## 8. Puente con el SRS (Pendiente de aprobación)

### Nuevos `RF` sugeridos para incorporar en `/kickoff-discovery`
- **`RF-CAT-001` (Comparador y Filtrado Técnico de Sillines):** El sistema debe permitir filtrar y comparar en una vista unificada los modelos de sillines por disciplina ciclista (`Carretera`, `MTB`, `Triatlón/CRI`), anchura (`127 mm`, `140 mm`, `143 mm`), longitud (`240 mm`, `267–270 mm`), presencia de canal antiprostático y peso en gramos.
- **`RF-CAT-002` (Asistente de Recomendación *Saddle Finder*):** El sistema debe guiar al comprador mediante 3 preguntas (disciplina, preferencia de canal antiprostático y anchura/posición) para recomendarle el modelo o modelos compatibles del catálogo.
- **`RF-CAT-003` (Selector Visual de Acabados y Variantes en Ficha):** El sistema debe permitir seleccionar en la ficha de producto el acabado (`Brillo` / `Mate`), la variante de color/decoración de serie y alternar entre variantes geométricas hermanas (`Estándar` vs. `Ancho` o `Corto`), actualizando dinámicamente el precio y la galería visual.
- **`RF-PER-001` (Flujo Guiado de Solicitud *Saevid Custom*):** El sistema debe ofrecer una página y formulario estructurado de personalización a medida donde el usuario seleccione el modelo base, el acabado (`Brillo`/`Mate`), describa los colores o diseño deseado y pueda adjuntar archivos o referencias visuales de su bicicleta.
- **`RF-CON-001` (Verificador de Compatibilidad Técnica y Garantía de 20 Días en PDP):** El sistema debe mostrar en cada ficha de producto las especificaciones de compatibilidad de raíles (`7 x 8,5 mm`), el límite de peso del ciclista, el par máximo de apriete en `Nm` y las condiciones de la prueba de satisfacción de 20 días.

### Preguntas abiertas (`PA-NNN`) a consultar al cliente por `[DATO_CLIENTE]`
1. **`PA-001` (Catálogo vigente y precios oficiales):** ¿Se mantienen exactamente los 7 modelos actuales (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`) o hay algún modelo nuevo/descatalogado (ej. `S2 Curve`, accesorios, tijas)? ¿Adoptamos precios redondos *premium* o se mantienen los precios con descuento actuales (`159 €` a `195 €`)?
2. **`PA-002` (Límites de peso del ciclista y pares de apriete oficiales por modelo):** ¿Cuál es el **peso máximo del ciclista (en `kg`)** homologado oficialmente por Saevid para cada modelo (tanto en uso Carretera como en MTB) y cuál es el **par máximo de apriete recomendado (en `Nm`)** para los raíles de `7 x 8,5 mm`? *(Además: ¿fabricáis versión reforzada bajo pedido para ciclistas de mayor peso?)*
3. **`PA-003` (Medidas exactas completas de los 7 modelos):** Para la tabla comparativa oficial, ¿podéis confirmar la longitud y anchura exactas en `mm` y el peso nominal con su tolerancia (`± g` en acabado carbono visto vs. pintado) de `Alien Corto`, `S2` y el resto de la gama?
4. **`PA-004` (Condiciones exactas de la Prueba de Satisfacción de 20 Días):** ¿Cuáles son las condiciones detalladas para acogerse al reembolso de los 20 días (ej. proteger los raíles con cinta al montarlo, ausencia de caídas/marcas, quién asume los gastos de envío de devolución y si aplica solo a modelos en acabado estándar o también a colores/personalizados)?
5. **`PA-005` (Tarifas, técnicas y plazos de *Saevid Custom*):** ¿Cómo se tarifica la personalización (precio fijo por color/diseño o presupuesto bajo valoración), qué técnica se emplea (pintura bajo laca en molde, vinilo lacado, carbono tintado) y cuál es el plazo medio de fabricación en días laborables?
6. **`PA-006` (Plazos de entrega y gestión de stock vs. fabricación bajo pedido):** ¿Los modelos estándar (carbono visto brillo/mate) están en stock para envío en 24/48 h o se laminan todos bajo pedido en el taller de Gijón? ¿Cuáles son las tarifas de envío para España peninsular, Islas, UE e internacional?
7. **`PA-007` (Activos visuales, taller y cifras de autoridad E-E-A-T):** ¿Disponéis de fotografías de alta resolución de los sillines (en brillo y mate, vistas cenital/lateral y en báscula digital), fotos del taller/autoclave en Gijón, galería de diseños *Custom* realizados y cifras históricas (año de fundación, unidades fabricadas o ciclistas/equipos destacados)?
8. **`PA-008` (Alcance de idiomas e internacionalización):** La web actual tiene rutas `/es/` y `/en/`. ¿El nuevo e-commerce debe lanzarse en **Español e Inglés** desde la primera versión, o incluir algún idioma europeo adicional?
9. **`PA-009` (Pasarelas de pago y operativa de *checkout*):** En la web actual se mencionan RedSys (tarjeta), Bizum, PayPal, transferencia bancaria y contrarreembolso. ¿Cuáles de estos métodos de pago se mantienen en la nueva plataforma?

### Posibles `ADR` (Decisiones de Arquitectura)
- **`ADR-001` (Mapa de Redirecciones `301` desde URLs legadas de PrestaShop):** Preservar el posicionamiento orgánico histórico de `saevid.com` redirigiendo permanentemente (`301`) las rutas antiguas (`/es/...`, `/en/...`, `/content/...`) hacia la nueva arquitectura limpia.
- **`ADR-002` (Estrategia Multi-idioma `i18n` ES/EN):** Definir enrutamiento estático/híbrido con etiquetas `hreflang` para España y mercado internacional angloparlante/europeo.
- **`ADR-003` (Modelado de Variantes vs. Productos Independientes):** Decidir si `S1.2` / `S1.2 Ancho` y `Alien` / `Alien Corto` comparten ficha con selector de geometría (o URLs canónicas separadas interconectadas para capturar búsquedas específicas como *"Saevid Alien Corto"*).

### Siguiente paso recomendado
Indicar qué bloques de las **Secciones 5, 6, 7 y 8** se aprueban para:
1. Registrar formalmente las preguntas abiertas (`PA-001` a `PA-009`) en `docs/13-preguntas-abiertas/` y lanzar `/kickoff-discovery` para levantar el SRS v0.1.
2. Extraer los fotogramas del vídeo de referencia en `docs/90-anexos/adjuntos/plantillas/` y ejecutar `/design-direction` para congelar la guía de estilos *premium* (`docs/15-guia-de-estilos/`) y las maquetas HTML.
