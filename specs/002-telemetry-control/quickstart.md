# Quickstart: Telemetry Control Toggle

**Feature**: 002-telemetry-control | **Date**: 2026-09-03

## Verificación rápida

### 1. Dev server

```bash
npm run dev
```

Abrir `http://localhost:3000`. Verificar:
- [ ] Header superior visible con indicador y botón
- [ ] Círculo verde neón visible con texto "System Ready"
- [ ] Botón "Go Offline" visible junto al indicador
- [ ] Animación de pulso activa en estado ready
- [ ] Al hacer clic en el botón, cambia a gris con texto "Offline"
- [ ] Al hacer clic nuevamente, vuelve a verde con "System Ready"
- [ ] Verificar en dark mode (toggle de sistema o DevTools)

### 2. Type check

```bash
npx tsc --noEmit
```

- [ ] Sin errores de TypeScript

### 3. Production build

```bash
npm run build
```

- [ ] Build completa sin errores
- [ ] TelemetryToggle marcado como Client Component

### 4. Accesibilidad

- [ ] Navegar con Tab hasta el botón
- [ ] Focus visible en el botón
- [ ] Enter o Space activa el toggle

## Escenarios de integración

### Escenario 1: Toggle de Ready a Offline
**Given** el indicador en estado "Ready"
**When** el usuario hace clic en "Go Offline"
**Then** el círculo cambia a gris, el texto a "Offline", y la animación se detiene

### Escenario 2: Toggle de Offline a Ready
**Given** el indicador en estado "Offline"
**When** el usuario hace clic en "Go Ready"
**Then** el círculo cambia a verde neón, el texto a "System Ready", y la animación de pulso se activa

### Escenario 3: Navegación por teclado
**Given** el usuario navegando con Tab
**When** el botón tiene focus
**Then** se ve un outline visible
**And** al presionar Enter, el estado se alterna

### Escenario 4: Responsive en mobile
**Given** un viewport pequeño (< 640px)
**When** se renderiza el header
**Then** el indicador y botón se muestran correctamente sin overflow