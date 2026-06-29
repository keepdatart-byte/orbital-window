# Reference Research

Research notes are based on public-facing reference pages and official documentation. Closed-source works are used for experience and design principles only.

## Bruno Simon Portfolio

Reference: https://bruno-simon.com/

### Why It Looks High Quality

- The entire site commits to one strong spatial metaphor: a small driveable 3D world.
- Interaction, animation, sound, and camera are unified instead of layered as separate UI.
- The visual language is playful but consistent, with clear physical affordances.
- Transitions feel authored, not incidental.

### Why The 3D Space Functions As UI

- Navigation targets are physical locations.
- The user understands progress by moving through space.
- Information appears where interaction happens, reducing the split between scene and interface.

### Why Operation Itself Is Fun

- Movement has weight and responsiveness.
- Small collisions and transitions create feedback even before a user reaches content.
- The site rewards exploration, not only clicking labels.

### Applicable To Orbital Window

- Treat celestial objects as spatial discoveries rather than list items.
- Let camera parallax, hover glow, and scan timing become part of the experience.
- Use physical framing, depth, and motion to make UI feel instrument-like.

### Not Applicable

- Free-driving controls would break the fixed observation-window fantasy.
- Playful toy physics would conflict with the quiet NASA-like tone.
- Bright, whimsical color is outside this project direction.

## NASA Astromaterials 3D

Reference: https://ares.jsc.nasa.gov/astromaterials3d/

### Why 3D Is Observation, Not Decoration

- The 3D model is the primary object of study.
- Rotating and inspecting the model supports understanding physical features.
- Scientific context appears adjacent to the object instead of replacing it.

### Scientific Information

- Content is structured around specimens, missions, and observable properties.
- Labels and metadata support credibility.
- The interface keeps a research tone while remaining accessible.

### Balance Of Research And Public Experience

- The experience invites public exploration without pretending to be a full lab system.
- Scientific framing increases trust.
- The user can enjoy the object visually before reading deeper information.

### Applicable To Orbital Window

- Tie copy to visible traits: atmosphere glow, rings, plumes, colors, and surfaces.
- Use catalog numbers and observation log language for credibility.
- Avoid over-explaining; let the object remain the center.

## Three.js Official Examples

Reference: https://threejs.org/examples/

### Starfield

- Use `THREE.Points` for many small stars.
- Use multiple layers with different size, opacity, drift, and depth.
- Use occasional sprite-like brighter points for depth accents.

### Bloom And Postprocessing

- Use `EffectComposer` and `UnrealBloomPass` for controlled glow.
- Bloom should be subtle: atmosphere edges, bright stars, scan lines, and HUD reflections.

### Raycaster Hover/Click

- Use `THREE.Raycaster` for object hover and click.
- Keep hit targets stable by raycasting against the primary sphere meshes.
- Decouple raycast hit state from visual effects so each object can glow independently.

### Shader And Material Expression

- Use transparent outer spheres or lightweight shader materials for atmospheres.
- Use additive blending for glows, plumes, and scanning effects.
- Use procedural fallback textures until real public-domain textures are added.

### Use In Orbital Window

- Points: starfield, Enceladus plume, scan particles.
- Bloom: atmospheric edge glow and instrument highlights.
- Raycaster: hover reticle and click scan.
- Materials: glass reflection, planet fallback surfaces, Saturn rings.

## Awwwards Evaluation Axes

Reference: https://www.awwwards.com/

### Design

Evaluate composition, visual coherence, polish, originality, and art direction.

### UX/UI

Evaluate clarity, interaction feedback, navigation flow, and whether the interface supports the concept.

### Creativity

Evaluate whether the experience feels memorable rather than generic.

### Content

Evaluate whether copy, visual information, and structure serve the user.

### Translation To Orbital Window

- Design becomes spacecraft-window believability and cinematic restraint.
- UX/UI becomes discovery, scan feedback, and collection clarity.
- Creativity becomes the observation-window fantasy and spatial collecting loop.
- Content becomes accessible astronomy with credible detail tied to visible traits.
