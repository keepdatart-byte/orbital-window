const DEG_TO_RAD = Math.PI / 180;

export function skyPositionToVector(skyPosition, options = {}) {
  const {
    width = 4.8,
    height = 3.4,
    nearZ = -8,
    farZ = -24
  } = options;

  const azimuth = skyPosition.azimuthDeg * DEG_TO_RAD;
  const elevation = skyPosition.elevationDeg * DEG_TO_RAD;
  const depth = Math.min(1, Math.max(0, skyPosition.depth ?? 0.5));
  const x = Math.sin(azimuth) * width * (0.7 + depth * 0.55);
  const y = Math.sin(elevation) * height * (0.7 + depth * 0.42);
  const z = nearZ + (farZ - nearZ) * depth;
  return [x, y, z];
}

export const observationPositionNotes = {
  azimuthDeg: "Window-relative horizontal angle. Negative is left, positive is right.",
  elevationDeg: "Window-relative vertical angle. Negative is lower, positive is higher.",
  depth: "Pseudo-depth from 0 near / low orbit to 1 deep sky. This is not a full ephemeris coordinate."
};

