---
id: ENT-001
tipo: ENT
titulo: "Producto (Modelo de Sillín Saevid)"
estado: borrador
actualizado: 2026-11-28
---

# 🧱 Producto (`ENT-001`)

- **Tabla física:** `public.productos`
- **Modelo relacional general:** [[Modelo de datos]]

## Descripción y Reglas de Integridad
Representa cada uno de los 7 modelos oficiales de sillines de fibra de carbono de Saevid (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta` y `SCR`).

- **Atributos clave:**
  - `slug` único para URLs semánticas (`alien`, `alien-corto`, `s1-2`, `s1-2-ancho`, `s2`, `delta`, `scr`).
  - Textos localizados en español e inglés (`nombre_es`/`nombre_en`, `descripcion_es`/`descripcion_en`).
  - Especificaciones biomecánicas y mecánicas verificadas: `peso_gramos` (`60`–`80`), `ancho_mm` (`127`, `140`, `143`), `largo_mm` (`240`, `267`, `270`), `canal_antiprostatico` (`BOOLEAN`), `railes_mm` (`7 x 8,5 mm`), `disciplinas` (`carretera`, `mtb`, `triatlon`), `limite_peso_kg` y `par_apriete_nm`.
  - Precios en **centavos enteros de `EUR`** con IVA incluido (`precio_base_centimos > 0`, `precio_oferta_centimos` opcional y `en_oferta`), preservando las tarifas oficiales actuales (`15900`, `17080`, `18900`, `19080`, `19500`).
  - Referencia opcional a variante geométrica hermana (`modelo_hermano_id`) para conectar `S1.2` ↔ `S1.2 Ancho`, `Alien` ↔ `Alien Corto` y `Delta` ↔ `SCR`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos funcionales vinculados:** [[RF-ADM-001]], [[RF-CAR-001]], [[RF-CAT-001]], [[RF-CAT-002]], [[RF-CAT-003]], [[RF-CAT-004]], [[RF-CAT-005]], [[RF-PER-001]]
- **Implementación y tests (`@spec`):** `src/data/catalog.ts`
<!-- /AUTO:TRAZABILIDAD -->
