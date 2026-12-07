import fs from "node:fs";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { sheets, workPosts, type Visibility } from "./content";
import { components } from "./mdx-components";

/**
 * Write-ups are MDX files under content/projects/<project-slug>/. The filename
 * is the URL slug, so content/projects/pyxtrace/foo.mdx is served at
 * /work/pyxtrace/foo. A project with no folder simply has no write-ups, and
 * only public projects with a page are read. Files are read and compiled at
 * build time; every page stays static.
 *
 * Every file starts with frontmatter:
 *
 *   ---
 *   title: Counting instead of timing
 *   description: One line, shown in listings and as the meta description.
 *   date: 2026-10-01
 *   tags: [Python, CI]
 *   ---
 */

export type Writeup = {
  project: string;
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  tags: string[];
};

const root = path.join(process.cwd(), "content", "projects");

function slugsFor(project: string): string[] {
  const dir = path.join(root, project);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}

async function load(project: string, slug: string) {
  const source = fs.readFileSync(path.join(root, project, `${slug}.mdx`));
  const { content, frontmatter } = await compileMDX({
    source,
    components,
    options: {
      parseFrontmatter: true,
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
  });
  return { content, meta: parse(project, slug, frontmatter) };
}

/** Fails the build on a malformed file rather than rendering a broken page. */
function parse(
  project: string,
  slug: string,
  fm: Record<string, unknown> = {},
): Writeup {
  const where = `content/projects/${project}/${slug}.mdx`;
  const { title, description, date, tags = [] } = fm;

  if (typeof title !== "string" || !title)
    throw new Error(`${where}: frontmatter needs a title`);
  if (typeof description !== "string" || !description)
    throw new Error(`${where}: frontmatter needs a description`);

  // The YAML parser leaves dates as strings, but accept a Date in case that
  // ever changes.
  const iso =
    date instanceof Date ? date.toISOString().slice(0, 10) : String(date ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso))
    throw new Error(`${where}: frontmatter date must be YYYY-MM-DD`);

  if (!Array.isArray(tags) || tags.some((t) => typeof t !== "string"))
    throw new Error(`${where}: frontmatter tags must be a list of strings`);

  return { project, slug, title, description, date: iso, tags };
}

/** One project's write-ups, newest first. */
export async function getWriteups(project: string): Promise<Writeup[]> {
  if (!sheets.some((p) => p.slug === project)) return [];
  const all = await Promise.all(
    slugsFor(project).map(async (slug) => (await load(project, slug)).meta),
  );
  return all.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getWriteup(project: string, slug: string) {
  if (!sheets.some((p) => p.slug === project)) return undefined;
  if (!slugsFor(project).includes(slug)) return undefined;
  return load(project, slug);
}

/** A write-up or log entry. One project has many notes; a note belongs to one project. */
export type Note = {
  slug: string;
  project: string;
  title: string;
  date: string | null;
  period?: string;
  summary: string;
  source: { kind: "mdx"; path: string } | { kind: "workPost"; slug: string };
  tags: string[];
  evidence: string[];
  visibility: Visibility;
};

/** Every public note: the Profound CMS work log (oldest first), then each project's MDX. */
export async function getNotes(project?: string): Promise<Note[]> {
  const log: Note[] = workPosts.map((post) => ({
    slug: post.slug,
    project: "profound-cms",
    title: post.title,
    date: null,
    period: post.period,
    summary: post.dek,
    source: { kind: "workPost", slug: post.slug },
    tags: post.tags,
    evidence: post.evidence,
    visibility: "public",
  }));
  const mdx = (
    await Promise.all(sheets.map((p) => getWriteups(p.slug)))
  ).flat().map(
    (w): Note => ({
      slug: w.slug,
      project: w.project,
      title: w.title,
      date: w.date,
      summary: w.description,
      source: { kind: "mdx", path: `content/projects/${w.project}/${w.slug}.mdx` },
      tags: w.tags,
      evidence: [],
      visibility: "public",
    }),
  );
  // A note is rendered only if both it and its parent project are public.
  return [...log, ...mdx].filter(
    (note) =>
      note.visibility === "public" &&
      sheets.some((p) => p.slug === note.project) &&
      (!project || note.project === project),
  );
}

/** "2026-10-01" → "1 Oct 2026". Parsed as UTC so the day never shifts. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
