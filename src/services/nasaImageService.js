import { apiConfig } from "../config/apiConfig.js";
import { getFallbackImage } from "../data/nasaFallbackImages.js";
import { publicAsset } from "../utils/assets.js";

function normalizeItem(item, objectId) {
  const data = item.data?.[0] ?? {};
  const link = item.links?.find((entry) => entry.render === "image") ?? item.links?.[0];
  return {
    id: objectId,
    title: data.title ?? "NASA Image",
    description: data.description ?? "",
    nasaId: data.nasa_id ?? null,
    dateCreated: data.date_created ?? "",
    credit: data.center ? `NASA / ${data.center}` : "NASA",
    imageUrl: link?.href ?? "",
    sourceUrl: data.nasa_id ? `https://images.nasa.gov/details/${data.nasa_id}` : "https://images.nasa.gov/",
    keywords: data.keywords ?? []
  };
}

export async function searchNasaImages(query, objectId) {
  try {
    const params = new URLSearchParams({
      q: query,
      media_type: "image",
      page_size: "8"
    });
    const response = await fetch(`${apiConfig.nasaImageSearchUrl}?${params.toString()}`);
    if (!response.ok) throw new Error(`NASA image search failed: ${response.status}`);
    const payload = await response.json();
    const items = payload.collection?.items ?? [];
    const imageItem = items.find((item) => item.links?.some((link) => link.render === "image")) ?? items[0];
    if (!imageItem) return getFallbackImage(objectId);
    return normalizeItem(imageItem, objectId);
  } catch {
    return getFallbackImage(objectId);
  }
}

export function imageFromObject(object) {
  const fallback = getFallbackImage(object.id);
  return {
    ...fallback,
    title: object.nasa?.title ?? fallback.title,
    imageUrl: publicAsset(object.nasa?.localImage ?? fallback.imageUrl),
    nasaId: object.nasa?.nasaId ?? fallback.nasaId,
    credit: object.nasa?.credit ?? fallback.credit,
    sourceUrl: object.nasa?.sourceUrl ?? fallback.sourceUrl
  };
}
