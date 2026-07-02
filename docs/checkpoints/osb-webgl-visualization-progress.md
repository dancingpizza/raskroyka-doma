# OSB WebGL Visualization Progress

Date: 2026-07-02
Branch: `codex/osb-webgl-visualization`
Current phase: implementation complete, final verification recorded

## Context Restore Checklist

After context compaction, read:

1. `docs/specs/osb-webgl-visualization-spec.md`
2. `docs/architecture/osb-webgl-visualization-architecture.md`
3. `docs/plans/osb-webgl-visualization-plan.md`
4. this file

Then run:

```bash
git status --short
```

Continue from the first unchecked item in the checkpoint list below.

## Checkpoints

- [x] Read pasted source text.
- [x] Read corridor SVG reference.
- [x] Read second-floor SVG reference.
- [x] Confirm workspace started empty except `.git`.
- [x] Create implementation branch `codex/osb-webgl-visualization`.
- [x] Create self-reviewed specification.
- [x] Create architecture documentation.
- [x] Create self-reviewed implementation plan.
- [x] Generate or capture visual design reference.
- [x] Scaffold React/Vite/TypeScript app.
- [x] Install dependencies.
- [x] Implement typed OSB data.
- [x] Add and pass calculation tests.
- [x] Add and pass geometry tests.
- [x] Build purchase and cutting UI.
- [x] Build Three.js/WebGL room viewer.
- [x] Verify responsive rendered UI.
- [x] Run final tests and build.
- [x] Record final URL, screenshots, and residual risks.

## Verification Log

- `git status --short`: clean before creating project files.
- `git switch -c codex/osb-webgl-visualization`: required escalated Git write because `.git` is read-only inside the sandbox; branch creation succeeded.
- Visual reference generated with built-in Image Gen and copied to `docs/assets/osb-visualization-reference.png`. It is a composition/style reference only; source text remains authoritative for all quantities and prices.
- `env CI=true pnpm install`: passed after approving the required `esbuild` build script.
- `env CI=true pnpm test -- --run tests/osbCalculations.test.ts`: passed, 2 tests.
- `env CI=true pnpm test -- --run tests/geometry.test.ts`: passed, 5 tests across calculation and geometry suites.
- `env CI=true pnpm test -- --run`: passed, 5 tests.
- `env CI=true pnpm build`: passed after TypeScript build pipeline was simplified to `tsc -p tsconfig.json --noEmit && vite build`.
- Local dev server: `http://127.0.0.1:5173/`.
- Final server check: `curl -I http://127.0.0.1:5173/` returned `HTTP/1.1 200 OK` when run with the same local-network permissions as the dev server.
- Browser rendered QA desktop:
  - URL/title: `http://127.0.0.1:5173/`, title `Раскрой OSB`.
  - DOM contains expected content: `Раскрой OSB`, `Г-образный коридор`, `55 листов`, `40 232`.
  - Console warnings/errors: 0.
  - Screenshot pixel check: 1280x720, 14,400 sampled pixels, 5,378 non-light samples, 128 color buckets.
  - Screenshot saved outside repo: `/private/tmp/osb-desktop-qa.jpg`.
- Browser interaction QA:
  - Clicked room `secondFloor`.
  - Clicked surface `walls`.
  - Clicked piece `sw-5-a`.
  - DOM evidence found: `Второй этаж`, `W5`, `2000x750`, `Стена A`, `ОСП-3 Ultralam 8 мм`.
  - Console warnings/errors after interaction: 0.
- Browser mobile QA:
  - Temporary viewport: 390x844, then reset.
  - DOM contains expected content.
  - Console warnings/errors: 0.
  - Screenshot pixel check: 390x844, 9,165 sampled pixels, 1,878 non-light samples, 40 color buckets.
  - Screenshot saved outside repo: `/private/tmp/osb-mobile-qa.jpg`.

## Residual Risks

- The generated design reference contains incorrect illustrative quantities, so it is stored only as a style/composition reference. The implemented app uses the source text and spec values.
- Vite reports a non-blocking chunk-size warning because Three.js and icon modules are bundled into one app chunk.
- Door/window openings are not subtracted; the UI follows the source note that openings are cut after marking on the wall.

## GitHub Pages

- Added `.github/workflows/deploy-pages.yml` to test, build, upload `dist`, and deploy through GitHub Actions Pages.
- Set Vite `base` to `/raskroyka-doma/` for the repository Pages URL.
- Local verification after Pages config:
  - `env CI=true pnpm test -- --run`: passed, 5 tests.
  - `env CI=true pnpm build`: passed with the same non-blocking chunk-size warning.

## Known Decisions

- Three.js is mandatory for 3D/WebGL.
- The corridor 3D wall surface follows the red wall runs A-D from the source text.
- Source dimensions exclude saw kerf and fine mounting gaps; UI must state this.
- Work proceeds autonomously per user request, without pausing for spec or plan approval.
