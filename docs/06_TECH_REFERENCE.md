# Technical Reference

## Starfield

Use `THREE.Points` with multiple layers for depth. Each layer should vary count, size, opacity, color temperature, and drift speed.

## Bloom

Use `EffectComposer` + `UnrealBloomPass` for controlled glow. Apply subtle bloom to stars, atmosphere, scan rings, and blue-white instrument highlights. Keep bloom restrained to avoid arcade neon.

## Hover / Click

Use `THREE.Raycaster` for hover and click. Raycast against the celestial body mesh. Reflect hover state in reticle, halo intensity, and small object response.

## Atmosphere

Represent atmosphere with a slightly larger sphere around the planet using transparent material or shader-like additive blending. Earth should have the strongest atmospheric read.

## Saturn Rings

Use `RingGeometry` or a textured `PlaneGeometry`. Rings need tilt, transparency, and uneven opacity so they do not look like a flat UI oval.

## Enceladus Plume

Use `THREE.Points` or small particles. The plume should appear from one pole and move subtly, suggesting jets of ice and water vapor.

## Collection

Use `localStorage` with:

- `discoveredIds`
- `discoveredAt`

Storage failures must not break the app.

## Screenshot

Use Playwright or available browser automation to save main view and collection screenshots under `test-results/screenshots`.

## QA

Check:

- `npm run build`
- console errors
- hover reticle
- click scan
- localStorage save
- reload persistence
- locked and unlocked collection cards
- mobile layout
