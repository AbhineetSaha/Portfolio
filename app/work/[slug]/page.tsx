import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasSpecimen, PyxTraceDemo, Specimen } from "../../components/specimens";
import { previews, sheets, type Project } from "../../content";
import { breadcrumbs, jsonLd, pageMeta } from "../../meta";
import { Blocks, Container, List, order as stagger, Ownership, Words } from "../../section";
import { formatDate, getNotes } from "../../writeups";

export function generateStaticParams() {
  return sheets.map((p) => ({ slug: p.slug }));
}

// Every project page is known at build time; anything else is a 404.
export const dynamicParams = false;

const find = (slug: string) => sheets.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  return pageMeta({
    title: project.name,
    description: project.description ?? project.lede ?? project.summary,
    path: `/work/${project.slug}`,
  });
}

/** Pages in reading order: the featured projects by rank, then the rest. */
const order = [...sheets].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99));

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = find((await params).slug);
  if (!project) notFound();
  const notes = await getNotes(project.slug);
  const i = order.indexOf(project);
  const next = order[(i + 1) % order.length];
  const { brief, detail } = project;

  return (
    <main id="main" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbs(["Work", "/work"], [project.name, `/work/${project.slug}`]))}
      />
      <Container className="pt-10 sm:pt-14">
        <Link href="/work" className="text-sm text-muted hover:text-ink">
          <span aria-hidden>← </span>All work
        </Link>

        <div className="mt-10 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
          <header className="lg:col-start-2">
            <p className="text-sm text-muted">
              {project.categories.join(", ")}
            </p>
            <h1 className="words enter-words mt-3 text-(length:--step-4) leading-none font-medium tracking-[-0.035em]">
              <Words text={project.name} />
            </h1>
            <p
              className="enter mt-5 max-w-[48ch] text-(length:--step-1) leading-snug text-balance"
              style={{ "--d": "220ms" } as React.CSSProperties}
            >
              {project.lede ?? project.tagline ?? project.summary}
            </p>
          </header>
          <Facts project={project} />

          <div className="mt-14 lg:col-start-2 [&>*:first-child]:mt-0">
            {hasSpecimen(project.slug) && (
              <div data-reveal="" className="unveil space-y-10">
                <Specimen slug={project.slug} />
                {project.slug === "pyxtrace" && <PyxTraceDemo />}
              </div>
            )}

            {brief && <AtAGlance project={project} />}

            <article className="mt-20 max-w-[68ch]">
              <h2 className="border-t border-ink pt-5 text-sm font-medium">The full story</h2>
              <div className="mt-8 space-y-10 leading-relaxed">
                <p className="text-ink/85">{project.summary}</p>
                {detail?.overview && detail.overview !== project.summary && (
                  <p className="text-ink/85">{detail.overview}</p>
                )}
                {detail?.problem && <Prose title="The problem" items={[detail.problem]} />}
                {detail?.contribution && <Prose title="What I did" items={detail.contribution} list />}
                {detail?.approach && <Prose title="How it works" items={detail.approach} list />}
                {detail?.challenges && <Prose title="Costs and limits" items={detail.challenges} list />}
                {project.body && <Blocks blocks={project.body} />}
                {detail?.limits && <Prose title="Known limits" items={detail.limits} list />}
              </div>
            </article>

            {project.revisions && project.revisions.length > 0 && (
              <section className="mt-20 max-w-[68ch]">
                <h2 className="border-t border-ink pt-5 text-sm font-medium">Who built what</h2>
                <div className="mt-6">
                  <Ownership revisions={project.revisions} />
                </div>
              </section>
            )}

            {notes.length > 0 && (
              <section id="notes" className="mt-20 max-w-[68ch] scroll-mt-20">
                <h2 className="border-t border-ink pt-5 text-sm font-medium">
                  Notes on this project
                </h2>
                <ol className="mt-4">
                  {notes.map((note, n) => (
                    <li key={note.slug} data-reveal="" style={stagger(n)} className="border-b border-rule">
                      <Link
                        href={`/work/${project.slug}/${note.slug}`}
                        data-cursor="Read the note"
                        className="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[7rem_1fr]"
                      >
                        <span className="text-sm text-muted tabular-nums">
                          {note.date ? formatDate(note.date) : note.period}
                        </span>
                        <span>
                          <span className="font-medium transition-colors group-hover:text-accent">{note.title}</span>
                          <span className="mt-1 block text-sm text-muted">{note.summary}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.related && project.related.length > 0 && (
              <p className="mt-12 text-sm">
                {project.related.map((r) => (
                  <Link key={r.href} href={r.href} className="link">{r.label}</Link>
                ))}
              </p>
            )}

            <nav aria-label="Next project" className="mt-24 border-t border-rule pt-6">
              <p className="text-sm text-muted">Next project</p>
              <p data-reveal="" className="words mt-2 text-(length:--step-3) leading-tight font-medium tracking-[-0.025em]">
                <Link
                  href={`/work/${next.slug}`}
                  data-cursor="Case study"
                  data-preview={next.slug in previews ? next.slug : undefined}
                  className="inline-block transition-colors hover:text-accent"
                >
                  <Words text={next.name} />
                </Link>
              </p>
            </nav>
          </div>
        </div>
      </Container>
    </main>
  );
}

function Facts({ project }: { project: Project }) {
  const rows = [
    ["Role", project.role],
    ["When", project.period ?? (project.year ? String(project.year) : null)],
    ["Team", project.team],
    ["Status", project.status],
    ["Stack", project.stack.length ? project.stack.join(", ") : null],
  ].filter((r): r is [string, string] => Boolean(r[1]));
  return (
    <aside className="mt-10 lg:sticky lg:top-20 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-1 lg:self-start">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-4 text-sm sm:grid-cols-4 lg:grid-cols-1">
        {rows.map(([term, value]) => (
          <div key={term} className={term === "Stack" ? "col-span-full" : ""}>
            <dt className="text-muted">{term}</dt>
            <dd className="mt-0.5 leading-snug">{value}</dd>
          </div>
        ))}
        {project.links.length > 0 && (
          <div className="col-span-full">
            <dt className="text-muted">Explore</dt>
            <dd className="mt-0.5 space-y-0.5">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} className="link block w-fit">
                  {l.label} <span aria-hidden>↗</span>
                </a>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </aside>
  );
}

/** The same questions answered for every featured project, in the same order. */
function AtAGlance({ project }: { project: Project }) {
  const brief = project.brief!;
  const rows: [string, React.ReactNode][] = [
    ["The problem", brief.problem],
    ["What I built", <List key="built" items={brief.built} />],
    ...(brief.decision ? [["The decision that mattered", brief.decision] as [string, string]] : []),
    ...(brief.outcome ? [["Where it stands", brief.outcome] as [string, string]] : []),
    ...(brief.limits ? [["What it can't do", brief.limits] as [string, string]] : []),
    ...(brief.notClaimed ? [["Not mine", brief.notClaimed] as [string, string]] : []),
  ];
  return (
    <section className="mt-20">
      <h2 className="border-t border-ink pt-5 text-sm font-medium">At a glance</h2>
      <dl className="mt-2 divide-y divide-rule">
        {rows.map(([term, value], n) => (
          <div key={term} data-reveal="" style={stagger(n)} className="grid gap-x-10 gap-y-2 py-5 md:grid-cols-[13rem_1fr]">
            <dt className="text-sm text-muted">{term}</dt>
            <dd className="max-w-[64ch] leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Prose({ title, items, list }: { title: string; items: string[]; list?: boolean }) {
  return (
    <section>
      <h3 className="text-(length:--step-1) font-medium tracking-tight">{title}</h3>
      <div className="mt-3 text-ink/85">
        {list ? <List items={items} /> : items.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}
