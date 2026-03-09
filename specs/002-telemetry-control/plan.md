# Implementation Plan: Telemetry Control Toggle

**Branch**: `002-telemetry-control` | **Date**: 2026-09-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-telemetry-control/spec.md`

## Summary

Extender el componente `TelemetryIndicator` para aceptar una prop de estado (`ready` | `offline`) y crear un nuevo componente `TelemetryToggle` que permita alternar el estado mediante un botón. El indicador mostrará verde neón pulsante para "Ready" y gris estático para "Offline".

## Technical Context

**Language/Version**: TypeScript 5.x / React 19.2.3
**Primary Dependencies**: Next.js 16.1.6 (App Router), React 19, Tailwind CSS 4
**Storage**: N/A (estado local en cliente)
**Testing**: Verificación manual + `next build` (typecheck implícito)
**Target Platform**: Web (desktop + responsive)
**Project Type**: Web application (Next.js App Router)
**Performance Goals**: N/A (componente simple sin lógica compleja)
**Constraints**: React Compiler habilitado — código debe ser puro e inmutable. Estado manejado con useState.
**Scale/Scope**: 2 componentes (modificación + nuevo), 1 integración en layout

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Status | Notas |
|-----------|--------|-------|
| I. Spec-First Development | ✅ PASS | Spec creada y clarificada antes de planificar |
| II. React Compiler-Ready Code | ✅ PASS | Componente con useState simple, sin efectos secundarios |
| III. Data-Centric Architecture | ✅ PASS | Estado local simple, sin datos de telemetría real |
| IV. Type-Safe Integration | ✅ PASS | Props tipadas con TypeScript, tipos definidos en data-model |
| V. Performance & Observability | ⚠️ DEFERRED | Punto de telemetría/log no requerido para demo |

**Gate Result**: ✅ PASS — Sin violaciones bloqueantes.

## Project Structure

### Documentation (this feature)

```text
specs/002-telemetry-control/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
└── app/
    ├── components/
    │   ├── TelemetryIndicator.tsx    # MODIFICAR: añadir prop status
    │   └── TelemetryToggle.tsx       # NUEVO: componente con estado
    ├── globals.css                    # MODIFICAR: añadir color gris
    └── layout.tsx                     # MODIFICAR: integrar TelemetryToggle
```

**Structure Decision**: Se mantiene la estructura existente. `TelemetryIndicator` se modifica para aceptar props de estado. `TelemetryToggle` se crea como nuevo componente client-side. La integración en `layout.tsx` reemplaza el uso directo de `TelemetryIndicator` por `TelemetryToggle`.

## Complexity Tracking

> Feature de complejidad baja-media. Introduce estado del lado del cliente (useState), pero la lógica es simple (toggle binario). Sin side effects complejos ni dependencias externas.