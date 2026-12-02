# Pipeline 3D de Sillines Saevid (`.glb` · Arquitectura a coste 0 €)

Guía operativa para auditar, preparar, generar, validar, optimizar y publicar modelos 3D reales en las fichas de producto a **coste 0 € adicionales** (aprovechando tu suscripción **Google AI Pro** + herramientas Open Source) y sin infringir la **Política de Cero Invención (Zero-Invention Policy)**.

---

## Principio rector: Cero Invención y Licencias Limpias
- **Nunca** se genera un `.glb` si no hay cobertura fotográfica real coherente del sillín (mínimo 4 ángulos consistentes cubriendo planta superior, perfil lateral y 3/4).
- **Prohibido rellenar ángulos con IA 2D:** nunca uses modelos de edición/generación de imagen (como Gemini/Imagen) para «inventar» la parte inferior de `alien` o `scr` ni ángulos ausentes en `s1-2-ancho`.
- Si falta documentación fotográfica de la parte inferior (raíles y base de carcasa), solo puede aprobarse como **`restricted-3d`** bloqueando el giro inferior (`max-camera-orbit="auto 85deg auto"`).
- Si hay menos de 3 ángulos limpios o alto riesgo de invención geométrica, el sillín permanece en **`gallery-only`** (`model3d` omitido o `enabled: false`).
- Ningún modelo aparece en producción si `model3d.enabled && model3d.verified` no son `true`.
- **Criterio legal / coste 0 €:**
  - **Motor recomendado: `microsoft/TRELLIS` (licencia MIT):** multi-imagen nativo (`run_multi_image`), sin marcas de agua, sin atribución obligatoria ni restricciones territoriales en la UE.
  - *Por qué evitar alternativas conflictivas en un e-commerce español:* **Tencent Hunyuan3D (`2.0` / `2.1` / `2mv`)** excluye la Unión Europea en su licencia comunitaria; los planes gratuitos de **Meshy / Tripo** limitan descargas/texturas y publican bajo `CC BY 4.0` con atribución, mientras sus APIs requieren suscripción de pago.

---

## Flujo paso a paso (0 € con Google AI Pro)

### 1. Auditar y registrar las fotografías reales
1. Deposita las fotos originales de estudio (sin ciclista, sin báscula que tape los raíles y sin textos superpuestos) en `exports/saevid-com-product-images/images/`.
2. Verifica qué ángulos existen:
   - **Para `full-3d`:** superior cenital, perfil lateral, 3/4 ambos flancos y **foto inferior completa con raíles y anclajes**.
   - **Para `restricted-3d`:** superior, perfil lateral y 3/4 consistentes, sin foto inferior clara.
3. Añade el sillín y sus vistas en `scripts/3d-input-manifest.json` indicando `status`, `dimensionsMm`, `camera` (si es `restricted-3d`) y `views` (`mode`, `holeSeeds`, `rotateDeg`).

### 2. Preprocesar y estandarizar imágenes de entrada (Local · 0 €)
Ejecuta:
```bash
npm run 3d:prepare
# o para un único modelo o fondo blanco sólido:
python3 scripts/prepare-3d-inputs.py --only <slug> --bg transparent
```
Genera en `exports/3d-inputs/<slug>/` imágenes PNG `1024×1024` limpias, centradas y sin sombras ni marcas de agua.

### 3. Generar el `.glb` crudo Multi-View (0 €)

#### Opción A (Recomendada): Google Colab + Google AI Pro (GPU L4 / A100)
Tu suscripción **Google AI Pro** incluye **200 unidades de cómputo al mes en Google Colab** y **5 TB en Google Drive**:
1. Si el repositorio es privado y prefieres subir los lotes manualmente en ZIP, empaqueta primero en local:
   ```bash
   zip -r saevid-3d-inputs.zip exports/3d-inputs scripts/3d-input-manifest.json scripts/colab/run_trellis_batch.py
   ```
2. Abre **`scripts/colab/saevid_trellis_multiview.ipynb`** en Google Colab (`Entorno de ejecución → Cambiar tipo de entorno de ejecución → L4` o `A100`).
3. Ejecuta las celdas en orden: el notebook monta Google Drive, crea un entorno aislado con `micromamba` (sin reiniciar Colab) y ejecuta `scripts/colab/run_trellis_batch.py` (`microsoft/TRELLIS`, modo `multidiffusion`).
4. Descarga `saevid-3d-raw.zip` (o cópialo desde tu Drive `MyDrive/Saevid-3D/3d-raw/`) y extrae los `<slug>.glb` en `exports/3d-raw/`.

#### Opción B (Sin Colab): Hugging Face Space gratuito ZeroGPU
Si quieres probar modelos puntuales directamente desde terminal a 0 € usando el Space comunitario MIT (`trellis-community/TRELLIS`):
```bash
node scripts/generate-3d-multiview.mjs --provider=trellis-space --only=delta
# Opcional con token gratuito de Hugging Face si satura la cuota anónima:
HF_TOKEN=... node scripts/generate-3d-multiview.mjs --provider=trellis-space
```
*(También se mantienen `--provider=meshy` y `--provider=tripo` como conectores secundarios si en el futuro aportas claves comerciales).*

### 4. Optimizar para web (`< 2 MB` ideal, `<= 3 MB` máximo · Local 0 €)
```bash
node scripts/optimize-3d.mjs --slug <slug> --max-tex=1024 --compression=meshopt
# o todos los disponibles en exports/3d-raw/:
npm run 3d:optimize
```
Opciones útiles:
- `--max-tex=2048`: si el tramado 3K o el logotipo trasero necesita mayor nitidez manteniendo peso `< 2 MB`.
- `--rotate-y=180`: si la punta del sillín quedó apuntando hacia el lado opuesto respecto al resto del catálogo.
- `--compression=draco`: alternativa si prefieres compresión Draco (decodificadores locales en `public/vendor/`).

### 5. Gate de calidad obligatorio (Validación técnica + Comparativa visual)
1. **Validación técnica automática (0 €):**
   ```bash
   npm run 3d:validate
   ```
   Verifica peso (`< 2 MB` ideal, error si `> 3 MB`), formato `image/webp` (`<= 2048 px`), compresión Meshopt/Draco, pivote centrado y relación ancho/largo real.
2. **Hoja comparativa para revisión visual y Gemini multimodal (0 €):**
   ```bash
   node scripts/render-3d-review.mjs --slug <slug>
   # o todos los disponibles:
   npm run 3d:review
   ```
   Genera `exports/3d-validation/reviews/<slug>-review.png` con las **fotos reales arriba** y **6 ángulos renderizados del `.glb` abajo**. Puedes inspeccionarla visualmente o adjuntarla en Antigravity/Gemini (incluido en Google AI Pro) para comprobar la checklist obligatoria:
   - [ ] Silueta lateral y superior coinciden con las fotos reales (sin abombar ni aplanar la carcasa).
   - [ ] Los raíles mantienen grosor uniforme, sin roturas, fusiones ni artefactos flotantes.
   - [ ] El canal prostático / recorte (si existe) y los bordes están limpios y fieles.
   - [ ] Acabado superficial (rugosidad/reflejo del carbono o tapizado) y gráficos/logos no aparecen deformados ni borrosos.
3. Si falla tras los ajustes posibles (`--seed`, `--algo stochastic/multidiffusion`, `--rotate-y`): **descarta el `.glb`**, borra el archivo de `public/models/`, marca `status: "rejected"` en `exports/3d-validation/checklist.json` y el modelo queda en `gallery-only`.

### 6. Activar en producción y verificar QA
1. Marca los 4 checks a `true` y `status: "approved"` en `exports/3d-validation/checklist.json`.
2. Ejecuta:
   ```bash
   node scripts/activate-3d-model.mjs --slug <slug>
   ```
3. Ejecuta la suite completa antes de publicar:
   ```bash
   npm run qa
   ```

---

## Scripts y archivos clave del sistema 3D
| Archivo | Propósito | Coste |
|---|---|---|
| `scripts/3d-input-manifest.json` | Inventario de lotes aprobados, semillas de recortes y límites de cámara | 0 € |
| `scripts/prepare-3d-inputs.py` | Preprocesado limpio local (`1024×1024` PNG RGBA) | 0 € |
| `scripts/colab/saevid_trellis_multiview.ipynb` | Notebook Colab Multi-View MIT con GPU L4/A100 de Google AI Pro | 0 € extra |
| `scripts/colab/run_trellis_batch.py` | Runner Python multi-imagen `microsoft/TRELLIS` para Colab/GPU | 0 € |
| `scripts/generate-3d-multiview.mjs` | Orquestador manual, Space gratuito `--provider=trellis-space` y APIs opcionales | 0 € / opcional |
| `scripts/optimize-3d.mjs` | Normalización de escala/pivote, WebP y Meshopt/Draco (`@gltf-transform`) | 0 € |
| `scripts/validate-3d-glb.mjs` | Auditoría técnica de peso, texturas, pivote y proporciones | 0 € |
| `scripts/render-3d-review.mjs` | Hoja comparativa local Playwright (`fotos reales vs 6 renders GLB`) | 0 € |
| `scripts/activate-3d-model.mjs` | Gate que impide activar `model3d` sin checklist + validación técnica | 0 € |
| `scripts/sync-3d-decoders.mjs` | Copia decodificadores Draco y Meshopt propios en `public/vendor/` (CSP `self`) | 0 € |
| `scripts/build-delta-prototype.mjs` | Reconstructor paramétrico + proyección fotográfica de prueba (`Saevid Delta`) | 0 € |
| `src/components/SaddleViewer3D.astro` | UI del visor (`CLS = 0`, carga bajo demanda, degradación elegante) | 0 € |
| `src/scripts/saddle-viewer-3d.ts` | Importación diferida de `@google/model-viewer` y control WebGL/accesibilidad | 0 € |
| `exports/3d-validation/checklist.json` | Registro vivo de aceptación visual y pesos por modelo | 0 € |
| `exports/3d-validation/reviews/*.png` | Hojas comparativas de auditoría visual generadas | 0 € |

---

## Auditoría inicial de catálogo (diciembre 2026)

1. En la evaluación inicial estricta sobre los 6 crudos neuronales de `microsoft/TRELLIS` Multi-View, ningún `.glb` superó los 4 checks visuales por roturas de raíles finos (`7 mm`), deformación de tipografías (`|DECT` en lugar de `DELTA`) o geometría inferior inventada.
2. Posteriormente, bajo autorización expresa para disponer de **un primer modelo 3D real de prueba**, se generó `delta-prototype.glb` con [`scripts/build-delta-prototype.mjs`](../scripts/build-delta-prototype.mjs) combinando curvas ortogonales reales (`240 × 140 mm`, raíles `7 × 8,5 mm`) y proyección fotográfica directa (`05-top.png`, `06-bottom-rails.png` y logo `saevid` de `01-3q-rear-right.png`), optimizado en [`public/models/sillin-carbono-saevid-delta.glb`](../public/models/sillin-carbono-saevid-delta.glb) (**`0,18 MB`**, `Meshopt` + `WebP <= 2048 px`):

| Sillín | Modo objetivo | Peso crudo → optimizado | Estado final web | Detalle del Gate visual |
|---|---|---|---|---|
| **Saevid Delta** | `full-3d` | `0,95 MB` → `0,18 MB` | **`full-3d` activo (Prototipo)** | Aprobado con silueta `141×51×240 mm`, raíles `7×8,5 mm` continuos, `DELTA`, `saevid` trasero y etiqueta azul (`reviews/delta-review.png`). |
| **Saevid S1.2** | `full-3d` | `1,21 MB` → `0,08 MB` *(crudo rechazado)* | **`gallery-only`** | Raíles rotos/truncados flotando sin anclaje delantero; gráfico `SAEViD S1.2` ilegible (`reviews/s1-2-review.png`). |
| **Saevid S2** | `full-3d` | `1,23 MB` → `0,09 MB` *(crudo rechazado)* | **`gallery-only`** | Anchura ensanchada (`151` vs `127 mm`, `+19 %`), membrana gris fundida bajo los raíles y rotulación `Saevid` empastada (`reviews/s2-review.png`). |
| **Saevid Alien Corto** | `full-3d` | `1,28 MB` → `0,11 MB` *(crudo rechazado)* | **`gallery-only`** | Raíles delanteros cortados al aire, placa gris inventada bajo puente trasero y emblema borroso (`reviews/alien-corto-review.png`). |
| **Saevid Alien** | `restricted-3d` | `1,25 MB` → `0,11 MB` *(crudo rechazado)* | **`gallery-only`** | Faldón beige y bulto negro inventados visibles bajo la cola incluso con órbita limitada; bordes dentados en canal (`reviews/alien-review.png`). |
| **Saevid SCR** | `restricted-3d` | `1,25 MB` → `0,12 MB` *(crudo rechazado)* | **`gallery-only`** | Cubeta hueca inventada envolviendo el puente trasero y siglas `SCR` desaparecidas (`reviews/scr-review.png`). |
| **Saevid S1.2 Ancho** | `gallery-only` | `—` | **`gallery-only`** (Fase 1) | Cobertura insuficiente (solo 2 oblicuas con badge `143 mm`, sin perfil, cenital ni base). |

### Qué hace falta para activar el resto en 3D real sin invención
Para extender el 3D al resto del catálogo manteniendo fidelidad al 100 % a coste 0 €:
1. **Fotogrametría real (30–50 fotos uniformes 360° en mesa giratoria con spray mate temporal en fibra brillo si hace falta)** usando **AliceVision Meshroom** (Open Source) o **Apple Object Capture** (macOS gratuito), incluyendo serie con sillín invertido para raíles.
2. **Proyección de textura limpia + decimado en Blender (Open Source)** (o pipeline paramétrico equivalente por modelo), antes de pasar por `npm run 3d:optimize`, `npm run 3d:validate` y `npm run 3d:review`.

