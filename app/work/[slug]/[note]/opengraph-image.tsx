import { sheets } from "../../../content";
import { byline, card } from "../../../og";
import { getNotes } from "../../../writeups";

export { size, contentType } from "../../../og";
export const alt = "Note";

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((note) => ({ slug: note.project, note: note.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string; note: string }> }) {
  const { slug, note: noteSlug } = await params;
  const note = (await getNotes(slug)).find((n) => n.slug === noteSlug)!;
  const project = sheets.find((p) => p.slug === slug)!;
  return card({ eyebrow: `Notes · ${project.name}`, title: note.title, footer: byline });
}
