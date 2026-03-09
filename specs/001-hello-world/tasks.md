# Tasks: Hello World Telemetry

**Input**: Design documents from `/specs/001-hello-world/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, quickstart.md ✓

**Tests**: Not requested in spec — test tasks omitted.

**Organization**: Single user story (P1), organized in 4 phases.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ensure project structure is ready for component development

- [X] T001 Create project structure per implementation plan

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: CSS animation infrastructure that must exist before the component

- [X] T002 Add pulse/glow `@keyframes` animation and Tailwind utility class `animate-neon-pulse` in `src/app/globals.css`

**Checkpoint**: Animation infrastructure ready — component development can begin

---

## Phase 3: User Story 1 - Visualizar estado del sistema (Priority: P1) 🎯 MVP

**Goal**: El usuario ve en el header superior un círculo verde neón pulsante con el texto "System Ready"

**Independent Test**: Abrir `http://localhost:3000`, verificar visualmente header con indicador verde + texto + pulso en light y dark mode

### Implementation for User Story 1

- [X] T003 [US1] Create `TelemetryIndicator` React Server Component with TypeScript interface in `src/app/components/TelemetryIndicator.tsx`
- [X] T004 [US1] Integrate `TelemetryIndicator` inside a `<header>` element in `src/app/layout.tsx`

**Checkpoint**: User Story 1 fully functional — indicator visible in header with pulsing green neon circle and "System Ready" text

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Validation and build verification

- [X] T005 [P] Verify TypeScript type-check passes with `npx tsc --noEmit`
- [X] T006 [P] Verify production build succeeds with `npm run build`
- [X] T007 Run `quickstart.md` visual validation (dev server, light/dark mode check)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — create directory
- **Foundational (Phase 2)**: Depends on Phase 1 — CSS animation must exist before component
- **User Story 1 (Phase 3)**: Depends on Phase 2 — component uses animation class
- **Polish (Phase 4)**: Depends on Phase 3 — validates the implemented feature

### Within User Story 1

```text
T001 (dir) → T002 (CSS) → T003 (component) → T004 (integration) → T005/T006/T007 (validation)
```

### Parallel Opportunities

- T005 and T006 can run in parallel (different validation tools)
- T003 and T002 could theoretically be parallel but T003 depends on the CSS class from T002

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001)
2. Complete Phase 2: Foundational (T002)
3. Complete Phase 3: User Story 1 (T003, T004)
4. **STOP and VALIDATE**: Visual check + build verification (T005–T007)

### Incremental Delivery

This feature is a single-story MVP. After T004, the feature is complete and demonstrable.

---

## Notes

- [P] tasks = different files, no dependencies
- [US1] = maps to "User Story 1 - Visualizar estado del sistema"
- Component MUST be a React Server Component (no `"use client"`)
- CSS animation uses `@keyframes` in `globals.css` (not JS-based animation)
- Color: `#39FF14` (neon green) with `box-shadow` glow
- Commit after each task or logical group
