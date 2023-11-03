const url = process.env.DIRECTUS_URL;

export function getAssetURL(id) {
  if (!id) return null;
  return `${url}/assets/${id}`;
}
