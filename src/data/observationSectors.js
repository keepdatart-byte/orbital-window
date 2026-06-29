export const observationSectors = [
  {
    id: "earth-orbit",
    label: "EARTH ORBIT",
    shortLabel: "EARTH",
    focus: { azimuthDeg: 0, elevationDeg: -4 },
    hint: "Earth horizon, Moon, near-orbit signals"
  },
  {
    id: "inner-system",
    label: "INNER SYSTEM",
    shortLabel: "MARS",
    focus: { azimuthDeg: 24, elevationDeg: 8 },
    hint: "Sweep for a faint red planetary signal"
  },
  {
    id: "outer-system",
    label: "OUTER SYSTEM",
    shortLabel: "GIANTS",
    focus: { azimuthDeg: 36, elevationDeg: -4 },
    hint: "Gas giants and a rare ring signature"
  },
  {
    id: "deep-field",
    label: "DEEP FIELD",
    shortLabel: "DEEP",
    focus: { azimuthDeg: -42, elevationDeg: 22 },
    hint: "Nebula and galaxy-class signals"
  }
];

