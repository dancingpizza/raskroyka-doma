# OSB WebGL Visualization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local React + Vite + TypeScript app that visualizes OSB purchase totals, sheet cutting, and Three.js/WebGL placement by room.

**Architecture:** Static typed data feeds pure calculation/geometry helpers, React UI components, and one Three.js viewer. The app is local-only and stores all dimensions in millimeters until the render layer converts them to meters.

**Tech Stack:** React, Vite, TypeScript, Three.js, Vitest, Playwright for rendered QA, CSS modules via global `src/styles.css`.

---

## File Structure

- Create `package.json`: scripts and dependencies.
- Create `index.html`: Vite HTML entry.
- Create `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`: TypeScript/Vite configuration.
- Create `src/main.tsx`: React mount entry.
- Create `src/components/App.tsx`: app state and composition.
- Create `src/components/PurchaseDashboard.tsx`: purchase totals and room cost display.
- Create `src/components/RoomControls.tsx`: room/surface controls.
- Create `src/components/CutBoard.tsx`: 2D cutting sheet visualization.
- Create `src/components/Legend.tsx`: sheet/piece legend.
- Create `src/components/ThreeRoomViewer.tsx`: Three.js WebGL viewer.
- Create `src/data/osbProject.ts`: typed project data.
- Create `src/domain/osbCalculations.ts`: totals and filtering helpers.
- Create `src/domain/geometry.ts`: Three.js coordinate conversion helpers.
- Create `src/types.ts`: shared TypeScript types.
- Create `src/styles.css`: complete app styling and responsive rules.
- Create `tests/osbCalculations.test.ts`: data/calculation tests.
- Create `tests/geometry.test.ts`: geometry tests.
- Update `docs/checkpoints/osb-webgl-visualization-progress.md`: task status and verification evidence.

## Task 1: Scaffold App and Dependencies

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`
- Create: `src/components/App.tsx`
- Create: `src/styles.css`

- [x] **Step 1: Create failing smoke test placeholder**

Create `tests/osbCalculations.test.ts` with a test importing `getProjectTotals` from `src/domain/osbCalculations.ts`. The test should fail because the helper does not exist yet.

- [x] **Step 2: Run red test**

Run: `pnpm test -- --run tests/osbCalculations.test.ts`

Expected: FAIL because `src/domain/osbCalculations.ts` is missing.

- [x] **Step 3: Add package and Vite scaffold**

Add React/Vite/TypeScript configuration and a minimal app shell that can mount.

- [x] **Step 4: Install dependencies**

Run: `pnpm install`

Expected: dependencies install and `pnpm-lock.yaml` is created.

## Task 2: Add Typed OSB Data and Calculation Tests

**Files:**
- Create: `src/types.ts`
- Create: `src/data/osbProject.ts`
- Create: `src/domain/osbCalculations.ts`
- Modify: `tests/osbCalculations.test.ts`

- [x] **Step 1: Write failing total tests**

Test that global totals are exactly 9 sheets of 11 mm, 46 sheets of 8 mm, 55 sheets total, and 40,232 RUB.

- [x] **Step 2: Run red tests**

Run: `pnpm test -- --run tests/osbCalculations.test.ts`

Expected: FAIL until data and calculations are implemented.

- [x] **Step 3: Implement typed source data and totals**

Add material, room, sheet, cut piece, placement, and note data from the specification.

- [x] **Step 4: Run green tests**

Run: `pnpm test -- --run tests/osbCalculations.test.ts`

Expected: PASS.

## Task 3: Add Geometry Conversion

**Files:**
- Create: `src/domain/geometry.ts`
- Create: `tests/geometry.test.ts`

- [x] **Step 1: Write failing geometry tests**

Test that floor pieces convert millimeters to centered meters and wall pieces keep the expected length/height.

- [x] **Step 2: Run red tests**

Run: `pnpm test -- --run tests/geometry.test.ts`

Expected: FAIL until `geometry.ts` exists.

- [x] **Step 3: Implement geometry helpers**

Add deterministic helpers for floor, ceiling, and wall render descriptors.

- [x] **Step 4: Run green tests**

Run: `pnpm test -- --run tests/geometry.test.ts`

Expected: PASS.

## Task 4: Build Core UI

**Files:**
- Modify: `src/components/App.tsx`
- Create: `src/components/PurchaseDashboard.tsx`
- Create: `src/components/RoomControls.tsx`
- Create: `src/components/CutBoard.tsx`
- Create: `src/components/Legend.tsx`
- Modify: `src/styles.css`

- [x] **Step 1: Implement room and surface state**

The default selected room is `corridor`. Room and surface controls update visible summaries and piece lists.

- [x] **Step 2: Implement purchase dashboard**

Show global purchase totals, room totals, screw guidance, and notes.

- [x] **Step 3: Implement 2D cut board**

Render each source sheet as a scaled board with colored pieces, dimensions, and offcuts.

- [x] **Step 4: Implement legend and selected piece detail**

Hovering/clicking 2D pieces updates the selected piece detail.

## Task 5: Build Three.js/WebGL Viewer

**Files:**
- Create: `src/components/ThreeRoomViewer.tsx`
- Modify: `src/components/App.tsx`
- Modify: `src/styles.css`

- [x] **Step 1: Create Three.js scene lifecycle**

Initialize renderer, camera, scene, lights, orbit controls, resize handling, and cleanup.

- [x] **Step 2: Render room pieces**

Render floor, ceiling, and wall pieces as colored panels using geometry descriptors.

- [x] **Step 3: Add labels, outlines, and picking**

Add sheet labels, room outlines, raycaster hover/click selection, and highlight material.

- [x] **Step 4: Add camera reset**

Expose a reset button that restores the default camera position for the selected room.

## Task 6: Polish, Responsive Layout, and Verification

**Files:**
- Modify: `src/styles.css`
- Modify: `docs/checkpoints/osb-webgl-visualization-progress.md`

- [x] **Step 1: Run full automated checks**

Run: `pnpm test -- --run`

Expected: PASS.

Run: `pnpm build`

Expected: PASS.

- [x] **Step 2: Start local dev server**

Run: `pnpm dev -- --host 127.0.0.1`

Expected: app available at a local URL.

- [x] **Step 3: Perform rendered QA**

Use Browser plugin if available; otherwise use Playwright. Verify desktop and mobile viewports, no blank screen, no framework overlay, no relevant console errors, WebGL canvas has nonblank pixels, and room/surface interactions update the UI.

- [x] **Step 4: Update checkpoints**

Record verification commands, screenshots, any remaining limitations, and final status in `docs/checkpoints/osb-webgl-visualization-progress.md`.

## Plan Self-Review

- Spec coverage: covered by tasks 1-6. Purchase totals, room selection, 2D cuts, Three.js 3D placement, tests, and rendered QA all have explicit tasks.
- Placeholder scan: passed. No implementation step depends on unresolved placeholder text.
- Type consistency: passed. Core names are stable: `Material`, `Room`, `SourceSheet`, `CutPiece`, `Placement`, `getProjectTotals`, and geometry render descriptors.
- Scope check: passed. The plan implements one local app and does not add supplier checkout, optimization, backend, or structural validation.
