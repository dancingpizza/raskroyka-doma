# OSB WebGL Visualization Architecture

Date: 2026-07-02
Status: implementation architecture

## System Shape

This project is a local React + Vite + TypeScript app. It has three layers:

1. Data layer: static, typed OSB materials, sheets, cut pieces, room surfaces, and placement definitions.
2. Domain layer: pure functions for totals, filtering, validation, labels, colors, and geometry conversion.
3. UI/rendering layer: React components for the purchase dashboard, 2D cut boards, room controls, and a Three.js WebGL viewer.

The app is deliberately local-first. There is no backend, database, auth, or network dependency at runtime after packages are installed.

## Planned File Ownership

- `src/data/osbProject.ts`
  - Owns the authoritative structured project data derived from the source text.
  - Contains materials, rooms, surfaces, source sheets, cut pieces, placements, and notes.
- `src/domain/osbCalculations.ts`
  - Owns pure calculations: totals, room summaries, surface filters, piece lookup, and coverage validation.
  - Covered by unit tests.
- `src/domain/geometry.ts`
  - Converts millimeter room/piece data into Three.js-friendly meter coordinates.
  - Keeps geometry math outside React components.
- `src/components/App.tsx`
  - Composes the application shell and owns selected room/surface/piece state.
- `src/components/PurchaseDashboard.tsx`
  - Shows global and room-level buying data.
- `src/components/RoomControls.tsx`
  - Shows room and surface selection controls.
- `src/components/CutBoard.tsx`
  - Shows each source sheet as a scaled 2D cutting board with colored pieces.
- `src/components/ThreeRoomViewer.tsx`
  - Owns WebGL canvas lifecycle, Three.js scene, camera, orbit controls, lights, panel meshes, labels, hit testing, and resize handling.
- `src/components/Legend.tsx`
  - Maps sheet IDs/colors to dimensions and destinations.
- `src/styles.css`
  - Owns design tokens, layout, responsive rules, and component styling.
- `tests/osbCalculations.test.ts`
  - Verifies material totals, room quantities, and key cut coverage.
- `tests/geometry.test.ts`
  - Verifies deterministic geometry conversion for floor and wall pieces.

## Data Model

Core entities:

- `Material`: article, name, thickness, size, unit price.
- `Room`: dimensions, surfaces, notes, sheets, and placements.
- `SourceSheet`: one purchased sheet or repeated cutting template with material reference, label, color, and cut pieces.
- `CutPiece`: width, height/depth, destination surface, optional offcut flag.
- `Placement`: where a cut piece appears in the room model:
  - floor/ceiling placement uses x/z coordinates and piece width/depth.
  - wall placement uses wall run, offset, length, height, and orientation.
- `WallRun`: named wall segment with start/end coordinates and height.

All dimensions in source data stay in millimeters. The Three.js layer converts to meters for rendering.

## 3D Rendering Approach

Three.js renders a scene per selected room:

- Floor and ceiling pieces are `PlaneGeometry` meshes lying on horizontal room planes.
- Wall pieces are `PlaneGeometry` meshes standing vertically along `WallRun` segments.
- Each piece uses the color of its source sheet.
- Wireframe outlines show the room/surface boundaries.
- Text labels are generated as small canvas textures on `Sprite` objects.
- `OrbitControls` provides rotate, pan, and zoom.
- Pointer picking uses a `Raycaster` so hovering/clicking can highlight the matching 2D/legend entry.

The corridor is an L-shaped room for floor/ceiling placement. Its red wall visualization follows the four wall runs from the spec: A 5900, B 4600, C 1500, D 1700.

## UI Flow

1. App loads with `Г-образный коридор` selected because it has floor, ceiling, and wall examples.
2. The user switches rooms from the top room controls.
3. The surface filter narrows 3D and 2D displays.
4. Hovering/clicking a piece updates selected details.
5. The purchase dashboard remains visible so the user can always connect a panel to buying quantities.

## Testing Strategy

- Unit tests cover pure data and geometry. These tests do not need a browser or WebGL.
- Build verification catches TypeScript, React, and Three.js import errors.
- Render verification uses a local Vite server and Playwright screenshots if the Browser plugin is unavailable.
- Visual QA checks desktop and mobile-sized viewports, app not blank, no framework overlay, console health, WebGL canvas pixels, and at least one room/surface interaction.

## Context Recovery Rules

After context compaction or restart, read these files in order:

1. `docs/specs/osb-webgl-visualization-spec.md`
2. `docs/architecture/osb-webgl-visualization-architecture.md`
3. `docs/plans/osb-webgl-visualization-plan.md`
4. `docs/checkpoints/osb-webgl-visualization-progress.md`

Then inspect `git status --short`, run the latest verification command from the checkpoint file, and continue from the first unchecked plan item.
