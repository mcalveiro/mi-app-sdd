# mi-app-sdd Constitution

## Core Principles

### I. Spec-First Development (NON-NEGOTIABLE)
No se generará, modificará ni refactorizará código sin una especificación previa en `.spec/`. Todo código debe validar contra su contrato técnico antes de integrarse al build.

### II. React Compiler-Ready Code
Todo el código generado debe seguir los estándares del React Compiler. Evitar mutaciones directas de estado; priorizar la inmutabilidad y el uso de `useMemo`/`useCallback` implícitos. La lógica de control debe ser pura.

### III. Data-Centric Architecture
Los componentes deben tratar los datos de entrada (telemetría/sensores) como flujos de datos inmutables. Separación estricta entre la capa de visualización (Tailwind/UI) y la capa de lógica de control (cálculos de vuelo).

### IV. Type-Safe Integration
Uso estricto de TypeScript. Las interfaces de los componentes deben reflejar fielmente los tipos de datos definidos en el contrato de la especificación técnica.

### V. Performance & Observability
El código debe ser auditable. Cada componente visual debe incluir un punto de salida para logs de telemetría, permitiendo rastrear el estado del simulador en tiempo real.

## Engineering Standards
- **Framework:** Next.js 15 (App Router).
- **Styling:** Tailwind CSS (Mobile-first, responsive).
- **Testing:** Unit testing mandatorio para la lógica de los sensores antes de la integración visual.

## Governance
Esta Constitución es la fuente de verdad. Si existe una contradicción entre una solicitud de código y este documento, el principio de "Spec-First" prevalece. Cualquier cambio a esta constitución requiere una actualización documentada en el repositorio.

**Version:** 1.0.0 | **Ratified:** 2026-03-09