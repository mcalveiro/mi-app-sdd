# Feature Specification: Telemetry Control Toggle

**Feature Branch**: `002-telemetry-control`  
**Created**: 2026-09-03  
**Status**: Draft  
**Input**: User description: "Incorporar un botón en el proyecto, que cambie el estado estático del componente TelemetryIndicator"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar estado del sistema dinámico (Priority: P1)

El usuario ve en el header un indicador de telemetría que muestra el estado actual del sistema (Ready u Offline) junto con un botón que permite alternar entre estos estados.

**Why this priority**: Es la funcionalidad core del feature — extiende el indicador estático del feature 001 con capacidad de control interactivo.

**Independent Test**: Se puede verificar renderizando el header, interactuando con el botón y confirmando que el indicador cambia visualmente entre estados.

**Acceptance Scenarios**:

1. **Given** la aplicación cargada, **When** el usuario navega a la página principal, **Then** ve en el header el indicador mostrando "System Ready" con círculo verde neón y un botón de toggle.
2. **Given** el indicador en estado "Ready", **When** el usuario hace clic en el botón de toggle, **Then** el indicador cambia a estado "Offline" con círculo gris y texto "Offline".
3. **Given** el indicador en estado "Offline", **When** el usuario hace clic en el botón de toggle, **Then** el indicador cambia a estado "Ready" con círculo verde neón pulsante y texto "System Ready".
4. **Given** la aplicación en modo oscuro, **When** el usuario interactúa con el toggle, **Then** los colores mantienen visibilidad y contraste adecuado en ambos estados.

---

### User Story 2 - Interacción accesible del botón (Priority: P2)

El usuario puede interactuar con el botón de toggle mediante teclado y mouse, con feedback visual claro del estado actual.

**Why this priority**: Accesibilidad y UX son críticos para la usabilidad del control.

**Independent Test**: Navegación por teclado (Tab + Enter) funciona correctamente.

**Acceptance Scenarios**:

1. **Given** el usuario navegando con teclado, **When** presiona Tab hasta enfocar el botón, **Then** el botón muestra un indicador visual de focus.
2. **Given** el botón enfocado, **When** el usuario presiona Enter o Space, **Then** el estado del indicador se alterna.

---

### Edge Cases

- ¿Qué sucede si el usuario hace clic rápidamente múltiples veces? → El estado debe alternar correctamente sin debounce.
- ¿Cómo se comporta el indicador en viewports muy pequeños (mobile)? → El layout debe ser responsive.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema DEBE extender `TelemetryIndicator` para aceptar una prop `status` con valores `'ready'` | `'offline'`.
- **FR-002**: El sistema DEBE mostrar un círculo verde neón (`#39FF14`) con animación de pulso cuando `status === 'ready'`.
- **FR-003**: El sistema DEBE mostrar un círculo gris (`#6B7280`) sin animación cuando `status === 'offline'`.
- **FR-004**: El sistema DEBE crear un componente `TelemetryToggle` como Client Component con estado local (`useState`).
- **FR-005**: El componente `TelemetryToggle` DEBE renderizar el `TelemetryIndicator` y un botón de toggle.
- **FR-006**: El botón DEBE alternar el estado entre `'ready'` y `'offline'` al hacer clic.
- **FR-007**: El botón DEBE ser accesible (focus visible, teclado navigation, aria-label).

### Key Entities

- **TelemetryIndicator**: Componente visual que muestra el estado del sistema. Props: `status: 'ready' | 'offline'`. Renderiza círculo + texto según estado.
- **TelemetryToggle**: Componente contenedor con estado. Maneja el estado local y renderiza `TelemetryIndicator` + botón de control.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El indicador cambia visualmente al hacer clic en el botón.
- **SC-002**: El estado se alterna correctamente entre Ready y Offline.
- **SC-003**: El botón es accesible por teclado (Tab + Enter).
- **SC-004**: El componente pasa el type-check de TypeScript sin errores.
- **SC-005**: El build de Next.js (`next build`) completa sin errores.

## Clarifications

### Session 2026-09-03

- Q: ¿Qué estados debe soportar el indicador? → A: Binario (Ready / Offline)
- Q: ¿Dónde se ubica el botón de control? → A: Junto al indicador en el header
- Q: ¿El botón es para demo o simular telemetría real? → A: Demo visual (toggle manual)