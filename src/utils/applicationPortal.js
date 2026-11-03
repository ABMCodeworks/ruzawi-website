// Only a deliberately configured HTTPS destination can receive applicants.
// Never carry website query strings, fragments or form answers to the portal.
export function getApplicationPortalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return null;
    return url.href;
  } catch {
    return null;
  }
}
