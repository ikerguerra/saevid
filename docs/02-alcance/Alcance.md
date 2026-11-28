---
id: DOC-ALC-001
tipo: DOC
titulo: "Alcance, Supuestos y Restricciones — Saevid"
estado: vigente
actualizado: 2026-11-28
---

# Alcance, Supuestos y Restricciones — Saevid

## 1. Dentro de Alcance (Versión Inicial v0.1)
1. **Escaparate Flagship Bilingüe (`ES` / `EN`):** Portada de alto impacto (*Above the Fold* con peso 60–80 g, fabricación en autoclave en Gijón y prueba de 20 días), páginas de ingeniería artesanal (`/fabricacion-artesanal-asturias`), guía de compatibilidad (`/guia-eleccion-y-compatibilidad`) y garantía (`/garantia-y-prueba-20-dias`).
2. **Catálogo Oficial de 7 Modelos y Variantes:** Fichas detalladas para `Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta` y `SCR`, manteniendo los precios oficiales actuales (`159,00 €`, `170,80 €`, `189,00 €`, `190,80 €`, `195,00 €`) con indicador de oferta y selector visual de acabado (`Brillo` / `Mate`) y colores de serie.
3. **Herramientas Interactivas de Conversión y AEO:**
   - **Tabla Comparativa Unificada** y filtros instantáneos por disciplina (`Carretera`, `MTB XC`, `Triatlón/CRI`), ancho (`127 / 140 / 143 mm`) y canal antiprostático.
   - **Recomendador *Saevid Saddle Finder*** en 3 pasos.
   - **Comparador visual de siluetas** a escala (`240 mm` vs. `267–270 mm`; `127 mm` vs. `140–143 mm`).
   - **Verificador de compatibilidad de raíles `7 x 8,5 mm`**, límites de peso y par de apriete en cada ficha.
4. ***Saevid Custom Studio* (`/personalizacion`):** Galería de personalizaciones reales, explicación de los 3 niveles de acabado y formulario guiado con validación y adjunto de imagen/boceto.
5. **Carrito, Cupones y Checkout Demostrativo (Sandbox):** Carrito persistente, aplicación de códigos promocionales validada en servidor, cálculo de envíos por zona (España, UE, Internacional), compra como invitado (*Guest Checkout*) y pasarela de pago en modo Sandbox/Test (Tarjeta, Wallets, Bizum y PayPal simulados) con envío de confirmación transaccional.
6. **Panel de Administración (Backoffice):** Interfaz protegida para consultar y gestionar pedidos, solicitudes de *Saevid Custom*, catálogo/precios y cupones.
7. **Cumplimiento Legal (ES/UE) y Protección de Entorno Demo:** Textos legales reales de Saevid (Gijón), banner bloqueante de cookies RGPD y directivas `noindex` en el dominio de propuesta (`saevid.ikerguerra.es`) para evitar contenido duplicado con `saevid.com`.

## 2. Fuera de Alcance Explícito (v0.1)
- Blog editorial o sección de noticias periódicas.
- Portal mayorista B2B con tarifas diferenciadas por volumen para tiendas o distribuidores.
- Renderizador o configurador 3D WebGL libre en tiempo real sobre malla CAD.
- Cualquier modificación de DNS o tráfico sobre el dominio actual en producción `https://www.saevid.com` hasta la aceptación formal de la propuesta por parte de la empresa.

## 3. Supuestos Provisionales (`Hipótesis`)
> [!warning] Hipótesis
> Al tratarse de una propuesta comercial proactiva sin contacto previo con el propietario de Saevid, los datos técnicos o comerciales no publicados explícitamente en `saevid.com` (límites exactos de peso por modelo en `[[PA-002]]`, cotas secundarias en `[[PA-003]]`, condiciones detalladas de la prueba de 20 días en `[[PA-004]]`, tarifas/plazos *Custom* en `[[PA-005]]` y tarifas de envío por zona en `[[PA-006]]`) se implementan con valores parametrizables basados en estándares documentados por distribuidores oficiales de la marca (*R2-Bike*, *Bike Gourmet*, *Dulight*), quedando trazados para confirmación definitiva con el cliente.

## 4. Restricciones
- Todos los importes monetarios deben almacenarse y operarse en **centavos enteros de `EUR`** con IVA incluido (`15900` a `19500`).
- Ninguna página del dominio demostrativo debe indexarse en buscadores públicos mientras opere fuera del dominio titular `saevid.com`.
