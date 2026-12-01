# Lotes de entrada preparados para generación Multi-View Image-to-3D (Coste 0 €)

Cada carpeta contiene únicamente fotografías reales del sillín correspondiente, limpiadas de fondo, sombras y marcas de agua, centradas y estandarizadas a `1024 × 1024 px` PNG RGBA mediante `python3 scripts/prepare-3d-inputs.py`.

## Cómo generar los `.glb` gratis con tu plan Google AI Pro (Recomendado · Licencia MIT)
1. Elige un modelo candidato de la lista (`delta`, `s1-2`, `s2`, `alien-corto` en `full-3d`; `alien`, `scr` en `restricted-3d`). Nunca generes `s1-2-ancho` (`gallery-only`).
2. Abre **`scripts/colab/saevid_trellis_multiview.ipynb`** en **Google Colab** usando una GPU **L4 (24 GB)** o **A100 (40 GB)** incluida en las 200 unidades/mes de **Google AI Pro**.
   - El notebook ejecuta **Microsoft TRELLIS** (`run_multi_image`, **licencia MIT** apta para comercio en la UE sin atribución CC BY 4.0) cargando simultáneamente todas las vistas reales de `exports/3d-inputs/<slug>/`.
   - Alternativa sin Colab: ejecuta `node scripts/generate-3d-multiview.mjs --provider=trellis-space --only=<slug>` contra el Space gratuito ZeroGPU de Hugging Face.
3. **No añadas prompts inventando detalles** que no aparezcan en las fotos (ni uses IA de imagen para fabricar la parte inferior de `alien` / `scr`).
4. Descarga los crudos en `exports/3d-raw/<slug>.glb`.
5. Ejecuta `npm run 3d:optimize`, `npm run 3d:validate` y `node scripts/render-3d-review.mjs --slug <slug>` siguiendo `docs/3d-pipeline.md`.

> Nota para `alien-corto`: la foto macro `exports/saevid-com-product-images/images/saddle-alien__287-thickbox_default.jpg` queda fuera del lote geométrico multi-view y se usa únicamente en la comparativa visual para validar la nitidez del logo `"alien Short"`.
