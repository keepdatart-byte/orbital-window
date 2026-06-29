const STORAGE_KEY = "orbital-window-collection";

export function loadCollection() {
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return { discoveredIds: [], discoveredAt: {} };
    const parsed = JSON.parse(raw);
    return {
      discoveredIds: Array.isArray(parsed.discoveredIds) ? parsed.discoveredIds : [],
      discoveredAt: parsed.discoveredAt && typeof parsed.discoveredAt === "object" ? parsed.discoveredAt : {}
    };
  } catch {
    return { discoveredIds: [], discoveredAt: {} };
  }
}

export function saveObject(objectId) {
  const collection = loadCollection();
  if (!collection.discoveredIds.includes(objectId)) {
    collection.discoveredIds.push(objectId);
    collection.discoveredAt[objectId] = new Date().toLocaleString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  try {
    window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(collection));
  } catch {
    // The app keeps working in private browsing or locked-down storage contexts.
  }

  return collection;
}

export function isDiscovered(collection, objectId) {
  return collection.discoveredIds.includes(objectId);
}
