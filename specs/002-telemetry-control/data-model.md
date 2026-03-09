# Data Model: Telemetry Control Toggle

**Feature**: 002-telemetry-control | **Date**: 2026-09-03

## Types

### `TelemetryStatus`

```typescript
type TelemetryStatus = 'ready' | 'offline';
```

Union type para los estados del indicador de telemetría.

| Valor | Descripción | Color | Animación |
|-------|-------------|-------|-----------|
| `'ready'` | Sistema funcionando | Verde neón (`#39FF14`) | Pulso activo |
| `'offline'` | Sistema desconectado | Gris (`#6B7280`) | Sin animación |

---

### `TelemetryIndicatorProps`

```typescript
interface TelemetryIndicatorProps {
  status: TelemetryStatus;
}
```

Props para el componente `TelemetryIndicator`.

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `status` | `TelemetryStatus` | Sí | — | Estado actual del sistema |

---

## Constants

### `TELEMETRY_CONFIG`

```typescript
const TELEMETRY_CONFIG = {
  status: {
    ready: {
      label: 'System Ready',
      color: 'bg-neon-green',
      animate: true,
    },
    offline: {
      label: 'Offline',
      color: 'bg-gray-500',
      animate: false,
    },
  },
} as const;
```

Configuración centralizada para los estados de telemetría.

---

## Component Interfaces

### `TelemetryToggle` (Client Component)

Estado interno:

```typescript
const [status, setStatus] = useState<TelemetryStatus>('ready');
```

Handler:

```typescript
const toggleStatus = () => {
  setStatus(prev => prev === 'ready' ? 'offline' : 'ready');
};
```

---

## CSS Custom Properties (Tailwind)

| Variable | Valor | Uso |
|----------|-------|-----|
| `--color-neon-green` | `#39FF14` | Círculo en estado ready |
| N/A | `gray-500` (`#6B7280`) | Círculo en estado offline |

La animación `neon-pulse` está definida en `globals.css` y solo aplica al estado ready.