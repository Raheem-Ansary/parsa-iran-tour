import type { MetadataRoute } from "next";
// Phase 1 content is unpublished in every locale.
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
