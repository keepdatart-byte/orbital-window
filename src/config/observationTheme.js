export const observationTheme = {
  activeSignalColor: "#8edcff",
  glowIntensity: 0.35,
  floorReflectionColor: "rgba(68, 165, 255, 0.18)",
  hudAccentColor: "#95ddff",
  scanPulseColor: "#b9f1ff"
};

export function themeFromObject(object, signalStrength = 0) {
  const color = object?.visual?.color ?? observationTheme.activeSignalColor;
  const strength = Math.max(0, Math.min(1, signalStrength / 100));
  return {
    activeSignalColor: color,
    glowIntensity: 0.18 + strength * 0.64,
    floorReflectionColor: color,
    hudAccentColor: color,
    scanPulseColor: color
  };
}

export function applyObservationTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty("--active-signal-color", theme.activeSignalColor);
  root.style.setProperty("--floor-reflection-color", theme.floorReflectionColor);
  root.style.setProperty("--scan-pulse-color", theme.scanPulseColor);
  root.style.setProperty("--hud-accent-color", theme.hudAccentColor);
  root.style.setProperty("--glow-intensity", String(theme.glowIntensity));
}

