import type { MetadataRoute } from "next";
import { publication, sheets, site } from "./content";
import { getNotes } from "./writeups";

// Required by output: "export"; this route is prerendered at build time.
export const dynamic = "force-static";

/** Canonical public URLs only: no redirected URLs, no fragments, nothing unpublished. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await getNotes();

  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...["/work", publication.route, "/notes"].map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...sheets.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...notes.map((note) => ({
      url: `${site.url}/work/${note.project}/${note.slug}`,
      ...(note.date && { lastModified: note.date }),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
