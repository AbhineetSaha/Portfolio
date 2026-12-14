import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, sheets, workPosts } from "../../../content";
import { breadcrumbs, jsonLd, pageMeta, person } from "../../../meta";
import { Blocks, Container } from "../../../section";
import { formatDate, getNotes, getWriteup } from "../../../writeups";

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((note) => ({ slug: note.project, note: note.slug }));
}

// Every note is known at build time; anything else is a 404.
export const dynamicParams = false;

async function find(projectSlug: string, noteSlug: string) {
  const project = sheets.find((p) => p.slug === projectSlug);
  const notes = project ? await getNotes(project.slug) : [];
  const index = notes.findIndex((n) => n.slug === noteSlug);
  if (!project || index === -1) return undefined;
  return { project, notes, index, note: notes[index] };
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]/[note]">): Promise<Metadata> {
  const { slug, note: noteSlug } = await params;
  const found = await find(slug, noteSlug);
  if (!found) return {};
  return pageMeta({
    title: found.note.title,
    description: found.note.summary,
    path: `/work/${found.project.slug}/${found.note.slug}`,
    type: "article",
    note: { publishedTime: found.note.date ?? undefined, tags: found.note.tags },
  });
}

export default async function NotePage({ params }: PageProps<"/work/[slug]/[note]">) {
  const { slug, note: noteSlug } = await params;
  const found = await find(slug, noteSlug);
  if (!found) notFound();
  const { project, notes, index, note } = found;

  const post = note.source.kind === "workPost" ? workPosts.find((p) => p.slug === note.slug) : undefined;
  const mdx = note.source.kind === "mdx" ? await getWriteup(project.slug, note.slug) : undefined;
  const next = notes[index + 1];
  const path = `/work/${project.slug}/${note.slug}`;
  const posting = {
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    image: `${site.url}${path}/opengraph-image`,
    ...(note.date && { datePublished: note.date }),
    keywords: note.tags.join(", "),
    author: { "@type": "Person", "@id": person["@id"], name: site.name, url: site.url },
    about: { "@type": "CreativeWork", name: project.name, url: `${site.url}/work/${project.slug}` },
  };

  return (
    <main id="main" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          posting,
          breadcrumbs(["Work", "/work"], [project.name, `/work/${project.slug}`], [note.title, path]),
        )}
      />
      <Container className="pt-10 sm:pt-14">
        <article className="mx-auto max-w-[42rem]">
          <Link href={`/work/${project.slug}#notes`} className="text-sm text-muted hover:text-ink">
            <span aria-hidden>← </span>
            {project.name}
          </Link>

          <header className="mt-10">
            <p className="text-sm text-muted">
              {note.date ? <time dateTime={note.date}>{formatDate(note.date)}</time> : note.period}
            </p>
            <h1 className="mt-3 text-(length:--step-3) leading-[1.08] font-medium tracking-[-0.025em] text-balance">
              {note.title}
            </h1>
            <p className="mt-5 text-(length:--step-1) leading-snug text-ink/80">{note.summary}</p>
          </header>

          <div className="mt-12 text-[1.0625rem] leading-relaxed text-ink/85">
            {post && <Blocks blocks={post.body} />}
            {mdx?.content}
          </div>

          <footer className="mt-16 border-t border-ink pt-6">
            <p className="text-sm text-muted">Tagged {note.tags.join(", ")}</p>
            {next ? (
              <p className="mt-8">
                <span className="block text-sm text-muted">Next note</span>
                <Link
                  href={`/work/${project.slug}/${next.slug}`}
                  className="mt-1 inline-block text-(length:--step-1) font-medium tracking-tight hover:text-accent"
                >
                  {next.title}
                </Link>
              </p>
            ) : (
              <p className="mt-8">
                <Link href={`/work/${project.slug}`} className="link">
                  Back to the {project.name} case study
                </Link>
              </p>
            )}
          </footer>
        </article>
      </Container>
    </main>
  );
}
