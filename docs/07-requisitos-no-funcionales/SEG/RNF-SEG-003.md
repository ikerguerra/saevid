---
id: RNF-SEG-003
tipo: RNF
titulo: "Protección de secretos y mínimo privilegio"
estado: borrador
actualizado: 2026-11-28
objetivos: []
necesidades: []
interfaces: []
---

# RNF-SEG-003: Protección de secretos y mínimo privilegio

## Enunciado
El sistema debe excluir cualquier credencial, clave privada o dato sensible de los artefactos entregados al navegador y del historial del repositorio, aplicando el principio de mínimo privilegio en todo acceso a datos.

## Criterio de verificación
0 hallazgos en escaneo de secretos e inspección de red/bundle en cliente.

## Trazabilidad (auto)

<!-- AUTO:TRAZABILIDAD -->
- **Decisiones de arquitectura (ADR):** [[ADR-002]]
- **Implementación y tests (`@spec`):** `src/lib/server/validation.ts`, `src/pages/api/custom-studio.ts`
<!-- /AUTO:TRAZABILIDAD -->
