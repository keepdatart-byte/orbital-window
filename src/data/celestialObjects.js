export const celestialObjects = [
  {
    id: "earth",
    catalogNo: "OW-001",
    name: "Earth",
    jpName: "地球",
    type: "Planet",
    category: "home-planet",
    parent: "sun",
    distanceScale: "orbit",
    skyPosition: { azimuthDeg: 0, elevationDeg: -24, depth: 0.18 },
    visual: { size: 1, color: "#64c9ff", glow: 0.7, renderMode: "horizon" },
    nasa: {
      searchQuery: "Blue Marble Earth NASA",
      preferredSource: "NASA Earth Observatory",
      localImage: "/textures/nasa-earth-july-5400.jpg",
      nasaId: "blue-marble-next-generation",
      title: "Blue Marble: Next Generation",
      credit: "NASA Earth Observatory",
      sourceUrl: "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/"
    },
    discovery: { rarity: "Common", initiallyVisible: true, unlockable: true, signalBase: 0.86 },
    content: {
      shortCopy: "青い光は、海と大気がつくる生命のサイン。",
      scanText: "青く光る縁は大気。白い模様は雲。表面の約7割を海が覆う。",
      deepText: "地球低軌道から見る地平線では、大気が薄い青い膜として見える。"
    },
    fallbackColor: "#64c9ff",
    radius: 5.8,
    position: [0, -1.55, -11.8],
    rotationSpeed: 0.00035,
    presentation: "horizon",
    atmosphere: true,
    rings: false,
    plume: false
  },
  {
    id: "moon",
    catalogNo: "OW-002",
    name: "Moon",
    jpName: "月",
    type: "Moon",
    category: "natural-satellite",
    parent: "earth",
    distanceScale: "near",
    skyPosition: { azimuthDeg: -8, elevationDeg: 18, depth: 0.56 },
    visual: { size: 0.08, color: "#d8d8d8", glow: 0.25, renderMode: "sphere" },
    nasa: {
      searchQuery: "Moon NASA",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA00405/PIA00405~thumb.jpg",
      nasaId: "PIA00405",
      title: "The Moon",
      credit: "NASA",
      sourceUrl: "https://images.nasa.gov/details/PIA00405"
    },
    discovery: { rarity: "Common", initiallyVisible: true, unlockable: true, signalBase: 0.62 },
    content: {
      shortCopy: "いつも同じ顔を向ける、地球の静かな相棒。",
      scanText: "月は地球と潮汐ロックしているため、地球からはほぼ同じ面しか見えない。",
      deepText: "月の位相は、太陽・地球・月の位置関係で変化して見える。"
    },
    texture: "/textures/moon.jpg",
    thumbnail: "/textures/thumbs/moon.jpg",
    fallbackColor: "#c7c9ce",
    radius: 0.38,
    position: [-1.25, 1.62, -11.8],
    rotationSpeed: 0.0012,
    atmosphere: false,
    rings: false,
    plume: false
  },
  {
    id: "mars",
    catalogNo: "OW-003",
    name: "Mars",
    jpName: "火星",
    type: "Planet",
    category: "terrestrial-planet",
    parent: "sun",
    distanceScale: "far",
    skyPosition: { azimuthDeg: 24, elevationDeg: 8, depth: 0.78 },
    visual: { size: 0.035, color: "#d66b48", glow: 0.42, renderMode: "signal-dot" },
    nasa: {
      searchQuery: "Mars NASA planet",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA04591/PIA04591~thumb.jpg",
      nasaId: "PIA04591",
      title: "Mars, the Red Planet",
      credit: "NASA/JPL",
      sourceUrl: "https://images.nasa.gov/details/PIA04591"
    },
    discovery: { rarity: "Common", initiallyVisible: false, unlockable: true, signalBase: 0.26 },
    content: {
      shortCopy: "赤い砂の下に、水の記憶を残す惑星。",
      scanText: "火星の赤い色は、表面の鉄分が酸化した成分によるもの。",
      deepText: "火星には巨大火山オリンポス山や、ヴァレス・マリネリス峡谷がある。"
    },
    texture: "/textures/mars.jpg",
    thumbnail: "/textures/thumbs/mars.jpg",
    fallbackColor: "#bc593d",
    radius: 0.18,
    position: [9.8, 2.6, -17.5],
    rotationSpeed: 0.0018,
    atmosphere: false,
    rings: false,
    plume: false
  },
  {
    id: "jupiter",
    catalogNo: "OW-004",
    name: "Jupiter",
    jpName: "木星",
    type: "Planet",
    category: "gas-giant",
    parent: "sun",
    distanceScale: "very-far",
    skyPosition: { azimuthDeg: -31, elevationDeg: -2, depth: 0.86 },
    visual: { size: 0.046, color: "#d7a36a", glow: 0.36, renderMode: "signal-dot" },
    nasa: {
      searchQuery: "Jupiter NASA",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA02873/PIA02873~thumb.jpg",
      nasaId: "PIA02873",
      title: "Jupiter",
      credit: "NASA/JPL",
      sourceUrl: "https://images.nasa.gov/details/PIA02873"
    },
    discovery: { rarity: "Rare", initiallyVisible: false, unlockable: true, signalBase: 0.2 },
    content: {
      shortCopy: "この縞模様は、巨大なガスの嵐そのもの。",
      scanText: "木星の縞模様は固体の地面ではなく、雲の帯と大気の流れによって見えている。",
      deepText: "大赤斑は地球より大きい巨大な嵐として知られている。"
    },
    texture: "/textures/jupiter.jpg",
    thumbnail: "/textures/thumbs/jupiter.jpg",
    fallbackColor: "#d7a36a",
    radius: 0.2,
    position: [11.4, 1.4, -19.5],
    rotationSpeed: 0.003,
    atmosphere: false,
    rings: false,
    plume: false
  },
  {
    id: "saturn",
    catalogNo: "OW-005",
    name: "Saturn",
    jpName: "土星",
    type: "Planet",
    category: "ringed-planet",
    parent: "sun",
    distanceScale: "very-far",
    skyPosition: { azimuthDeg: 37, elevationDeg: -8, depth: 0.9 },
    visual: { size: 0.05, color: "#cfb27b", glow: 0.38, renderMode: "saturn" },
    nasa: {
      searchQuery: "Saturn NASA rings",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA03152/PIA03152~thumb.jpg",
      nasaId: "PIA03152",
      title: "Saturn and its Rings",
      credit: "NASA/JPL",
      sourceUrl: "https://images.nasa.gov/details/PIA03152"
    },
    discovery: { rarity: "Rare", initiallyVisible: false, unlockable: true, signalBase: 0.18 },
    content: {
      shortCopy: "輪は一枚の板ではなく、無数の氷と岩の粒でできている。",
      scanText: "土星のリングは氷や岩石の小さな粒が無数に集まってできている。",
      deepText: "遠景でもリングの存在がわかるため、見つけた時の喜びが大きい観測対象。"
    },
    texture: "/textures/saturn.jpg",
    thumbnail: "/textures/thumbs/saturn.jpg",
    fallbackColor: "#cfb27b",
    radius: 0.18,
    position: [10.6, 0.6, -18.2],
    rotationSpeed: 0.0024,
    atmosphere: false,
    rings: true,
    plume: false
  },
  {
    id: "orion-nebula",
    catalogNo: "OW-006",
    name: "Orion Nebula",
    jpName: "オリオン大星雲",
    type: "Nebula",
    category: "stellar-nursery",
    parent: "milky-way",
    distanceScale: "deep-sky",
    skyPosition: { azimuthDeg: -42, elevationDeg: 21, depth: 0.98 },
    visual: { size: 0.1, color: "#9dc7ff", glow: 0.32, renderMode: "nebula" },
    nasa: {
      searchQuery: "Orion Nebula NASA",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA01322/PIA01322~thumb.jpg",
      nasaId: "PIA01322",
      title: "Orion Nebula",
      credit: "NASA",
      sourceUrl: "https://images.nasa.gov/details/PIA01322"
    },
    discovery: { rarity: "Epic", initiallyVisible: false, unlockable: true, signalBase: 0.12 },
    content: {
      shortCopy: "淡い光の雲は、星が生まれる場所。",
      scanText: "星雲はガスや塵が集まった領域で、新しい星が形成されることがある。",
      deepText: "オリオン大星雲は肉眼でも見える代表的な星形成領域として知られている。"
    },
    fallbackColor: "#9dc7ff",
    radius: 0.22,
    position: [-12, 4, -24],
    rotationSpeed: 0.0003,
    atmosphere: false,
    rings: false,
    plume: false
  },
  {
    id: "andromeda",
    catalogNo: "OW-007",
    name: "Andromeda Galaxy",
    jpName: "アンドロメダ銀河",
    type: "Galaxy",
    category: "galaxy",
    parent: "local-group",
    distanceScale: "deep-sky",
    skyPosition: { azimuthDeg: 44, elevationDeg: 24, depth: 1 },
    visual: { size: 0.085, color: "#d8e6ff", glow: 0.28, renderMode: "galaxy" },
    nasa: {
      searchQuery: "Andromeda Galaxy NASA",
      preferredSource: "NASA Image and Video Library",
      localImage: "https://images-assets.nasa.gov/image/PIA04921/PIA04921~thumb.jpg",
      nasaId: "PIA04921",
      title: "Andromeda Galaxy",
      credit: "NASA",
      sourceUrl: "https://images.nasa.gov/details/PIA04921"
    },
    discovery: { rarity: "Epic", initiallyVisible: false, unlockable: true, signalBase: 0.1 },
    content: {
      shortCopy: "星ではなく、無数の星を抱えた別の銀河。",
      scanText: "遠くの淡い光は単独の星ではなく、銀河全体の光として見えている。",
      deepText: "アンドロメダ銀河は天の川銀河に近い大型銀河で、将来的に接近すると考えられている。"
    },
    fallbackColor: "#d8e6ff",
    radius: 0.2,
    position: [12, 4, -25],
    rotationSpeed: 0.00025,
    atmosphere: false,
    rings: false,
    plume: false
  }
];

export function getObjectCopy(object) {
  return {
    shortCopy: object.content?.shortCopy ?? object.shortCopy,
    scanText: object.content?.scanText ?? object.scanText,
    deepText: object.content?.deepText ?? object.deepText
  };
}
