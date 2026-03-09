# Tasks: Telemetry Control Toggle

**Feature**: 002-telemetry-control | **Date**: 2026-09-03

## Implementation Checklist

### Phase 1: Setup
- [ ] Crear rama `002-telemetry-control` (opcional)
- [ ] Revisar spec completa antes de implementar

### Phase 2: Modificar TelemetryIndicator
- [ ] Añadir tipo `TelemetryStatus` en el componente
- [ ] Añadir prop `status` al componente
- [ ] Implementar lógica condicional de color y texto según estado
- [ ] Aplicar animación solo cuando `status === 'ready'`

### Phase 3: Crear TelemetryToggle
- [ ] Crear archivo `src/app/components/TelemetryToggle.tsx`
- [ ] Añadir directive `"use client"`
- [ ] Implementar `useState` con tipo `TelemetryStatus`
- [ ] Crear handler `toggleStatus`
- [ ] Renderizar `TelemetryIndicator` con prop de estado
- [ ] Añadir botón con `aria-label` y `aria-pressed`
- [ ] Implementar texto dinámico del botón

### Phase 4: Integración
- [ ] Modificar `layout.tsx` para usar `TelemetryToggle`
- [ ] Eliminar import directo de `TelemetryIndicator` en layout
- [ ] Verificar que el layout sigue siendo Server Component

### Phase 5: Validación
- [ ] Ejecutar `npx tsc --noEmit` sin errores
- [ ] Ejecutar `npm run build` sin errores
- [ ] Ejecutar `npm run dev` y verificar manualmente
- [ ] Verificar accesibilidad con teclado

### Phase 6: Commit
- [ ] Revisar cambios con `git diff`
- [ ] Commit con mensaje descriptivo

## Archivos afectados

| Archivo | Acción | Descripción |
|---------|--------|-------------|
| `src/app/components/TelemetryIndicator.tsx` | MODIFICAR | Añadir prop `status` |
| `src/app/components/TelemetryToggle.tsx` | CREAR | Nuevo componente client |
| `src/app/layout.tsx` | MODIFICAR | Usar TelemetryToggle |

## Notas

- Seguir constitution.md: código puro, inmutable, type-safe
- React Compiler habilitado: evitar patrones no compilables
- Accesibilidad: focus visible, aria attributes, keyboard navigation