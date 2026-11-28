---
id: DOC-PER-001
tipo: DOC
titulo: "Matriz de Permisos por Rol — Saevid"
estado: borrador
actualizado: 2026-11-28
---

# 🔐 Matriz de Permisos por Rol — Saevid

| Operación / Recurso | [[ACT-001]] Visitante / Comprador (Invitado o Autenticado) | [[ACT-002]] Administrador de Tienda |
| :--- | :---: | :---: |
| Navegar escaparate (`ES`/`EN`), catálogo de 7 modelos, comparador y *Saddle Finder* | ✅ Lectura pública | ✅ Lectura pública |
| Configurar acabado (`Brillo`/`Mate`) y color en ficha, añadir al carrito y aplicar cupones | ✅ Permitido | ✅ Permitido |
| Completar compra en checkout (Modo Sandbox) y recibir confirmación por correo | ✅ Permitido | ✅ Permitido |
| Enviar solicitud de diseño a medida en *Saevid Custom Studio* con boceto adjunto | ✅ Creación validada | ✅ Lectura y gestión |
| Consultar y actualizar estado de todos los pedidos recibidos | ❌ Denegado (`401`/`403`) | ✅ Lectura y escritura |
| Consultar solicitudes de *Saevid Custom Studio*, descargar adjuntos y cambiar estado | ❌ Denegado (`401`/`403`) | ✅ Lectura y escritura |
| Crear, editar o desactivar productos, variantes de precio/oferta y cupones promocionales | ❌ Denegado (`401`/`403`) | ✅ Lectura y escritura |
