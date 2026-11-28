---
id: STK-DAT-001
tipo: STACK
titulo: "Stack Datos — PostgreSQL (Supabase), RLS y Modelo en Centavos de EUR"
estado: vigente
actualizado: 2026-11-28
---

# 🗄️ Stack Datos — PostgreSQL (Supabase), RLS y Modelo en Centavos de EUR

- **Motor objetivo:** PostgreSQL en Supabase (`supabase/migrations/`) con Row Level Security (RLS) habilitado en todas las tablas (`productos`, `variantes_producto`, `cupones`, `pedidos`, `lineas_pedido`, `solicitudes_custom`).
- **Convención monetaria:** Todos los importes se almacenan como `INTEGER` en **centavos de `EUR`** con IVA incluido (`15900` = `159,00 €`, `17080` = `170,80 €`, `18900` = `189,00 €`, `19080` = `190,80 €`, `19500` = `195,00 €`).
- **Seed oficial:** Los 7 modelos de Saevid (`Alien`, `Alien Corto`, `S1.2`, `S1.2 Ancho`, `S2`, `Delta`, `SCR`) y sus variantes de acabado (`brillo`, `mate`) y color.
- **Modo local/CI desacoplado:** Interfaz de repositorio en `src/lib/server/` que utiliza Supabase cuando existen credenciales de entorno y almacenamiento local seguro para ejecución sin red y tests E2E.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- *Sin enlaces de trazabilidad directa registrados todavía.*
<!-- /AUTO:TRAZABILIDAD -->
