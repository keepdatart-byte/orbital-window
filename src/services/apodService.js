import { apiConfig } from "../config/apiConfig.js";
import { getFallbackImage } from "../data/nasaFallbackImages.js";

export async function fetchApod() {
  try {
    const params = new URLSearchParams({ api_key: apiConfig.nasaApiKey, thumbs: "true" });
    const response = await fetch(`${apiConfig.nasaApodUrl}?${params.toString()}`);
    if (!response.ok) throw new Error(`APOD failed: ${response.status}`);
    const apod = await response.json();
    if (apod.media_type !== "image") return localDailyFallback();
    return {
      title: apod.title,
      explanation: apod.explanation,
      date: apod.date,
      url: apod.url,
      hdurl: apod.hdurl,
      credit: apod.copyright ? `NASA / ${apod.copyright}` : "NASA APOD"
    };
  } catch {
    return localDailyFallback();
  }
}

export function localDailyFallback(date = new Date()) {
  const candidates = [
    getFallbackImage("orion-nebula"),
    getFallbackImage("andromeda"),
    getFallbackImage("saturn"),
    getFallbackImage("jupiter")
  ];
  const key = date.toISOString().slice(0, 10).replaceAll("-", "");
  const index = Number(key) % candidates.length;
  const selected = candidates[index];
  return {
    title: selected.title,
    explanation: selected.description,
    date: date.toISOString().slice(0, 10),
    url: selected.imageUrl,
    hdurl: selected.imageUrl,
    credit: selected.credit,
    sourceUrl: selected.sourceUrl
  };
}

