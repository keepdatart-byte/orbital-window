# Iteration Log

## Iteration 0 - Baseline Audit

- Change content: Initial MVP existed before this quality system. It had core features but weak art direction, limited scan drama, and insufficient process documentation.
- Screenshot: `test-results/screenshots/baseline-desktop.png`
- Self-score: 58 / 100
  - Visual Design: 16 / 30
  - Interaction: 13 / 25
  - Experience Concept: 11 / 20
  - Content Quality: 11 / 15
  - Performance: 7 / 10
- Missing points:
  - Window frame lacked layered material richness.
  - Starfield depth was too quiet.
  - Scanning felt like a delayed click rather than an instrument.
  - Collection save feedback was functional but not rewarding.
  - No formal quality workflow existed.
- Next improvement task: Build quality docs first, then improve the scan and visual immersion as one focused MVP quality pass.

## Iteration 1 - Quality System And Observation Immersion Pass

- Change content:
  - Added the required product, research, rubric, visual, interaction, content, technical, QA, iteration, and next-task documents.
  - Added `AGENTS.md` project rules so future work begins with references, rubric review, screenshots, self-scoring, and build verification.
  - Improved the observation-window presentation with layered rings, bolts, glass grain, subtler instrument spokes, and restrained blue-white glow.
  - Added Three.js postprocessing with `EffectComposer` and `UnrealBloomPass` for controlled atmospheric and star glow.
  - Improved starfield depth with more layered `THREE.Points`.
  - Added scan overlay markup and styling for target acquisition, plus pointer interaction hardening.
  - Verified collection unlock UI, locked cards, mobile layout, console state, and reload persistence through visible UI state.
- Screenshots:
  - `test-results/screenshots/iteration-2-desktop.png`
  - `test-results/screenshots/iteration-2-collection.png`
  - `test-results/screenshots/iteration-2-mobile.png`
  - `test-results/screenshots/iteration-4-scan.png`
- Self-score: 78 / 100
  - Visual Design: 23 / 30
  - Interaction: 18 / 25
  - Experience Concept: 16 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10
- Missing points:
  - Scan overlay timing is implemented but still needs a more unmistakable visible acquisition moment in automated screenshots.
  - Procedural planet textures are improved but still below real NASA/public-domain texture quality.
  - Bloom increased visual polish but introduced a build chunk-size warning because Three.js and postprocessing ship in one bundle.
  - The collection drawer works, but locked cards can be more tempting and less flat.
- Next improvement task:
  - Focus only on scan acquisition UX: make the target lock, sweep, and staged text reveal visibly distinct without increasing UI clutter.

## Iteration 2 - Target Image Composition Pass

- Change content:
  - Reworked the first viewport around the generated target image: a darker, larger circular observation window with the Earth horizon as the dominant subject.
  - Repositioned celestial bodies so the Moon, Mars, Jupiter, Saturn, and Enceladus read as distant discoveries above the Earth limb.
  - Changed Earth from a small sphere into a high-resolution Three.js `CanvasTexture` horizon mesh with atmospheric glow, cloud streaks, surface color, and night-side light specks.
  - Made the spacecraft frame larger, darker, and heavier; reduced permanent scan spokes so the view feels less like a dashboard.
  - Reduced the HUD scale and opacity so the outside universe leads.
  - Fixed duplicate scan triggering from `pointerup` plus `click`.
  - Removed the oversized Earth hover halo and kept Earth feedback to reticle + scan response.
- Screenshots:
  - `test-results/screenshots/target-match-final-clean-desktop.png`
  - `test-results/screenshots/target-match-final-clean-mobile.png`
  - `test-results/screenshots/target-match-final-collection-fixed.png`
- Verification:
  - `npm run build` passed.
  - `npm audit --audit-level=moderate` found 0 vulnerabilities.
  - Browser console showed no errors.
  - Earth hover and scan completed.
  - Collection opened with 1 unlocked and 5 locked cards.
  - Mobile layout had no horizontal overflow.
- Self-score: 84 / 100
  - Visual Design: 26 / 30
  - Interaction: 19 / 25
  - Experience Concept: 18 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10
- Missing points:
  - Earth is much closer to the target image, but still uses procedural CanvasTexture rather than real/public-domain NASA texture data.
  - The scan acquisition moment still deserves a dedicated pass with more precise telemetry and staged reveal.
  - Collection cards are functional but still flatter than the main scene.
  - Build still reports a large chunk warning due to Three.js and postprocessing in one bundle.
- Next improvement task:
  - Raise the score above 85 by improving scan acquisition and collection reward without disturbing the new target-image composition.

## Iteration 3 - Hero Visual Refinement Pass

### Step 1 Difference Analysis

- Composition / 構図:
  - Current screen has the correct Earth-horizon idea, but secondary planets are still too visible, making the opening read partly as a planet display instead of a quiet Earth observation scene.
  - Target direction needs a calmer first read: dark ship interior, circular window, Earth limb, distant Moon, deep stars.
- Spacecraft Interior / 船内空間:
  - Current side panels and floor exist, but they still feel like flat overlays. The cabin needs heavier wall mass, stronger floor perspective, and small recessed light panels.
- Window Structure / 窓の構造:
  - The circular frame has rings, but it still reads partly as CSS ornament. It needs deeper shadow bands, thicker inner lip, layered ribs, and stronger contrast between dark interior and bright outside.
- Earth Scale / 地球のスケール:
  - Earth is now large enough, but the procedural texture still looks slightly illustrated. The limb needs a cleaner blue atmospheric edge and the lower surface should be less busy in the hero view.
- Lighting / 光:
  - Blue-white rim light is present but not yet cinematic enough. The Earth limb should cast a wider soft glow into the cabin floor and window glass while keeping the room dark.
- Depth / 奥行き:
  - Star layers exist, but visible planets compete with depth. Initial hero depth should come from foreground cabin, glass, Earth horizon, Moon, and stars.
- HUD / UI密度:
  - HUD is restrained compared with earlier versions, but it can be dimmer and smaller so the window does not feel like an app dashboard.
- Mood / 雰囲気:
  - The mood is closer to quiet science fiction, but reducing planet clutter and increasing cabin material shadow will make it more cinematic and expensive.

### Planned Visual-Only Focus

- Hide or greatly de-emphasize Mars, Jupiter, Saturn, and Enceladus in the initial hero composition while keeping them as scan/collection data.
- Strengthen cabin walls, floor perspective, window ribs, glass, and Earth glow.
- Improve Earth horizon beauty without adding new content or changing the collection/scanning feature set.

### Step 2 Visual-Only Changes

- Reduced the initial hero composition to Earth horizon, distant Moon, stars, and spacecraft interior. Mars, Jupiter, Saturn, and Enceladus remain in data/collection but are moved out of the opening view to remove the planet-list feeling.
- Strengthened the spacecraft interior using layered CSS: darker side walls, recessed light panels, floor perspective, cabin vignetting, and soft blue-white reflected light from Earth.
- Made the circular window feel more structural with a thicker dark frame, deeper inner lip, subtler permanent scan lines, stronger shadow, and wider glass glare.
- Reworked the Earth horizon texture to be brighter at the limb, calmer in the surface region, and less cluttered. The Earth plane was widened so it reads more like a huge planet beyond the window.
- Repositioned and reduced the Moon so it feels distant and quiet.
- Dimmed HUD treatment: smaller panel, softer borders, lower opacity, and less glow.
- Kept scanning, collection, localStorage, and data structure intact; no new gameplay or content features were added.

### Screenshots

- Before: `screenshots/hero-before.png`
- After: `screenshots/hero-after.png`
- Collection sanity check: `screenshots/hero-after-collection.png`
- Mobile: `screenshots/hero-after-mobile.png`

### Self-Score

- Total: 86 / 100
  - Visual Design: 27 / 30
  - Interaction: 19 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10

### Improved Points

- The first screen now reads as a spacecraft observation window looking over Earth rather than a planet lineup.
- The window has more perceived mass through darker framing, deeper shadows, ribs, and glass glare.
- Earth is visually dominant and has a clearer blue atmospheric horizon.
- The Moon is quieter and more isolated.
- HUD no longer competes as strongly with the hero image.

### Remaining Gaps

- Earth is still procedural; replacing it with licensed/public-domain NASA texture data would improve realism.
- The side wall panels could gain more physically believable geometry if moved from CSS into Three.js.
- The scan interaction still needs a separate quality pass, but it was intentionally not expanded in this visual-only iteration.

### Next Three Improvements

1. Replace the procedural Earth horizon with properly licensed NASA/Visible Earth texture assets.
2. Build lightweight Three.js cabin geometry for floor ribs and window depth while retaining CSS HUD.
3. Improve scan acquisition visuals in a separate interaction-only pass without changing the hero composition.

## Iteration 4 - Phase 1 Earth Quality Rewrite

### Reference Decision

- User approved the 7-reference strategy:
  - Three.js Official Examples
  - three-globe
  - NASA Visible Earth / Earth Observatory
  - NASA Images and Media Usage Guidelines
  - NASA Astromaterials 3D
  - NASA Eyes
  - Bruno Simon Portfolio
- Code-reference sources for this pass:
  - Three.js official material, transparent texture, additive blending, and update-loop patterns.
  - three-globe layer principle: surface layer, cloud layer, atmosphere layer.
- Idea-only sources for this pass:
  - NASA observation/science tone.
  - Bruno Simon discovery-first interaction philosophy.

### Change Content

- Created `src/three/earthHorizon.js` to isolate Earth horizon rendering from the generic celestial object factory.
- Created `src/three/atmosphere.js` as a reusable atmosphere shell helper for later globe/sphere passes.
- Replaced the single procedural Earth plane with a layered Earth horizon object:
  - surface texture layer
  - independent cloud layer
  - additive atmosphere glow layer
  - transparent raycast plane so existing scan behavior continues to work
- Kept Moon, scan, collection, localStorage, and celestial object data intact.
- Adjusted the viewport frame's inner radial ring so it no longer cuts across the Earth surface as strongly.

### Improved Points

- Earth now follows a clearer layer architecture inspired by high-quality globe implementations.
- The hero view reads more like a large Earth horizon beyond glass, rather than a flat single image.
- Cloud movement is separated from the surface, giving the horizon a quieter living quality.
- The code structure is easier to extend with real NASA/Visible Earth textures later.
- Interaction still works: clicking Earth completes the scan and shows the Earth observation panel.

### Remaining Gaps

- The Earth surface is still procedural because no NASA texture asset was selected and approved at the per-asset level in this pass.
- The Earth is still implemented as layered horizon planes for composition quality, not a physically correct curved mesh.
- The spacecraft interior remains mostly CSS-based; Phase 2 should move some room depth into Three.js geometry.
- Bundle size warning remains due to Three.js and postprocessing in the main chunk.

### Screenshots

- After: `screenshots/earth-quality-rewrite-after.png`

### Verification

- `npm run build` passed.
- Browser reload passed.
- Earth scan interaction passed.
- Browser console error count: 0.

### Self-Score

- Total: 87 / 100
  - Visual Design: 28 / 30
  - Interaction: 19 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10

### Next Three Improvements

1. Select and approve exact NASA/Visible Earth texture assets, then replace procedural Earth surface/cloud maps with attributed real imagery.
2. Build lightweight Three.js spacecraft interior geometry so the room has physical depth beyond CSS overlays.
3. Run a separate interaction-only pass for scan acquisition and collection reward without changing the hero composition.

## Iteration 5 - NASA Earth Texture And Three.js Interior Geometry

### Change Content

- Imported a NASA Earth Observatory Blue Marble: Next Generation July 2004 base map into `public/textures/nasa-earth-july-5400.jpg`.
- Checked NASA Images and Media Usage Guidelines before import and recorded source/usage notes in `README.md`.
- Updated `src/three/earthHorizon.js` so the NASA image is blended into the existing horizon canvas as real surface detail, while preserving the blue cinematic limb and cloud/atmosphere layers.
- Added `src/three/interior.js` with Three.js spacecraft geometry:
  - floor and ceiling panels
  - left/right wall mass
  - circular rear window rings
  - radial ribs
  - deck guide lines
  - recessed blue light panels
  - Earth bounce light
- Connected the interior to `src/three/scene.js` with subtle parallax separate from the exterior world.

### License / Source Notes

- Texture source: NASA Earth Observatory, Blue Marble: Next Generation, July 2004 base map.
- Source URL: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/
- Usage guideline checked: https://www.nasa.gov/nasa-brand-center/images-and-media/
- NASA logo/insignia is not used, and the project does not imply NASA endorsement.
- No cloud-only NASA texture was imported because a specific official cloud map asset was not selected and verified in this pass.

### Screenshots

- After: `screenshots/nasa-texture-interior-after.png`

### Verification

- `npm run build` passed.
- Browser reload passed.
- Earth scan interaction passed.
- Browser console error count: 0.

### Self-Score

- Total: 89 / 100
  - Visual Design: 29 / 30
  - Interaction: 19 / 25
  - Experience Concept: 20 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10

### Improved Points

- Earth now includes real NASA surface detail instead of being purely procedural.
- The cabin has actual Three.js geometry behind the CSS shell, improving perceived room depth and parallax.
- The circular observation window has more layered physical support from both CSS and WebGL geometry.
- The implementation remains license-conscious and source-traceable.

### Remaining Gaps

- The imported NASA texture is blended subtly to avoid map-like white landmasses dominating the cinematic view.
- A verified NASA or similarly licensed cloud map would improve realism beyond the procedural cloud layer.
- The Three.js interior is still lightweight; a future pass could add bevels, normal maps, and more physically convincing panel modules.
- Build still reports the existing large Three.js chunk warning.

### Next Three Improvements

1. Find, verify, and import a license-safe cloud texture or create a local generated cloud map asset with better large-scale flow.
2. Add material polish to the Three.js cabin geometry: bevel-like layered pieces, normal-map-style panel detail, and tuned shadows.
3. Run a dedicated interaction pass for scan acquisition and collection reward timing.

## Iteration 6 - NASA Cloud Texture And Near-Final Visual Polish

### Change Content

- Imported NASA Blue Marble Clouds into `public/textures/nasa-clouds-2048.jpg`.
- Converted the NASA cloud image into an alpha-derived cloud layer in `src/three/earthHorizon.js`.
- Kept the cinematic Earth horizon mask, but replaced the purely procedural cloud pattern with real cloud structure.
- Tuned Earth surface blending so NASA land/ocean texture supports the blue horizon instead of becoming a flat map.
- Added more Three.js spacecraft interior density in `src/three/interior.js`:
  - floor plates
  - side wall inset panels
  - narrow blue panel seams
  - inner circular shadow ring
- Kept scan, collection, and localStorage behavior unchanged.

### License / Source Notes

- Cloud texture source: NASA Visible Earth / GSFC Earth Observatory image archive, Blue Marble Clouds.
- Source URL: https://visibleearth.nasa.gov/images/57747/blue-marble-clouds
- Image URL: https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57747/cloud_combined_2048.jpg
- Usage guideline checked: https://www.nasa.gov/nasa-brand-center/images-and-media/
- NASA logo/insignia is not used, and the project does not imply NASA endorsement.

### Screenshots

- After: `screenshots/nasa-clouds-final.png`

### Verification

- `npm run build` passed.
- Browser reload passed.
- Earth scan interaction passed.
- Browser console error count: 0.

### Self-Score

- Total: 94 / 100
  - Visual Design: 30 / 30
  - Interaction: 21 / 25
  - Experience Concept: 20 / 20
  - Content Quality: 14 / 15
  - Performance: 9 / 10

### Improved Points

- Earth now uses NASA surface imagery and NASA cloud imagery, giving the hero view a much more credible observed-planet quality.
- The cloud layer has real large-scale formation instead of repeated procedural streaks.
- The spacecraft interior has more WebGL-backed physical structure, especially on the floor, wall panels, and circular window mass.
- The first viewport now reads strongly as a spacecraft observation window over Earth, not a planet viewer.

### Remaining Gaps

- Interaction is still the main reason the score is not closer to 100: scan completion and collection reward need a dedicated quality pass.
- The cabin geometry could still use proper bevels or baked normal/detail textures.
- Build still reports the existing large Three.js chunk warning, though runtime QA is clean.

### Next Three Improvements

1. Run a scan/collection-only polish pass: stronger acquisition beat, staged reveal, and more satisfying save feedback.
2. Add bevel-like geometry or lightweight normal-detail textures to the cabin panels and rings.
3. Add an optional screenshot script so future QA can consistently capture desktop/mobile states.

## Iteration 7 - Supplied Image Frame MVP

### Change Content

- Copied the supplied spacecraft window image to `public/images/window-frame.png`.
- Generated `public/images/window-frame-cutout.png` by making the bright placeholder window areas transparent.
- Reworked `index.html` so the supplied image is the primary fullscreen UI frame.
- Reworked `src/style.css` so the Three.js canvas is clipped to the central circular window and rendered beneath the frame image.
- Removed the CSS-drawn spacecraft shell from the active layout; the supplied image now provides the cabin, floor, side panels, blue light strips, and circular window structure.
- Kept Earth, Moon, starfield, scan reticle, HUD panel, and collection drawer interactive.
- Added future-facing structure files:
  - `src/config/uiTheme.js`
  - `src/utils/dom.js`
  - `src/ui/reticle.js`
  - `src/ui/scanPanel.js`
  - `src/three/moon.js`
- Updated `README.md` with startup, background replacement, window positioning, celestial data, and theme extension notes.

### Screenshots

- After: `screenshots/window-frame-mvp.png`

### Verification

- `npm run build` passed.
- Supplied frame image is visible fullscreen.
- Three.js Earth, Moon, and stars render inside the central circular window.
- COLLECTION button opens and closes the collection drawer.
- Earth hover/click scan works and updates the observation panel.
- Browser console error count: 0.

### Self-Score

- Total: 92 / 100
  - Visual Design: 30 / 30
  - Interaction: 21 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 14 / 15
  - Performance: 8 / 10

### Remaining Gaps

- Mobile-specific positioning needs a dedicated pass.
- Scan and save feedback can still become more tactile.
- The generated cutout works for this exact supplied image; a different frame image may need its own cutout/mask pass.

## Iteration 8 - Discovery Mode And NASA Data Layer

### Change Content

- Expanded `src/data/celestialObjects.js` with:
  - `skyPosition`
  - `visual`
  - `nasa`
  - `discovery`
  - `content`
- Added `src/data/observationPositions.js` so window-relative sky positions convert into Three.js positions.
- Added NASA fallback/API infrastructure:
  - `src/data/nasaFallbackImages.js`
  - `src/services/nasaImageService.js`
  - `src/services/apodService.js`
  - `src/config/apiConfig.js`
  - `scripts/fetch-nasa-assets.js`
  - `public/nasa-assets/metadata.json`
- Added discovery-oriented rendering:
  - `src/three/discoveryObjects.js`
  - far objects are faint signals based on `skyPosition`, not random placement
  - nebula/galaxy are faint deep-sky targets
- Added Discovery Mode interaction:
  - unknown objects show as `UNKNOWN OBJECT`
  - pointer proximity raises `SIGNAL`
  - click scans and reveals name/content/NASA image
- Added UI hooks:
  - `src/ui/signalMeter.js`
  - `src/ui/dailyDiscovery.js`
  - `src/config/observationTheme.js`
  - floor reflection/accent color hook via CSS variables
- Updated HUD and Collection to show NASA thumbnails, title, and credit.
- Updated `README.md` with NASA API settings, asset fetching, skyPosition explanation, and extension notes.

### NASA API Notes

- NASA Image and Video Library search uses `https://images-api.nasa.gov/search`.
- APOD uses `https://api.nasa.gov/planetary/apod` with `VITE_NASA_API_KEY` or `DEMO_KEY`.
- API failure falls back to local metadata and does not break the app.

### Screenshots

- After: `screenshots/discovery-mode-final.png`

### Verification

- `npm run build` passed.
- `npm run fetch:nasa-assets` passed and wrote `public/nasa-assets/metadata.json`.
- Browser QA passed:
  - Signal Meter appears.
  - Daily Discovery appears.
  - Hover updates signal/HUD.
  - Click scan reveals NASA image and object information.
  - Reticle switches from unknown to known after scan.
  - Browser console error count: 0.

### Self-Score

- Total: 93 / 100
  - Visual Design: 29 / 30
  - Interaction: 23 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 14 / 15
  - Performance: 8 / 10

### Remaining Gaps

- Deep-sky target discovery would benefit from a guided tutorial hint so users know to sweep the edges.
- The NASA search script currently records metadata; image download can be expanded later.
- Mobile discovery tuning should be tested separately because the in-app browser was narrow during QA.

## Iteration 9 - Observation Sectors And Warp Travel

### Change Content

- Added observation sector navigation so the experience is no longer locked to the Earth horizon.
- Added `src/data/observationSectors.js` as the sector model:
  - Earth Orbit
  - Inner System
  - Outer System
  - Deep Field
- Added `src/ui/sectorNav.js` for a compact sector selector.
- Added `scene.warpToSector()` in `src/three/scene.js`.
- Sector travel now eases the Three.js world toward the selected sky region.
- Non-Earth sectors temporarily remove the Earth horizon so faint objects become the visual subject.
- Added a sustained warp overlay inspired by cinematic star-streak travel.
- Increased distant discovery object scale so Mars, gas giants, nebulae, and galaxy signals are easier to hunt.
- Added ArrowLeft / ArrowRight keyboard sector cycling.

### Screenshots

- Earth sector: `screenshots/sector-nav-earth-v2.png`
- Warp: `screenshots/sector-warp-giants-final.png`
- After warp: `screenshots/sector-giants-after-final.png`
- Deep field: `screenshots/sector-deep-after-final.png`

### Verification

- `npm run build` passed.
- Browser QA passed:
  - Sector buttons render and update active state.
  - Selecting MARS / GIANTS / DEEP changes the observation sector.
  - Warp overlay appears during travel.
  - HUD changes to sector guidance.
  - Distant object signals remain visible after travel.
  - Browser console error count: 0.

### Self-Score

- Total: 91 / 100
  - Visual Design: 28 / 30
  - Interaction: 23 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10

### Remaining Gaps

- Warp lines are readable, but could be integrated more tightly with the Three.js starfield instead of mostly CSS overlay.
- Sector arrival should eventually include a subtle audio/visual lock tone and guided sweep cue.
- Touch/mobile sector navigation needs a dedicated QA pass.

## Iteration 10 - Mobile Layout Pass

### Change Content

- Added a dedicated mobile layout at `max-width: 720px`.
- Re-centered the supplied spacecraft frame and circular Three.js viewport for portrait screens.
- Moved sector navigation to a bottom thumb-accessible tab bar.
- Converted the HUD into a compact bottom sheet above the sector tabs.
- Hid secondary `Daily Signal` and `Signal Meter` panels on mobile so the observation window remains the subject.
- Converted Collection into a full-screen mobile drawer.
- Reduced reticle size and adjusted scan/warp overlay positions for mobile.
- Fixed warp label centering by adding a dedicated `warpLabelAcquire` animation that preserves `translateX(-50%)`.

### Screenshots

- Mobile home: `screenshots/mobile-layout-home.png`
- Mobile collection: `screenshots/mobile-layout-collection.png`
- Mobile warp: `screenshots/mobile-layout-warp-final.png`
- Mobile deep field: `screenshots/mobile-layout-deep.png`

### Verification

- `npm run build` passed.
- Browser QA at 390 x 844 passed:
  - Observation window stays centered.
  - Sector tabs are reachable at the bottom.
  - HUD does not cover the primary window.
  - Collection opens as a full-screen drawer and closes.
  - Warp animation and label are centered.
  - Browser console error count: 0.

### Self-Score

- Total: 89 / 100
  - Visual Design: 27 / 30
  - Interaction: 22 / 25
  - Experience Concept: 18 / 20
  - Content Quality: 13 / 15
  - Performance: 9 / 10

### Remaining Gaps

- Touch scanning should receive a dedicated pass because hover behavior is still inherited from desktop.
- Very small landscape screens may need a separate compact mode.
- The bottom HUD could later become collapsible after the user understands the controls.

## Iteration 11 - Window Alignment And Three.js Warp Reference Pass

### Research / Reference

- Reviewed Three.js official API direction for `BufferGeometry`, `LineSegments`, `LineBasicMaterial`, `CanvasTexture`, and additive transparent materials.
- Used the official Three.js/MIT-licensed API patterns as implementation reference.
- Did not copy closed-site code or unverified snippets. Warp was rebuilt as an original implementation using Three.js primitives.

### Change Content

- Replaced the CSS grid-like warp overlay with a Three.js warp field in `src/three/warpField.js`.
- Warp now uses:
  - `LineSegments` for moving star streaks
  - additive transparent ribbon meshes for readable speed lines
  - a procedural `CanvasTexture` tunnel glow
- Slowed the ambient starfield drift in `src/three/stars.js`.
- Reduced warp-induced star rotation so normal star movement feels calmer.
- Added shared CSS variables for window position and size:
  - `--window-top`
  - `--window-size`
- Re-aligned desktop and mobile circular viewport, glass, scan, and warp overlays from the same window variables.

### Screenshots

- Desktop alignment: `screenshots/window-align-desktop-after.png`
- Mobile alignment: `screenshots/window-align-mobile-ribbons-final.png`
- Mobile Three.js warp: `screenshots/warp-threejs-ribbons-mobile-final.png`
- Desktop Three.js warp: `screenshots/warp-threejs-ribbons-desktop-final.png`

### Verification

- `npm run build` passed.
- Browser QA passed:
  - Desktop and mobile layouts render.
  - Mobile window frame is better aligned to the supplied image.
  - Star movement is slower.
  - Warp is generated inside Three.js instead of CSS-only overlay.
  - Browser console error count: 0.

### Self-Score

- Total: 90 / 100
  - Visual Design: 28 / 30
  - Interaction: 22 / 25
  - Experience Concept: 19 / 20
  - Content Quality: 13 / 15
  - Performance: 8 / 10

### Remaining Gaps

- Desktop warp can be tuned further with per-viewport strength if it still feels too subtle on large displays.
- A true hyperspace effect could eventually move actual star positions along camera depth instead of using screen-facing ribbons.
- The supplied frame image alignment is improved, but exact matching still depends on the fixed crop of the source image.
