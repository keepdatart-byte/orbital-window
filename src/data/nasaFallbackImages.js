export const nasaFallbackImages = {
  earth: {
    id: "earth",
    title: "Blue Marble: Next Generation",
    description: "A NASA Earth Observatory global view used as the main Earth horizon source.",
    nasaId: "blue-marble-next-generation",
    dateCreated: "2004-07",
    credit: "NASA Earth Observatory",
    imageUrl: "/textures/nasa-earth-july-5400.jpg",
    sourceUrl: "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/",
    keywords: ["Earth", "Blue Marble", "NASA"]
  },
  moon: {
    id: "moon",
    title: "The Moon",
    description: "Fallback Moon reference from NASA imagery.",
    nasaId: "PIA00405",
    dateCreated: "",
    credit: "NASA",
    imageUrl: "https://images-assets.nasa.gov/image/PIA00405/PIA00405~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA00405",
    keywords: ["Moon", "NASA"]
  },
  mars: {
    id: "mars",
    title: "Mars, the Red Planet",
    description: "Fallback Mars reference from NASA imagery.",
    nasaId: "PIA04591",
    dateCreated: "",
    credit: "NASA/JPL",
    imageUrl: "https://images-assets.nasa.gov/image/PIA04591/PIA04591~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA04591",
    keywords: ["Mars", "NASA"]
  },
  jupiter: {
    id: "jupiter",
    title: "Jupiter",
    description: "Fallback Jupiter reference from NASA imagery.",
    nasaId: "PIA02873",
    dateCreated: "",
    credit: "NASA/JPL",
    imageUrl: "https://images-assets.nasa.gov/image/PIA02873/PIA02873~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA02873",
    keywords: ["Jupiter", "NASA"]
  },
  saturn: {
    id: "saturn",
    title: "Saturn and its Rings",
    description: "Fallback Saturn reference from NASA imagery.",
    nasaId: "PIA03152",
    dateCreated: "",
    credit: "NASA/JPL",
    imageUrl: "https://images-assets.nasa.gov/image/PIA03152/PIA03152~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA03152",
    keywords: ["Saturn", "rings", "NASA"]
  },
  "orion-nebula": {
    id: "orion-nebula",
    title: "Orion Nebula",
    description: "Fallback nebula reference from NASA imagery.",
    nasaId: "PIA01322",
    dateCreated: "",
    credit: "NASA",
    imageUrl: "https://images-assets.nasa.gov/image/PIA01322/PIA01322~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA01322",
    keywords: ["Orion Nebula", "NASA"]
  },
  andromeda: {
    id: "andromeda",
    title: "Andromeda Galaxy",
    description: "Fallback galaxy reference from NASA imagery.",
    nasaId: "PIA04921",
    dateCreated: "",
    credit: "NASA",
    imageUrl: "https://images-assets.nasa.gov/image/PIA04921/PIA04921~thumb.jpg",
    sourceUrl: "https://images.nasa.gov/details/PIA04921",
    keywords: ["Andromeda", "Galaxy", "NASA"]
  }
};

export function getFallbackImage(objectId) {
  return nasaFallbackImages[objectId] ?? nasaFallbackImages.earth;
}

