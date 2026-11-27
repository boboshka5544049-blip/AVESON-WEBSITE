export function getDownloadUrl(app) {
  if (!app || !app.downloadUrl) {
    return null;
  }

  return app.downloadUrl;
}

export function startDownload(app) {
  const url = getDownloadUrl(app);

  if (!url) {
    return {
      success: false,
      message: "Download link is not available."
    };
  }

  return {
    success: true,
    url
  };
}

