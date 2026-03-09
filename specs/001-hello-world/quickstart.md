# Quickstart: Hello World Telemetry

**Feature**: 001-hello-world | **Date**: 2026-03-09

## Verificación rápida

### 1. Dev server

```bash
npm run dev
```

Abrir `http://localhost:3000`. Verificar:
- [ ] Header superior visible con indicador
- [ ] Círculo verde neón visible
- [ ] Texto "System Ready" al lado del círculo
- [ ] Animación de pulso/glow activa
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
- [ ] El componente se renderiza como Server Component (sin bundle de cliente)

## Escenarios de integración

### Escenario 1: Render en light mode
**Given** el navegador con `prefers-color-scheme: light`
**When** se carga la página principal
**Then** el header muestra el indicador con círculo verde neón visible sobre fondo claro

### Escenario 2: Render en dark mode
**Given** el navegador con `prefers-color-scheme: dark`
**When** se carga la página principal
**Then** el header muestra el indicador con círculo verde neón visible sobre fondo oscuro, con glow visible

### Escenario 3: Componente estático
**Given** el componente `TelemetryIndicator` sin props
**When** se renderiza
**Then** muestra "System Ready" con círculo verde pulsante sin errores
