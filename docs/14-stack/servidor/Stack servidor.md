---
id: STK-SRV-001
tipo: STACK
titulo: "Stack Servidor — Endpoints Astro SSR, Zod, Checkout Sandbox y Backoffice"
estado: vigente
actualizado: 2026-11-28
---

# ⚙️ Stack Servidor — Endpoints Astro SSR, Zod, Checkout Sandbox y Backoffice

- **Validación y contratos:** Esquemas `Zod` compartidos en servidor para cupones (`POST /api/cupones/validar`), cálculo y creación de pedido (`POST /api/checkout`), confirmación Sandbox (`POST /api/checkout/confirmar`), solicitudes *Custom Studio* (`POST /api/custom-studio` con validación de tamaño/MIME de adjuntos) y operaciones `/api/admin/*`.
- **Autoridad monetaria:** Prohibido confiar en totales enviados por el cliente; cálculo íntegro en servidor en centavos de EUR incluyendo detección automática de zona de envío desde `País + Código Postal`.
- **Seguridad:** Sesiones administrativas `HttpOnly`, `SameSite=Lax`, verificación de rol administrador en servidor y cabeceras HTTP seguras en `public/_headers`.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
