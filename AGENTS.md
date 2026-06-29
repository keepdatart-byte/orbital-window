# Orbital Window Development Rules

This project is a WebGL artwork and observation experience, not a plain feature demo. Every change must protect the feeling of looking through a spacecraft observation window and discovering celestial objects.

## Required Workflow

1. Do not implement immediately. First review reference works and the evaluation criteria in `docs/01_REFERENCE_RESEARCH.md` and `docs/02_QUALITY_RUBRIC.md`.
2. Improve only one theme per change. Examples: viewport material, starfield depth, scan interaction, collection reward, or content clarity.
3. After each change, capture screenshots of the main view and any changed UI.
4. After each change, self-score the work using `docs/02_QUALITY_RUBRIC.md`.
5. Record the self-score in `docs/08_ITERATION_LOG.md`.
6. If the score is below 75, make at least one additional improvement pass before stopping.
7. Target quality is 85 or higher.
8. If copying code from another site, check the license first and document the source.
9. For closed-source works, reference only the experience, composition, pacing, and interaction principles. Do not copy code.
10. Finish with `npm run build` passing.

## Product Guardrails

- The main screen must feel like a dark spacecraft interior with a circular observation window.
- The universe outside the window is the hero. HUD and collection UI must be restrained.
- Discovery comes before selection. Users should notice, hover, scan, understand, then record.
- Data belongs in `src/data/celestialObjects.js` so new celestial objects can be added without rewriting scene logic.
- Collection state must survive reloads through `localStorage`, while failing gracefully if storage is unavailable.

## QA Minimum

- Run `npm run build`.
- Capture screenshots when browser tooling is available.
- Check console errors.
- Test hover, click scan, save to collection, reload persistence, and locked cards.
- Update `docs/08_ITERATION_LOG.md` and `docs/09_NEXT_IMPROVEMENT_TASKS.md`.
