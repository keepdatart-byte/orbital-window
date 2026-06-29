# Code Reference Strategy

This document is a pre-implementation reference plan. It exists to prevent visual work from drifting into vague "sci-fi styling" and to make every future implementation pass traceable to specific, licensed, high-quality references.

No Phase 1 implementation should begin until the user approves this strategy.

## 1. Current Problem

- Abstract sci-fi art direction alone is no longer enough to raise quality. Orbital Window needs concrete implementation patterns from proven Three.js / WebGL work.
- The current screen is closer to a UI mockup than a fully cinematic spacecraft interior.
- Earth is conceptually in the right place, but it lacks the physical richness of a large planet horizon with layered texture, cloud motion, and atmospheric rim light.
- The spacecraft interior still reads as side panels, a circular CSS window, and floor lines rather than a single believable room.
- The current window frame has rings and glare, but it needs to behave more like a real glass-and-metal structure with depth.
- Future improvement should decompose existing high-quality examples into reusable patterns: Earth layer stack, atmosphere glow, starfield, interior geometry, glass overlay, postprocessing, raycast interaction, and observation-log UI.
- The project must not become a clone of any reference. The core experience remains: discovering celestial objects through a spacecraft window, scanning them, and saving them as observation logs.

## 2. Reference Matrix

| Reference | URL | Quality Reason | What to Copy | What Not to Copy | License / Usage Note | Orbital Window Target Files | Priority | User Decision Needed |
|---|---|---|---|---|---|---|---|---|
| Three.js Official Examples | https://threejs.org/examples/ and https://github.com/mrdoob/three.js/tree/dev/examples | Canonical implementation patterns for Points, Raycaster, postprocessing, materials, shaders, and scene organization. | Minimal patterns for `THREE.Points`, `Raycaster`, `EffectComposer`, `UnrealBloomPass`, transparent materials, additive blending, and resize-safe renderer setup. | Do not import whole examples or keep demo controls/camera behavior that breaks the fixed observation-window concept. | Three.js is MIT licensed. Copy small implementation patterns only, retain license notice where substantial code is adapted. | `src/three/stars.js`, `src/three/interaction.js`, `src/three/scene.js`, `src/three/effects.js` | P0 | Approve Three.js examples as the main code-pattern source. |
| Three.js `webgl_points_random` / Points examples | https://threejs.org/examples/#webgl_points_random | Shows efficient star/particle rendering through `BufferGeometry` and `PointsMaterial`. | Multiple star layers, varied sizes/opacities, subtle drift and parallax. | Do not use colorful particle demo aesthetics or dense arcade effects. | MIT via Three.js. Safe to adapt small code patterns. | `src/three/stars.js` | P0 | Confirm starfield should remain quiet, not nebula-heavy. |
| Three.js `webgl_postprocessing_unreal_bloom` | https://threejs.org/examples/#webgl_postprocessing_unreal_bloom | Proven bloom setup for cinematic glow. | `EffectComposer`, `RenderPass`, `UnrealBloomPass`, tuned low-intensity bloom for Earth rim, glass edge, selected HUD accents. | Do not over-bloom HUD or make the work look like neon game UI. | MIT via Three.js. Safe to adapt structure. | `src/three/scene.js`, `src/three/effects.js` | P0 | Confirm subtle bloom is desired even if bundle size warning remains until code splitting. |
| Three.js Raycaster examples | https://threejs.org/examples/#webgl_interactive_cubes and https://threejs.org/docs/#api/en/core/Raycaster | Canonical object hover/click selection pattern. | Stable raycasting against dedicated meshes, hover state, object metadata via `userData`. | Do not use demo cube visuals or free camera controls. | MIT via Three.js. Safe to adapt structure. | `src/three/interaction.js`, `src/ui/scanner.js` | P1 | Confirm interaction pass should remain after Earth/interior quality passes. |
| three-globe | https://github.com/vasturiano/three-globe | Mature Three.js globe object with layer concepts: globe image, bump map, atmosphere, clouds, data layers. | Conceptual layer separation: Earth surface, clouds, atmosphere, optional night/city layer; API ideas for enabling/disabling layers. | Do not import the library wholesale unless we decide a dependency is worth it. Do not copy data visualization arcs/labels/hex bins. | MIT licensed. Code can be referenced, but Phase 1 should translate only minimal layer concepts into local code. | `src/three/earthHorizon.js`, `src/three/atmosphere.js`, `src/three/scene.js` | P0 | Decide whether to use it as concept-only or install as dependency. Recommended: concept-only. |
| three-globe Clouds / Day-Night examples | https://vasturiano.github.io/three-globe/example/clouds/ and https://vasturiano.github.io/three-globe/example/day-night-cycle/ | Demonstrates globe surface plus cloud and lighting/terminator logic. | Separate cloud mesh/texture with slightly different rotation speed; future day/night layer idea. | Do not add data-viz UI, country borders, arcs, labels, or orbit controls. | MIT through three-globe; assets in examples still need individual source checks before copying. | `src/three/earthHorizon.js`, `public/textures/earth-*` | P0 | Confirm Phase 1 should build local minimal version instead of adding dependency. |
| NASA Images and Media Usage Guidelines | https://www.nasa.gov/nasa-brand-center/images-and-media/ | Establishes usage rules for NASA imagery, textures, model files, and attribution. | Use NASA/Visible Earth assets for Earth texture if asset page permits it; acknowledge NASA as source; avoid NASA logo/endorsement. | Do not use NASA insignia/logotype; do not imply endorsement; do not use third-party copyrighted NASA-hosted media without rights. | NASA states many content files, including 3D texture maps and polygon data, generally are not subject to U.S. copyright, but each asset must be checked. | `public/textures/`, `README.md`, `docs/08_ITERATION_LOG.md` | P0 | Decide if Phase 1 should fetch NASA/Visible Earth assets or keep procedural until asset review. |
| NASA Visible Earth / Earth imagery | https://visibleearth.nasa.gov/ | High-quality Earth imagery source for surface, clouds, atmosphere color, and night-side lights. | Use as texture source after checking individual asset pages. Good candidates: Blue Marble, cloud maps, night lights. | Do not use the NASA logo or any asset marked with third-party restrictions. | Must verify each image page. Acknowledge NASA source. | `public/textures/earth-day.jpg`, `earth-clouds.png`, `earth-night.jpg` | P0 | Choose whether to prioritize real NASA texture download in Phase 1. |
| NASA Astromaterials 3D | https://ares.jsc.nasa.gov/astromaterials3d/ | Strong model for scientific object-as-specimen experience; 3D object is the observed subject, not decoration. | Observation-log framing, catalog numbers, factual metadata tied to visible features. | Do not copy UI/code; do not shift from celestial observation to rock specimen browsing. | Use as experience/information architecture reference only unless code license is found. | `src/ui/hud.js`, `src/ui/collection.js`, `docs/05_CONTENT_GUIDELINE.md` | P2 | Confirm NASA-style observation log remains the UI tone. |
| NASA Eyes | https://science.nasa.gov/eyes/ | Public-facing space visualization emphasizing scientific accuracy and calm educational framing. | Distant object scale, restrained scientific copy, space-view composition. | Do not copy proprietary app UI, logos, or mission-specific interface. | Treat as visual/experience reference only unless specific source/license is identified. | `src/three/scene.js`, `src/ui/hud.js` | P2 | Confirm this is inspiration only, not a code source. |
| Bruno Simon Portfolio | https://bruno-simon.com/ and https://github.com/brunosimon/folio-2019 | High-quality example where the 3D world itself is the navigation/interface. | Discovery-first UX, interaction delight, spatial progression, collectibles/achievements concept translated into observation logs. | Do not copy car physics, playful toy tone, bright whimsical style, or overall world concept. | Website states source is available under MIT, but Orbital Window should use it mainly as interaction philosophy, not code. | `src/three/interaction.js`, `src/ui/scanner.js`, `src/ui/collection.js` | P2 | Confirm it should remain philosophy/reference, not code copy. |
| Three.js / Blender 3D room portfolio examples | Search targets: "Three.js 3D room portfolio", "Interactive 3D room website", "Blender + Three.js room scene" | Useful for turning separate panels into a single room volume. | Fixed camera, room shell composition, floor/wall/ceiling as geometry, subtle lights. | Do not copy code from unlicensed personal portfolios. Do not add free-roam room navigation. | Most portfolio code has unclear licensing; use only if LICENSE is explicit. Otherwise copy principles only. | `src/three/interior.js`, `src/style.css` | P1 | Choose whether Phase 2 should use CSS pseudo-3D or actual Three.js interior geometry first. |
| Custom local procedural code | Current project | Already tailored to product and license-safe. | Keep as fallback while replacing specific weak parts with researched patterns. | Do not keep procedural Earth if it blocks quality after NASA assets are approved. | Owned by project. | Existing files | P0 | Confirm which procedural parts can be replaced first. |

## 3. Copy Strategy by Component

### 3.1 Earth Horizon

Purpose: display a huge Earth horizon in the lower half of the observation window, like the target image, rather than a small planet sphere.

References:

- Three.js sphere and material patterns from official examples.
- three-globe layer concept: globe image, cloud layer, atmosphere, optional day/night.
- NASA Visible Earth imagery for real surface and cloud textures, pending individual asset checks.

Implementation to imitate:

- Large sphere or sphere segment placed partially below camera.
- Earth surface layer with texture.
- Cloud layer as a second slightly larger transparent sphere.
- Atmosphere glow as a third layer.
- Very slow cloud movement independent of Earth surface.
- Bloom tuned only on the horizon rim.

Do not imitate:

- Globe UI controls, map labels, country outlines, arcs, or data visualization layers.
- Full globe centered in view.

Reflection targets:

- `src/three/earthHorizon.js`
- `src/three/scene.js`
- `src/three/effects.js`
- `public/textures/earth-day.jpg`
- `public/textures/earth-clouds.png`
- `public/textures/earth-night.jpg`

Phase 1 recommendation:

- Create `earthHorizon.js`.
- Keep current Earth object data but route `presentation: "horizon"` into a real layered Earth scene object.
- Hide other planets from initial hero view while keeping them in collection data.

### 3.2 Atmosphere Glow

Purpose: create a thin blue atmospheric rim on Earth, especially where the planet intersects the window horizon.

References:

- Three.js transparent materials and additive blending.
- Three.js shader/material examples.
- three-globe atmosphere API concept: atmosphere color and altitude.

Implementation to imitate:

- Slightly larger sphere around Earth.
- Backside or Fresnel-like material so glow concentrates on the edge.
- Transparent additive blending.
- Low bloom threshold/strength focused on the rim.

Do not imitate:

- Thick fantasy aura.
- Full-object blue glow that turns Earth into a flat icon.

Reflection targets:

- `src/three/atmosphere.js`
- `src/three/celestialFactory.js`
- `src/three/effects.js`

Phase 1 recommendation:

- Build a local `createAtmosphereShell(radius, options)` helper with a simple shader or transparent `BackSide` material.

### 3.3 Starfield

Purpose: replace flat background stars with a quiet, deep starfield.

References:

- Three.js Points / BufferGeometry examples.
- Current `src/three/stars.js` structure.

Implementation to imitate:

- `THREE.Points`.
- Several `BufferGeometry` layers.
- Different size, opacity, color temperature, radius, and drift.
- Gentle parallax from mouse, not free camera.

Do not imitate:

- Dense particle storms.
- Colorful nebulas.
- Fast movement.

Reflection targets:

- `src/three/stars.js`

Phase recommendation:

- Keep current multi-layer architecture.
- Tune density after Earth/interior rewrite so stars support composition instead of competing.

### 3.4 Spacecraft Interior

Purpose: make the cabin read as an actual room around the observation window, not a set of CSS overlays.

References:

- 3D room portfolio patterns.
- Three.js geometry basics: planes, boxes, bevel-like layered rings.
- Existing CSS pseudo-3D panel work.

Implementation to imitate:

- Fixed camera.
- Floor, side walls, ceiling, and circular window frame as a coherent room shell.
- Dark metal materials.
- Low-intensity blue rim lighting from Earth.
- Recessed side light panels.

Do not imitate:

- Free-roam portfolio navigation.
- Desk/chair room clutter.
- Bright product-showcase lighting.

Reflection targets:

- `src/three/interior.js`
- `src/style.css`
- `index.html` only if additional non-interactive structural layers are needed.

Phase 2 recommendation:

- Start with lightweight Three.js geometry for floor/walls/window rings.
- Keep CSS for HUD and minor glass overlays.

### 3.5 Window Glass

Purpose: make the observation window feel like real glass inside a heavy circular structure.

References:

- Three.js transparent materials.
- CSS radial gradients for glass reflection.
- Official material examples for opacity/blending behavior.

Implementation to imitate:

- Layered transparent planes.
- Radial gradient glare.
- Reflection streaks.
- Subtle noise.
- Lens grid or faint internal reflection.

Do not imitate:

- Strong frosted glass that hides Earth.
- UI-like circular scan graphic always visible.

Reflection targets:

- `src/three/windowGlass.js`
- `src/style.css`

Phase recommendation:

- Keep glass mostly visual-only and non-raycastable.
- Use CSS or Three.js transparent mesh depending on performance and visual reliability.

### 3.6 Scan Interaction

Purpose: preserve discovery and observation without making the hero screen feel like a game targeting HUD.

References:

- Three.js Raycaster examples.
- Bruno Simon discovery-first UX philosophy.
- NASA observation-tool information tone.

Implementation to imitate:

- Raycaster hover.
- Reticle animation.
- Delayed scan reveal.
- Object outline/glow, but very subtle.
- Scan panel appears as an observation log, not a combat target lock.

Do not imitate:

- Weapon targeting UI.
- Large reticle always in center.
- Bright arcade feedback.

Reflection targets:

- `src/three/interaction.js`
- `src/ui/scanner.js`
- `src/ui/hud.js`

Phase 4 recommendation:

- Restore interaction after visual quality is stable.
- Use small, satisfying feedback without changing the hero composition.

### 3.7 Collection Log

Purpose: make saved discoveries feel like recorded observations rather than generic cards.

References:

- NASA Astromaterials 3D information architecture.
- Bruno Simon achievement/discovery feedback concept.
- Current local storage architecture.

Implementation to imitate:

- Discovery cards.
- Locked silhouettes.
- Subtle unlock animation.
- Timestamp.
- Catalog number.

Do not imitate:

- Shopping/product card grid.
- Bright rarity colors.
- Heavy dashboard UI.

Reflection targets:

- `src/ui/collection.js`
- `src/storage/collectionStorage.js`
- `src/style.css`

Phase 4 recommendation:

- Do not touch until Earth/interior/postprocessing are stable.

## 4. License Policy

- Three.js official examples are the primary code-pattern reference and are used under the MIT license.
- If copying substantial Three.js example code, keep copyright/license awareness in project docs and prefer small translated patterns.
- NASA media, textures, and model files must be checked per asset. NASA guidelines say many images/media/model texture files generally are not subject to U.S. copyright, but NASA insignia/logotype/identifiers are protected and third-party copyright notices may apply.
- NASA content must not imply NASA endorsement. NASA should be acknowledged as the source when used.
- GitHub personal projects may be code references only when a clear LICENSE file or package license is present.
- Repositories without a clear license must not be copied. Use only composition, pacing, interaction, and visual principles.
- Bruno Simon Portfolio can inform interaction design and world-as-interface thinking. Even though the site states its source is MIT licensed, Orbital Window should not borrow its vehicle/physics/world concept.
- three-globe is MIT licensed and may be used as a code reference, but current recommendation is not to add it as a dependency for Phase 1. Instead, translate its layer model into local minimal code.
- Every copied or closely adapted implementation pattern should be documented in `docs/08_ITERATION_LOG.md` when implemented.

## 5. Implementation Roadmap

### Phase 1: Earth Quality Rewrite

Purpose: rebuild Earth quality first.

Tasks:

- Create `src/three/earthHorizon.js`.
- Create `src/three/atmosphere.js`.
- Replace the procedural plane Earth with a large layered Earth object.
- Use a large sphere partially below camera or a sphere segment that reads as a planet horizon.
- Add Earth surface layer.
- Add cloud layer.
- Add atmosphere glow.
- Leave only Earth, Moon, stars, and perhaps one tiny observation object in the initial hero view.
- Keep all celestial object data and collection entries intact.

Recommended references:

- Three.js official material/geometry examples.
- three-globe layer concepts.
- NASA Visible Earth textures after asset-level license check.

Implementation risk:

- Real NASA texture download requires asset selection and attribution notes.
- If asset review takes too long, use local procedural fallback but preserve the layered architecture.

### Phase 2: Spacecraft Interior Rewrite

Purpose: make the cabin a believable room, not CSS decoration.

Tasks:

- Create `src/three/interior.js`.
- Add floor, side walls, ceiling mass, and circular rim geometry.
- Add dark metallic materials and low-intensity blue reflected Earth light.
- Keep CSS HUD separate.
- Use CSS only for supporting overlays and responsive masks.

Recommended references:

- Three.js room/portfolio scene structure when license is clear.
- Otherwise use principles only: fixed camera, room shell, perspective walls, and cinematic lighting.

### Phase 3: Cinematic Postprocessing

Purpose: add controlled cinematic light and depth.

Tasks:

- Keep `EffectComposer`.
- Tune `UnrealBloomPass`.
- Add vignette-like darkening, either via CSS overlay or postprocessing shader.
- Keep low-saturation blue-white color.
- Check mobile performance.

Recommended references:

- Three.js `webgl_postprocessing_unreal_bloom`.
- Three.js material/postprocessing examples.

### Phase 4: Interaction Restore

Purpose: keep interaction while protecting visual quality.

Tasks:

- Keep hover reactions restrained.
- Make scan feel like observation instrumentation.
- Keep collection UI quiet.
- Keep localStorage behavior.
- Avoid adding new celestial data in this phase.

Recommended references:

- Three.js Raycaster examples.
- NASA Astromaterials 3D observation-log tone.
- Bruno Simon discovery-first UX.

## 6. User Confirmation Gate

### 実装前にユーザーへ確認すること

- 参考作品の選定は妥当か。
- コードを参考にする対象と、思想だけ参考にする対象の分け方は妥当か。
- 最初に `Phase 1: Earth Quality Rewrite` から進めてよいか。
- 地球表現の参考元は、Three.js official + three-globe concepts + NASA Visible Earth assets でよいか。
- 宇宙船内装の参考元は、ライセンス不明のポートフォリオコードを避け、Three.js geometry + visual principles から始めてよいか。
- ライセンス上リスクのある参考元を除外するか。

### 実装停止条件

Do not implement if any of the following is true:

- The user has not approved the strategy.
- The Reference Matrix is incomplete.
- URLs or license decisions are unclear.
- The target file mapping is unclear.
- The Phase 1 scope is unclear.
- The user chooses a different priority, such as starting with spacecraft interior.

### Approval Question

この参考方針で `Phase 1: Earth Quality Rewrite` に進めてよいですか？

Options:

- A. この方針で進める
- B. 参考作品を追加・変更したい
- C. コード模倣ではなく、構図や演出だけ参考にしたい
- D. まず地球ではなく、船内空間から改善したい

## 7. Definition of Done

The full visual rewrite is done when:

- The initial screen makes Earth, Moon, and stars the hero.
- The opening view no longer reads as a multi-planet lineup.
- Earth has a convincing horizon, atmosphere glow, cloud depth, and scale.
- The spacecraft interior reads as a room, not a set of panels.
- The window has thickness, glass, reflection, and rim light.
- HUD does not dominate the hero image.
- Reference-code and reference-work usage decisions are recorded in markdown.
- `npm run build` succeeds after implementation phases.

## Phase 1 Proposed Scope For Approval

If approved, the first implementation pass should do only this:

1. Create `src/three/earthHorizon.js`.
2. Create `src/three/atmosphere.js`.
3. Replace the current procedural Earth plane with a large layered Earth horizon object.
4. Add a cloud layer with independent slow movement.
5. Add a thin atmospheric glow shell.
6. Keep only Earth and Moon prominent in the opening view.
7. Do not alter collection logic, localStorage, or object copy.
8. Run `npm run build`.
9. Update `docs/08_ITERATION_LOG.md`.

Recommended Phase 1 default:

- Use Three.js official patterns and local minimal code.
- Use three-globe only as a layer-architecture reference, not as a dependency.
- Use procedural fallback first if NASA texture selection is not approved; otherwise use NASA/Visible Earth assets with attribution notes.
