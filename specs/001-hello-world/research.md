# Research: Hello World Telemetry

**Feature**: 001-hello-world | **Date**: 2026-03-09

## R1: React Server Component con animación CSS

**Decision**: El `TelemetryIndicator` será un React Server Component que usa animaciones CSS puras (keyframes) en lugar de animaciones basadas en JavaScript.

**Rationale**: React Server Components no soportan hooks como `useEffect` o `useState`, por lo que las animaciones deben ser declarativas via CSS. Las CSS animations con `@keyframes` funcionan correctamente en Server Components ya que se resuelven en el navegador sin necesidad de JavaScript del lado del cliente. Esto además es compatible con el React Compiler.

**Alternatives considered**:
- Client Component con `framer-motion` → Rechazado: agrega dependencia innecesaria y requiere `"use client"`, violando la preferencia de Server Components
- CSS Modules → Rechazado: Tailwind CSS ya está configurado y es el estándar del proyecto

## R2: Implementación del efecto pulso/glow con Tailwind CSS 4

**Decision**: Usar una combinación de `@keyframes` personalizado en `globals.css` con clases de Tailwind para el layout. El efecto glow se logra con `box-shadow` animado.

**Rationale**: Tailwind CSS 4 soporta `@theme` y `@keyframes` nativamente. El efecto pulso se implementa como una animación de `box-shadow` y `opacity` del propio indicador, sin necesidad de pseudo-elementos.

**Alternatives considered**:
- Tailwind `animate-pulse` built-in → Rechazado: el efecto de pulse nativo de Tailwind es una animación de opacidad genérica, no un glow neón específico
- Plugin de Tailwind custom → Rechazado: excesivo para un solo keyframe

## R3: Ubicación del componente en el layout

**Decision**: Integrar el `TelemetryIndicator` dentro de un `<header>` semántico en `layout.tsx`, posicionado como un flex container con el indicador alineado a la derecha (o centrado).

**Rationale**: Usar `layout.tsx` en lugar de `page.tsx` asegura que el indicador sea visible en todas las páginas futuras de la aplicación. El header semántico mejora la accesibilidad y el SEO.

**Alternatives considered**:
- Integrar en `page.tsx` → Rechazado: solo visible en la home, no escalable
- Crear un componente `Header` separado → Considerado para futuro, pero para el MVP se integra directamente en `layout.tsx`

## R4: Color verde neón y visibilidad en dark/light mode

**Decision**: Usar `#39FF14` como color primario del indicador. El verde neón tiene suficiente contraste tanto en fondos claros como oscuros de forma inherente. El glow (box-shadow) se adapta con opacidad.

**Rationale**: `#39FF14` es el verde neón estándar en interfaces de simulación/telemetría. Su luminosidad alta (>90%) garantiza visibilidad en ambos modos sin necesidad de alternar colores por theme.

**Alternatives considered**:
- Variar el color por theme (claro=verde oscuro, oscuro=verde neón) → Rechazado: rompe la consistencia visual del indicador de estado
