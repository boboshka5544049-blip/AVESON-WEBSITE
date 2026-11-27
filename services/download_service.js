export function getDownloadUrl(app) {
  if (!app || typeof app.downloadUrl !== "string" || !app.downloadUrl.trim()) return null;
  try {
    const url = new URL(app.downloadUrl, window.location.href);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}
export function startDownload(app) {
  const url = getDownloadUrl(app);
  if (!url) return { success: false, message: "Download link is not available yet." };
  window.open(url, "_blank", "noopener,noreferrer");
  return { success: true, url };
}
