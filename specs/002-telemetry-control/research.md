# Research: Telemetry Control Toggle

**Feature**: 002-telemetry-control | **Date**: 2026-09-03

## R1: Client Component vs Server Component

**Decision**: `TelemetryToggle` será un Client Component (`"use client"`) que maneja estado con `useState`. `TelemetryIndicator` permanece como componente presentacional (puede ser Server Component si no tiene estado propio).

**Rationale**: La interactividad del botón requiere estado del lado del cliente. React Server Components no pueden manejar `useState` ni event handlers. La separación de concerns permite que `TelemetryIndicator` permanezca simple y testeable.

**Alternatives considered**:
- State global (Zustand/Redux) → Rechazado: overkill para un toggle simple
- URL state → Considerado para futuro, pero no necesario para demo

## R2: Diseño del botón toggle

**Decision**: Usar un botón pequeño con estilo sutil que muestre el estado opuesto al actual. Texto dinámico: "Go Offline" cuando está Ready, "Go Ready" cuando está Offline.

**Rationale**: El texto dinámico indica claramente la acción que se realizará. El botón pequeño junto al indicador mantiene el header limpio.

**Alternatives considered**:
- Icono de power → Considerado, pero texto es más claro para demo
- Switch/Toggle UI → Añade complejidad visual innecesaria

## R3: Colores por estado

**Decision**:
- `ready`: Verde neón (`#39FF14`) con animación de pulso
- `offline`: Gris (`#6B7280`) sin animación

**Rationale**: El gris Tailwind `gray-500` tiene buen contraste tanto en modo claro como oscuro. La ausencia de animación indica visualmente "sin conexión".

**Alternatives considered**:
- Rojo para offline → Muy agresivo para un demo
- Naranja → Ambiguo con estados de warning

## R4: Accesibilidad del botón

**Decision**: El botón incluirá:
- `aria-label` descriptivo
- `aria-pressed` para indicar estado actual
- Focus visible con outline de Tailwind
- Soporte para Enter y Space

**Rationale**: Cumple WCAG 2.1 nivel AA. El `aria-pressed` es semánticamente correcto para un toggle button.

**Alternatives considered**:
- Rol `switch` → Válido, pero `aria-pressed` es más simple y suficiente

## R5: Estado inicial

**Decision**: El estado inicial será `'ready'`.

**Rationale**: El feature 001 estableció "System Ready" como el estado por defecto. Mantener consistencia con el comportamiento anterior.

**Alternatives considered**:
- Persistir estado en localStorage → Fuera de scope para este feature