import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { celestialObjects } from "../src/data/celestialObjects.js";
import { nasaFallbackImages } from "../src/data/nasaFallbackImages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "public", "nasa-assets");
const metadataPath = path.join(outputDir, "metadata.json");

async function searchNasa(query) {
  const params = new URLSearchParams({ q: query, media_type: "image", page_size: "6" });
  const response = await fetch(`https://images-api.nasa.gov/search?${params.toString()}`);
  if (!response.ok) throw new Error(`NASA search failed: ${response.status}`);
  const payload = await response.json();
  const item = payload.collection?.items?.find((entry) => entry.links?.some((link) => link.render === "image"));
  if (!item) throw new Error(`No image result for ${query}`);
  const data = item.data?.[0] ?? {};
  const image = item.links?.find((link) => link.render === "image") ?? item.links?.[0];
  return {
    title: data.title ?? query,
    description: data.description ?? "",
    nasaId: data.nasa_id ?? null,
    dateCreated: data.date_created ?? "",
    credit: data.center ? `NASA / ${data.center}` : "NASA",
    imageUrl: image?.href ?? "",
    sourceUrl: data.nasa_id ? `https://images.nasa.gov/details/${data.nasa_id}` : "https://images.nasa.gov/",
    keywords: data.keywords ?? []
  };
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  const records = {};

  for (const object of celestialObjects) {
    if (!object.discovery?.unlockable) continue;
    try {
      records[object.id] = await searchNasa(object.nasa?.searchQuery ?? object.name);
    } catch (error) {
      records[object.id] = {
        ...(nasaFallbackImages[object.id] ?? nasaFallbackImages.earth),
        fetchError: error.message
      };
    }
  }

  await fs.writeFile(metadataPath, JSON.stringify({
    generatedAt: new Date().toISOString(),
    source: "NASA Image and Video Library API with local fallbacks",
    records
  }, null, 2));
  console.log(`Wrote ${metadataPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

