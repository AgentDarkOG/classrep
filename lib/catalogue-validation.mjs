const categories = new Set(["Motorcycles", "Parts", "Riding gear", "Repair service", "Rider learning"]);
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function allowedImage(value) {
  if (value === "") return true;
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.endsWith(".public.blob.vercel-storage.com") && !url.username && !url.password;
  } catch { return false; }
}

export function isValidStoredListing(item) {
  return Boolean(item && typeof item === "object" && !Array.isArray(item) &&
    typeof item.id === "string" && idPattern.test(item.id) &&
    typeof item.name === "string" && item.name.trim().length > 0 && item.name.length <= 90 &&
    categories.has(item.category) &&
    (item.category !== "Motorcycles" || (typeof item.image === "string" && item.image.length > 0)) &&
    Number.isSafeInteger(item.price) && item.price >= 1 &&
    typeof item.description === "string" && item.description.trim().length > 0 && item.description.length <= 500 &&
    allowedImage(item.image) &&
    typeof item.createdAt === "string" && Number.isFinite(Date.parse(item.createdAt)));
}
