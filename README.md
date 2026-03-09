# mi-app-sdd

Aplicación de demostración para **Spec-Driven Development (SDD)** con Next.js.

## Estado Actual

### Features Implementados

| ID | Feature | Descripción | Estado |
|----|---------|-------------|--------|
| 001 | Hello World | Indicador de telemetría visual con estado "System Ready" | ✅ Completado |
| 002 | Telemetry Control | Toggle interactivo para alternar estados Ready/Offline | ✅ Completado |

### Componentes

- **`TelemetryIndicator`** - Indicador visual que muestra el estado del sistema:
  - Verde neón pulsante cuando está "Ready"
  - Gris estático cuando está "Offline"

- **`TelemetryToggle`** - Control interactivo con botón para alternar estados

### Stack Técnico

- **Framework**: Next.js 16.1.6 (App Router)
- **React**: 19.2.3
- **Estilos**: Tailwind CSS 4
- **Tipado**: TypeScript 5.x
- **Font**: Geist (Vercel)

## Getting Started

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Estructura del Proyecto

```
mi-app-sdd/
├── constitution.md          # Principios de governance (SDD)
├── specs/                   # Especificaciones de features
│   ├── 001-hello-world/
│   └── 002-telemetry-control/
└── src/app/
    ├── components/
    │   ├── TelemetryIndicator.tsx
    │   └── TelemetryToggle.tsx
    ├── globals.css
    ├── layout.tsx
    └── page.tsx
```

## Spec-Driven Development

Este proyecto sigue la metodología SDD:

1. **Spec-First**: Cada feature comienza con una especificación en `specs/`
2. **Constitution**: Los principios de governance están en `constitution.md`
3. **Documentación**: Cada feature incluye:
   - `spec.md` - Requerimientos
   - `plan.md` - Plan de implementación
   - `research.md` - Decisiones técnicas
   - `data-model.md` - Tipos y estructuras
   - `quickstart.md` - Guía de verificación
   - `tasks.md` - Checklist de implementación

## Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Build producción
npm run start    # Servidor producción
npm run lint     # Linting
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

---

Desarrollado con Spec-Driven Development.