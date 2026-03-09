# Data Model: Hello World Telemetry

**Feature**: 001-hello-world | **Date**: 2026-03-09

## Entities

### TelemetryIndicator

Componente visual estático de React (Server Component).

| Field | Type | Description | Default |
|-------|------|-------------|---------|
| — | — | Sin props dinámicas. Componente estático. | — |

**TypeScript Interface**:

```typescript
// No props needed for static version
// Interface defined for type-safety and future extensibility
export interface TelemetryIndicatorProps {
  // Reserved for future: status, label, color overrides
}
```

**Rendering Contract**:
- Renderiza un `<div>` con layout flex horizontal
- Hijo 1: `<span>` circular con `background-color: #39FF14`, `box-shadow` animado (pulso)
- Hijo 2: `<span>` con texto "System Ready" en fuente monospace
- El componente debe funcionar como Server Component (sin `"use client"`)

**Validation Rules**:
- N/A (sin inputs)

**State Transitions**:
- N/A (componente estático, siempre en estado "ready")
