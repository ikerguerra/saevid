---
id: RNF-SEG-006
tipo: RNF
titulo: "Delegación de datos de pago e idempotencia transaccional"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEG-006: Delegación de datos de pago e idempotencia transaccional

## Enunciado
El sistema debe delegar la captura y procesamiento de datos de tarjeta a un proveedor certificado sin almacenar ni transitar números de tarjeta por infraestructura propia, y procesar las notificaciones de confirmación de pago de forma verificada e idempotente para evitar cobros o pedidos duplicados.

## Criterio de verificación
Verificación de firma criptográfica en webhooks de pago, prueba de reenvío duplicado del mismo evento sin duplicar pedido y 0 campos de tarjeta propios en servidor.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Decisiones de arquitectura (ADR):** [[ADR-003]]
- **Preguntas abiertas / Evolución (PA):** [[PA-009]]
<!-- /AUTO:TRAZABILIDAD -->
