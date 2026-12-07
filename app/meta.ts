import type { Metadata } from "next";
import { links, publication, site } from "./content";

/**
 * Per-route metadata. Every route sets its own canonical, because metadata
 * merges shallowly and the root layout's canonical would otherwise point every
 * page at the homepage. Setting openGraph replaces the inherited one, image
 * included, so the site card is named explicitly.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  note,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /**
   * Write-ups and log entries only: they are Abhineet's own writing, so they
   * carry an author. Project pages and the research page never do, because the work
   * they describe is often shared.
   */
  note?: { publishedTime?: string; tags: string[] };
}): Metadata {
  const shared = {
    title: `${title} — ${site.name}`,
    description,
    url: `${site.url}${path}`,
    siteName: site.name,
    images: "/opengraph-image",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph:
      type === "article"
        ? {
            ...shared,
            type,
            ...(note && {
              publishedTime: note.publishedTime,
              authors: [site.name],
              tags: note.tags,
            }),
          }
        : { ...shared, type },
    twitter: {
      card: "summary_large_image",
      title: shared.title,
      description,
      images: "/opengraph-image",
    },
  };
}

/** The one Person node; every other schema points at it by @id. */
export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  email: `mailto:${links.email}`,
  sameAs: [links.github, links.linkedin, links.leetcode],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Andhra Pradesh" },
  subjectOf: { "@type": "ScholarlyArticle", sameAs: `https://doi.org/${publication.doi}` },
};

/** Home › Work › … as a BreadcrumbList; pass [name, path] pairs after Home. */
export const breadcrumbs = (...trail: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${site.url}${path}`,
  })),
});

/** For <script type="application/ld+json">; escapes `<` so content can't close the tag. */
export const jsonLd = (...nodes: object[]) => ({
  __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c"),
});
