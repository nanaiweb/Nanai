import type { SiteData } from "./types";
import { fetchSiteDataFromContentful } from "@lib/contentful";

export async function loadSiteData(): Promise<SiteData> {
  return fetchSiteDataFromContentful();
}
