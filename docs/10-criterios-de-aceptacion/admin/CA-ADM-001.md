---
id: CA-ADM-001
tipo: CA
titulo: "Criterio — Gestión protegida de pedidos, solicitudes Custom, catálogo y cupones en backoffice"
estado: borrador
actualizado: 2026-11-28
requisitos:
  - "[[RF-ADM-001]]"
---

# ✅ CA-ADM-001: Criterio — Gestión protegida de pedidos, solicitudes Custom, catálogo y cupones en backoffice

- **Cobertura automatizada:** `tests/e2e/admin-backoffice.spec.ts`

## Escenarios Verificables (Gherkin)

```gherkin
Feature: Backoffice de administración protegido por rol

  Scenario: Bloqueo de acceso a usuarios no autenticados o sin rol administrador
    Given un visitante no autenticado que intenta acceder a "/admin" o a sus endpoints de mutación
    When realiza la petición HTTP
    Then el servidor rechaza el acceso redirigiendo al inicio de sesión o devolviendo estado 401/403

  Scenario: Actualización de estado de pedido, confirmación terminal y estado vacío en /admin
    Given un administrador autenticado en el panel "/admin"
    When cambia el estado de un pedido pagado a "en_fabricacion" y marca una solicitud de Saevid Custom Studio como "presupuestada"
    Then los cambios se guardan en la base de datos y se reflejan inmediatamente en el listado administrativo
    And al intentar cancelar un pedido o descartar una solicitud el sistema exige confirmación previa y muestra estados vacíos guiados cuando un filtro no tiene resultados
```

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Requisitos:** [[RF-ADM-001]]
<!-- /AUTO:TRAZABILIDAD -->
