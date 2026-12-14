import { sheets } from "../../content";
import { byline, card } from "../../og";

export { size, contentType } from "../../og";
export const alt = "Project";

export function generateStaticParams() {
  return sheets.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = sheets.find((p) => p.slug === slug)!;
  return card({
    eyebrow: `Work · ${project.categories.join(", ")}`,
    title: project.name,
    footer: project.tagline ?? byline,
  });
}
