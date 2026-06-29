# Next Improvement Tasks

## Priority 1

1. Add touch-first scanning: tap near a signal to lock, second tap to scan, with no dependency on hover.
2. Tune Three.js warp strength per viewport and make desktop warp as readable as mobile.
3. Add a guided arrival cue per sector: a subtle sweep arc, signal ping, and one-line hint that teaches users where to search.

## Priority 2

4. Expand `scripts/fetch-nasa-assets.js` to optionally download selected image files into `public/nasa-assets`.
5. Run a scan/collection-only polish pass: stronger acquisition beat, staged text reveal, and more satisfying save feedback.
6. Improve locked collection cards with sector hints, silhouettes, dim catalog telemetry, and clearer remaining-object motivation.

## Priority 3

7. Add optional `npm run screenshot` support with Playwright once browser dependencies are explicitly part of the project.
8. Split Three.js/postprocessing code to address the build chunk-size warning.
9. Add keyboard and touch accessibility polish.
