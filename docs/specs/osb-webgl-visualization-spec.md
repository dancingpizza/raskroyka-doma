# OSB WebGL Visualization Specification

Date: 2026-07-02
Status: self-reviewed and accepted for implementation

## Goal

Build a modern local web app that turns the OSB purchase and cutting notes into a clear buying, cutting, and 3D placement visualization for the house interior. The app must help answer two questions:

1. What must be bought, in what quantity, at what price, and for which room/surface.
2. How each OSB sheet is cut and where each resulting piece is placed on each room's floor, ceiling, or walls.

## Source Inputs

- Text requirement: `/Users/sasha/.codex/attachments/e2fcdcbe-6c5b-4318-aca6-28ab64155bc6/pasted-text-1.txt`
- Existing corridor SVG reference: `/Users/sasha/Downloads/g_room_raskroy_fixed.svg`
- Existing second-floor SVG reference: `/Users/sasha/Downloads/second_floor_layout.svg`

The app uses the pasted text as the authoritative material/cut data. The SVGs are visual references for layout style and dimensional interpretation.

## Required Scope

- Local frontend app in the workspace.
- WebGL 3D view implemented with Three.js.
- Room selector for:
  - `Кинозал`
  - `Г-образный коридор`
  - `Второй этаж`
- Surface filtering where applicable:
  - floor
  - ceiling
  - walls
  - combined room view
- Purchase dashboard with totals:
  - OSB-3 Ultralam 11 mm, article `18693677`, 2500x1250 mm, 872 RUB each, 9 sheets, 7,848 RUB.
  - OSB-3 Ultralam 8 mm, article `18693669`, 2500x1250 mm, 704 RUB each, 46 sheets, 32,384 RUB.
  - Total: 55 sheets, 40,232 RUB.
- Screw guidance:
  - floors: approximately 1,200-1,500 wood screws, 4x35 or 4.2x35 mm.
  - walls/ceilings: approximately 2,000 wood screws, 3.5x30, 4x30, or 4x35 mm.
  - practical total: approximately 3,000-3,500 screws.
- 2D cutting boards showing each purchased sheet and the pieces cut from it.
- 3D placement showing each placed OSB piece as a separate colored panel.
- A legend mapping sheet IDs to colors, dimensions, and destination.

## Room Data

### Cinema Room, First Floor

- Room size: 2540 x 3960 mm.
- Required surface: floor only.
- Material: OSB-3 Ultralam 11 mm.
- Quantity: 4 sheets, 3,488 RUB.
- Floor placement:
  - 2500x1250 mm
  - 2500x1250 mm
  - 2500x1250 mm
  - 2500x210 mm cut to place.
- Gaps noted in UI: 10 mm from walls, 2-3 mm between sheets.

### L-Shaped Corridor, First Floor

- Lower part: 5900 x 1700 mm.
- Right part: 1500 x 2900 mm.
- Wall height: approximately 2350 mm.
- Floor area: 14.38 m2.
- Ceiling area: 14.38 m2.
- Red-wall area: 13.7 linear m x 2.35 m = 32.20 m2 without openings.
- Materials:
  - floor: 5 sheets of 11 mm OSB, 4,360 RUB.
  - ceiling: 5 sheets of 8 mm OSB, 3,520 RUB.
  - red walls: 11 sheets of 8 mm OSB, 7,744 RUB.
- Floor and ceiling placement:
  - 2500x1250
  - 2500x1250
  - 900x1250
  - 2500x450
  - 2500x450
  - 900x450
  - 1250x2500 rotated piece for the right part
  - 250x2500 strip
  - 1500x400 top infill
- Wall sequence by red perimeter:
  - A: 5900 mm as 1250 + 1250 + 1250 + 1250 + 900
  - B: 4600 mm as 350 + 1250 + 1250 + 1250 + 500
  - C: 1500 mm as 750 + 750
  - D: 1700 mm as 500 + 1200
- Ceiling note shown in UI: 8 mm OSB needs a solid batten grid, preferably around 400 mm spacing.

### Second Floor

- Room size: 5750 x 3500 mm.
- Wall height: approximately 2000 mm.
- Required surfaces: floor, ceiling, walls.
- Material: OSB-3 Ultralam 8 mm.
- Quantity: 30 sheets, 21,120 RUB:
  - floor: 7 sheets.
  - ceiling: 7 sheets.
  - walls: 15 sheets.
  - reserve: 1 sheet.
- Floor and ceiling layout:
  - Room length: 2500 + 2500 + 750 = 5750 mm.
  - Room width: 1250 + 1250 + 1000 = 3500 mm.
  - Pieces:
    - F1-F4: full 2500x1250 mm.
    - F5-F6: cut to 2500x1000 mm, leaving 2500x250 mm offcuts.
    - F7: 750x1250 + 750x1250 + 750x1000, leaving about 750x250 mm.
- Wall sequence:
  - A: 5750 mm as W1 1250 + W2 1250 + W3 1250 + W4 1250 + W5 750.
  - B: 3500 mm as W5 500 + W6 1250 + W7 1250 + W8 500.
  - C: 5750 mm as W8 750 + W9 1250 + W10 1250 + W11 1250 + W12 1250.
  - D: 3500 mm as W13 1250 + W14 1250 + W15 1000.
- Wall cutting:
  - W1, W2, W3, W4, W6, W7, W9, W10, W11, W12, W13, W14: cut height from 2500 to 2000 mm.
  - W5: 2000x750 and 2000x500.
  - W8: 2000x500 and 2000x750.
  - W15: 2000x1000 with 250 mm width offcut.

## Visual Direction

The interface should feel like a precise modern workshop atlas: technical, clean, visually rich, and useful for buying/building decisions. It must avoid a generic landing page. The first screen is the actual app: purchase totals, room selector, cut board, and 3D viewer.

Design rules:

- Use a restrained light drafting surface with strong black/graphite typography, crisp borders, and a few high-energy accents.
- Use sheet colors as functional signals, not decoration.
- Keep panels dense enough for repeated work, but not cramped.
- Use icons for concrete actions and navigation where available.
- Do not hide the real data behind marketing copy.
- The 3D viewer must be large, immediately visible, and interactive.

## Interactions

- Selecting a room updates:
  - room summary.
  - material totals for that room.
  - 2D cutting sheet board.
  - 3D scene.
  - legend and selected piece details.
- Selecting a surface filter updates visible 3D panels and 2D grouped data.
- Clicking or hovering a sheet/piece highlights matching pieces across the 2D board, legend, and 3D scene.
- The 3D view supports orbit, pan, zoom, and reset camera.
- The UI must work on desktop and a mobile-sized viewport; mobile may stack panels vertically.

## Non-Goals

- No automatic optimization of new cutting plans.
- No real supplier checkout integration.
- No structural engineering validation.
- No door/window opening subtraction beyond showing notes that openings are cut after wall marking.
- No exact saw kerf compensation; UI states that dimensions exclude saw kerf and final mounting gaps.

## Acceptance Criteria

- The app builds without TypeScript errors.
- Data totals match the source text:
  - 9 sheets of 11 mm OSB.
  - 46 sheets of 8 mm OSB.
  - 55 sheets total.
  - 40,232 RUB total.
- Each room can be selected.
- Each relevant surface can be filtered.
- 3D is WebGL/Three.js, nonblank, and shows colored OSB panels.
- Each visible panel has a sheet identifier and dimensions available in the UI.
- 2D cut boards show how source sheets are split into pieces.
- The implementation includes automated tests for material totals and key placement coverage.
- The final verification includes build/test results and rendered screenshots.

## Self-Review

- Placeholder scan: passed. No unresolved placeholder markers remain.
- Consistency check: passed. The purchase totals, room quantities, and surface scope match the pasted source text.
- Scope check: passed. This is one frontend application with one data model and one Three.js visualization surface.
- Ambiguity resolution: passed. The corridor 3D red-wall perimeter is modeled as the four red wall runs A-D from the source text; non-red black/internal edges from the reference SVG are not treated as OSB wall surfaces.
