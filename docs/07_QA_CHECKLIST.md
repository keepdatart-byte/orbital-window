# QA Checklist

## Build

- [x] `npm run build` succeeds.
- [x] Dependency audit has no moderate-or-higher issues when checked.

## Browser

- [x] Main scene renders and canvas is not blank.
- [x] Console has no errors.
- [x] Desktop layout has no incoherent overlap.
- [x] Mobile layout has no horizontal overflow.

## Interaction

- [x] Hovering a celestial object shows the reticle.
- [x] Hovering changes object glow subtly.
- [x] Clicking starts a 0.8-1.2 second scan.
- [x] Scan completes with object information.
- [x] Save button writes to collection.
- [x] Saved object shows `RECORDED`.
- [x] Collection opens and closes.
- [x] Discovered cards show content.
- [x] Locked cards show `???`.
- [x] Reload preserves discovered objects.

## Quality Review

- [x] Score with `docs/02_QUALITY_RUBRIC.md`.
- [x] Record results in `docs/08_ITERATION_LOG.md`.
- [x] Update `docs/09_NEXT_IMPROVEMENT_TASKS.md`.
- [x] If score is below 75, make another improvement pass.
