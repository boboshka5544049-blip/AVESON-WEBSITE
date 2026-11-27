import { getAllApps } from "./app_service.js";

export function searchApps(query) {
  const searchText = query.trim().toLowerCase();

  if (!searchText) {
    return getAllApps();
  }

  return getAllApps().filter(app => {
    const name = (app.name || "").toLowerCase();
    const description = (app.description || "").toLowerCase();
    const category = (app.category || "").toLowerCase();

    return (
      name.includes(searchText) ||
      description.includes(searchText) ||
      category.includes(searchText)
    );
  });
}

