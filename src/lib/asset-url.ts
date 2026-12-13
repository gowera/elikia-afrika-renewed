export function assetUrl(url: string): string {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  return `${import.meta.env.BASE_URL}${url.slice(1)}`;
}