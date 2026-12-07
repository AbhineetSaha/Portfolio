import Link from "next/link";
import { CopyButton } from "./components/copy-button";
import { Takeoff } from "./components/flight";
import { hasSpecimen, Specimen, StatusBoard } from "./components/specimens";
import { StackMap } from "./components/stack-map";
import {
  about,
  alsoBuilt,
  certifications,
  citation,
  contact,
  experience,
  flagships,
  headline,
  intro,
  links,
  now,
  previews,
  principles,
  publication,
  register,
  site,
  stackMap,
  type Project,
} from "./content";
import { jsonLd, person } from "./meta";
import { ResumeButton } from "./resume";
import { Container, List, order, Section, Words } from "./section";
import { getNotes } from "./writeups";

/** The hero's load sequence: each part's delay. */
const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** What the pointer label says over a link, by where it goes. */
const cue = (href: string) =>
  href.startsWith("http") ? `${new URL(href).hostname.replace(/^www\./, "")} ↗` : "Case study";

/** Projects whose screenshot is already on the page don't preview it again. */
const preview = (slug: string) => (slug in previews && slug !== "unirgb" ? slug : undefined);

export default async function Home() {
  const notes = await getNotes();
  const noteCount = (slug: string) => notes.filter((n) => n.project === slug).length;
  const featuredSlugs = new Set([...flagships, ...alsoBuilt].map((p) => p.slug));
  // Shown elsewhere on the page: the publication, PostDock (Experience) and the two in-progress tools.
  const shown = new Set([...featuredSlugs, publication.slug, "postdock", "doc-extract-service", "tenantscope"]);
  const rest = register.filter((r) => !shown.has(r.slug));
  const years = [...new Set(rest.map((r) => r.year))];
  const pickedNotes = [
    "route-binding-migration",
    "counting-instead-of-timing",
    "query-performance",
    "making-the-counts-exact",
    "test-suite",
  ]
    .map((slug) => notes.find((n) => n.slug === slug))
    .filter((n) => n !== undefined);

  return (
    <main id="main" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({ "@type": "ProfilePage", url: site.url, mainEntity: person })}
      />
      {/* First impression: who, what, and the proof, before any scrolling. Plays once, on load. */}
      <Container className="pt-10 sm:pt-20">
        <p className="enter font-medium tracking-tight sm:text-(length:--step-1)">
          {site.name}
          <span className="text-muted">, software engineer in {site.location}</span>
        </p>
        <h1 className="words enter-words mt-4 max-w-[21ch] text-(length:--step-4) leading-[1.02] font-medium tracking-[-0.035em] text-balance sm:mt-5">
          <Words text={headline} />
        </h1>
        <div className="mt-6 grid gap-10 sm:mt-10 lg:mt-14 lg:grid-cols-[1fr_27rem] lg:items-end lg:gap-16">
          {/* Phones: summary, then the buttons, so both fit the first screen. Wider: paragraph before buttons. */}
          <div className="flex max-w-[58ch] flex-col">
            <p className="enter text-(length:--step-1) leading-snug" style={at(300)}>
              {intro[0]}
            </p>
            <p className="enter order-last mt-6 leading-relaxed text-ink/80 sm:order-none sm:mt-4" style={at(440)}>
              {intro[1]}
            </p>
            <div className="enter mt-6 flex flex-wrap items-center gap-3 text-sm sm:mt-8" style={at(380)}>
              <a data-magnetic href={`mailto:${links.email}`} className="btn-solid px-4 py-2.5">
                Email me
              </a>
              <ResumeButton label="Read my résumé" className="btn-line px-4 py-2.5" />
              <span className="flex gap-4 sm:ml-2">
                <a className="link text-muted" href={links.github}>GitHub</a>
                <a className="link text-muted" href={links.linkedin}>LinkedIn</a>
              </span>
            </div>
          </div>
          <div className="enter" style={at(200)}>
            <StatusBoard />
          </div>
        </div>
        <a href="#work" className="cue mt-10 hidden items-center gap-3 text-sm text-muted transition-colors hover:text-ink lg:inline-flex">
          <span aria-hidden className="cue-line block h-9 w-px bg-current" />
          <span className="enter" style={at(1000)}>Four projects below</span>
        </a>
      </Container>

      {/* Proof: four projects, each with something to look at rather than imagine. */}
      <section id="work" data-spy="Selected work" aria-labelledby="work-label" className="mt-44 sm:mt-52 lg:mt-64">
        <Container>
          <div className="relative pt-5 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
            <span aria-hidden data-reveal="" className="draw-x absolute inset-x-0 top-0 h-px bg-ink" />
            {/* This rule is the runway: the plane takes off from it into the sky above. */}
            <Takeoff />
            <h2 id="work-label" data-reveal="" style={order(1)} className="text-sm font-medium">
              Selected work
            </h2>
            <div className="mt-6 lg:mt-0">
              <p
                data-reveal=""
                className="words max-w-[22ch] text-(length:--step-3) leading-[1.08] font-medium tracking-[-0.025em] text-balance"
              >
                <Words text="Four projects, and exactly what was mine in each." />
              </p>
              <p data-reveal="" style={order(2)} className="mt-4 max-w-[60ch] leading-relaxed text-muted">
                Two are products other people own, where I was one of the engineers. Two
                are my own open-source tools. Each one says what I built, the decision
                that mattered, and what it still can&rsquo;t do.
              </p>
            </div>
          </div>
          <div className="mt-16 space-y-28 sm:space-y-36">
            {flagships.map((project) => (
              <Flagship key={project.slug} project={project} notes={noteCount(project.slug)} />
            ))}
          </div>
        </Container>
      </section>

      <Section id="also-built" label="Also built">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
          {alsoBuilt.map((project) => (
            <article key={project.slug} className="md:col-span-2">
              <div className={hasSpecimen(project.slug) ? "grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start" : "max-w-[60ch]"}>
                <div data-reveal="">
                  <h3 className="text-(length:--step-2) font-medium tracking-tight">
                    <Link href={`/work/${project.slug}`} data-cursor="Case study" className="hover:text-accent">
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {project.role}, {project.period ?? project.year}
                  </p>
                  <p className="mt-4 leading-relaxed">{project.lede}</p>
                  <p className="mt-3 leading-relaxed text-ink/75">{project.brief?.problem}</p>
                  {project.brief?.limits && (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      Known limits: {project.brief.limits.charAt(0).toLowerCase() + project.brief.limits.slice(1)}
                    </p>
                  )}
                  <ProjectLinks project={project} notes={noteCount(project.slug)} />
                </div>
                {hasSpecimen(project.slug) && (
                  <div data-reveal="" style={order(2)} className="unveil">
                    <Specimen slug={project.slug} />
                  </div>
                )}
              </div>
            </article>
          ))}
          <div data-reveal="" className="border-t border-rule pt-6 md:col-span-2">
            <p className="text-sm text-muted">In progress</p>
            <ul className="mt-3 grid gap-6 md:grid-cols-2">
              {["doc-extract-service", "tenantscope"].map((slug) => {
                const p = register.find((r) => r.slug === slug)!;
                return (
                  <li key={slug}>
                    <Link href={p.href} data-cursor="Case study" className="font-medium hover:text-accent">
                      {p.name}
                    </Link>
                    <p className="mt-1 leading-relaxed text-ink/80">{p.summary}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      {/* Depth: how the work above was approached, each claim pointing back at it. */}
      <Section
        id="approach"
        label="How I work"
        title="Four habits, each with the project that shows it."
      >
        <ol className="grid gap-px bg-rule sm:grid-cols-2">
          {principles.map((p, i) => (
            <li
              key={p.title}
              data-reveal=""
              style={order(i)}
              className="bg-paper py-6 sm:px-6 sm:first:pl-0 sm:[&:nth-child(3)]:pl-0"
            >
              <p className="text-(length:--step-1) leading-snug font-medium tracking-tight text-balance">{p.title}</p>
              <p className="mt-3 leading-relaxed text-ink/75">{p.body}</p>
              <Link href={p.href} className="link mt-4 inline-block text-sm text-muted">
                See it in {flagships.find((f) => `/work/${f.slug}` === p.href)?.name}
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      {/* The tools, tied back to the projects above. */}
      <Section
        id="stack"
        label="Stack"
        intro={
          <>
            Every tool here is in the stack of a project on this page. On products other
            people own, it&rsquo;s the stack I worked in, not one I chose.
          </>
        }
      >
        <div data-reveal="">
          <StackMap projects={stackMap.projects} groups={stackMap.groups} />
        </div>
      </Section>

      {/* Credibility: a timeline drawn down the middle of the viewport as you read it. */}
      <Section id="experience" label="Experience">
        <div className="tl">
          <span aria-hidden className="tl-track" />
          <span aria-hidden className="tl-line" />
          <ol>
            {experience.map((item, i) => {
              const external = item.href?.startsWith("http");
              const current = /now|current/i.test(item.period);
              return (
                <li
                  key={item.org}
                  data-reveal=""
                  style={order(i)}
                  className="tl-row group relative grid gap-x-8 gap-y-1 border-b border-rule py-4 pl-6 sm:grid-cols-[9rem_1fr] sm:pl-0"
                >
                  <span aria-hidden className="tl-node" data-now={current ? "" : undefined} />
                  <p className="font-mono text-xs leading-6 text-muted tabular-nums transition-colors group-hover:text-ink">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="font-medium">
                      {item.href ? (
                        <a href={item.href} data-cursor={cue(item.href)} className="hover:text-accent">
                          {item.org}
                          {external && <span aria-hidden className="text-muted"> ↗</span>}
                        </a>
                      ) : (
                        item.org
                      )}
                      <span className="font-normal text-muted">, {item.role}</span>
                    </h3>
                    {item.body && (
                      <p className="mt-1 max-w-[64ch] leading-relaxed text-ink/80">{item.body}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div data-reveal="" className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-[9rem_1fr]">
          <p className="text-sm text-muted">Certifications</p>
          <ul className="space-y-1 text-ink/85">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.url ? <a href={c.url} className="hover:text-accent">{c.name}</a> : c.name}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="research" label="Research">
        <article className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div data-reveal="">
            <p className="text-sm text-muted">
              {publication.venue}, {publication.year} · open access
            </p>
            <h3 className="mt-3 max-w-[40ch] text-(length:--step-2) leading-tight font-medium tracking-tight">
              <Link href={publication.route} data-cursor="Paper and results" className="hover:text-accent">
                {publication.title}
              </Link>
            </h3>
            <p className="mt-4 text-ink/80">
              {publication.authors.map((a, i) => (
                <span key={a.name}>
                  {i > 0 && ", "}
                  <span className={a.isSelf ? "font-medium text-ink underline decoration-accent decoration-2 underline-offset-4" : ""}>
                    {a.name}
                  </span>
                </span>
              ))}
            </p>
            <p className="mt-4 max-w-[62ch] leading-relaxed text-ink/80">
              Second Author.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {publication.links.slice(0, 2).map((l) => (
                <a key={l.href} className="link" href={l.href}>{l.label}</a>
              ))}
              <CopyButton text={citation} label="Copy citation" className="link text-muted" />
              <Link className="link text-muted" href={publication.route}>Results and details</Link>
            </div>
          </div>
          <table data-reveal="" style={order(2)} className="self-start text-sm">
            <caption className="pb-2 text-left text-muted">Published results</caption>
            <thead>
              <tr className="border-b border-ink text-left">
                <th scope="col" className="py-1.5 pr-3 font-normal text-muted"><span className="sr-only">Measure</span></th>
                <th scope="col" className="py-1.5 pr-3 font-normal text-muted">MLT-2019</th>
                <th scope="col" className="py-1.5 font-normal text-muted">ReCTS</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {publication.results.map((r) => (
                <tr key={r.measure} className="border-b border-rule">
                  <th scope="row" className="py-2 pr-3 text-left font-sans text-sm font-normal">{r.measure}</th>
                  <td className="py-2 pr-3 tabular-nums">{r.mlt2019}</td>
                  <td className="py-2 tabular-nums">{r.rects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </Section>

      <Section
        id="notes"
        label="Notes"
        intro={
          <>
            Long-form write-ups of individual pieces of work: what broke, what I changed,
            and what I&rsquo;d do differently.{" "}
            <Link href="/notes" className="link text-ink">All {notes.length} notes</Link>
          </>
        }
      >
        <ul>
          {pickedNotes.map((note, i) => (
            <li key={note.slug} data-reveal="" style={order(i)} className="border-b border-rule">
              <Link
                href={`/work/${note.project}/${note.slug}`}
                data-cursor="Read the note"
                className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[9rem_1fr]"
              >
                <span className="text-sm text-muted sm:pt-0.5">
                  {flagships.find((p) => p.slug === note.project)?.name}
                </span>
                <span>
                  <span className="font-medium transition-colors group-hover:text-accent">{note.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{note.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="archive"
        label="Everything else"
        intro={
          <>
            Prototypes, coursework, take-homes and small contributions, newest first.{" "}
            <Link href="/work" className="link text-ink">The full archive, with filters</Link>
          </>
        }
      >
        <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {years.map((year, i) => (
            <div key={year ?? "undated"} data-reveal="" style={order(i)}>
              <p className="border-b border-ink pb-2 font-mono text-xs text-muted">{year ?? "Undated"}</p>
              <ul className="mt-3 space-y-2">
                {rest.filter((r) => r.year === year).map((r) => (
                  <li key={r.slug} className="text-sm leading-snug">
                    <Link
                      href={r.href}
                      data-cursor={r.hasPage ? "Case study" : "In the archive"}
                      data-preview={preview(r.slug)}
                      className="font-medium hover:text-accent"
                    >
                      {r.name}
                    </Link>
                    <span className="text-muted"> {r.summary.split(/(?<=\.)\s/)[0]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Personality. */}
      <Section id="about" label="About">
        <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
          {/* The middle paragraphs retell the work above, so the homepage keeps the person. */}
          <div className="max-w-[40ch] space-y-6 text-(length:--step-2) leading-snug tracking-tight text-balance">
            <p data-reveal="">{about[0]}</p>
            <p data-reveal="" style={order(1)} className="text-ink/70">{about[about.length - 1]}</p>
          </div>
          <aside data-reveal="" style={order(2)}>
            <h3 className="text-sm font-medium">Right now</h3>
            <dl className="mt-4 space-y-4 border-t border-rule pt-4">
              {now.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm text-muted">{item.label}</dt>
                  <dd className="mt-0.5 leading-snug">{item.body}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      {/* Action. */}
      <Section id="contact" label="Contact">
        <p data-reveal="" className="max-w-[48ch] text-(length:--step-1) leading-snug">{contact}</p>
        <div data-reveal="" style={order(1)}>
          <a
            href={`mailto:${links.email}`}
            className="sweep mt-8 inline-block text-(length:--step-3) leading-none font-medium tracking-[-0.03em]"
          >
            {/* Wrap at the @ on narrow screens, never mid-word. */}
            {links.email.split("@")[0]}
            <wbr />@{links.email.split("@")[1]}
          </a>
        </div>
        <div data-reveal="" style={order(2)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <CopyButton text={links.email} label="Copy email address" className="btn-line px-4 py-2.5" />
          <ResumeButton label="Read my résumé" className="btn-line px-4 py-2.5" />
          <a className="link text-muted" href={links.linkedin}>LinkedIn</a>
          <a className="link text-muted" href={links.github}>GitHub</a>
        </div>
      </Section>
    </main>
  );
}

function ProjectLinks({ project, notes }: { project: Project; notes: number }) {
  return (
    <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      <Link href={`/work/${project.slug}`} className="link font-medium text-accent">
        Read the case study
      </Link>
      {notes > 0 && (
        <Link href={`/work/${project.slug}#notes`} className="link text-muted">
          {notes} {notes === 1 ? "note" : "notes"}
        </Link>
      )}
      {project.links.map((l) => (
        <a key={l.href} href={l.href} className="link text-muted">
          {l.label} <span aria-hidden>↗</span>
        </a>
      ))}
    </p>
  );
}

/**
 * One of the four: facts in the rail, evidence in the body. Its parts arrive
 * in reading order, and on wide screens an accent line along the top of the
 * facts rail fills as you read down the project.
 */
function Flagship({ project, notes }: { project: Project; notes: number }) {
  const brief = project.brief!;
  const facts: [string, string][] = [
    ["Role", project.role],
    ["When", project.period ?? String(project.year)],
    ...(project.team ? [["Team", project.team] as [string, string]] : []),
    ["Status", project.status],
  ];
  return (
    <article id={project.slug} className="flagship scroll-mt-20 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
      <header className="lg:col-start-2">
        <h3 data-reveal="" className="words text-(length:--step-4) leading-none font-medium tracking-[-0.035em]">
          <Link
            href={`/work/${project.slug}`}
            data-cursor="Case study"
            data-preview={preview(project.slug)}
            className="transition-colors hover:text-accent"
          >
            <Words text={project.name} />
          </Link>
        </h3>
        <p data-reveal="" style={order(1)} className="mt-4 max-w-[46ch] text-(length:--step-1) leading-snug text-balance">
          {project.lede}
        </p>
      </header>

      <aside className="mt-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-3">
        <div className="relative lg:sticky lg:top-20">
          <span aria-hidden className="read-progress absolute inset-x-0 top-0 h-px bg-accent max-lg:hidden" />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-4 text-sm sm:grid-cols-4 lg:grid-cols-1">
            {facts.map(([term, value], i) => (
              <div key={term} data-reveal="" style={order(i + 2)}>
                <dt className="text-muted">{term}</dt>
                <dd className="mt-0.5 leading-snug">{value}</dd>
              </div>
            ))}
            <div data-reveal="" style={order(facts.length + 2)} className="col-span-full">
              <dt className="text-muted">Stack</dt>
              <dd className="mt-0.5 leading-snug">{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </aside>

      <div className="mt-8 lg:col-start-2">
        <p data-reveal="" className="max-w-[64ch] leading-relaxed text-ink/80">
          <span className="font-medium text-ink">The problem. </span>
          {brief.problem}
        </p>

        <div data-reveal="" className="unveil mt-10">
          <Specimen slug={project.slug} />
        </div>

        <div className="mt-10 grid gap-10 xl:grid-cols-[1.25fr_1fr] xl:gap-14">
          <div data-reveal="">
            <h4 className="text-sm font-medium">What I built</h4>
            <div className="mt-4 leading-relaxed text-ink/85">
              <List items={brief.built} />
            </div>
          </div>
          <div className="space-y-6">
            {brief.decision && (
              <div data-reveal="" style={order(1)} className="border-l-2 border-accent pl-5">
                <h4 className="text-sm font-medium">The decision that mattered</h4>
                <p className="mt-2 leading-relaxed">{brief.decision}</p>
              </div>
            )}
            {brief.outcome && (
              <div data-reveal="" style={order(2)} className="pl-5">
                <h4 className="text-sm font-medium">Where it stands</h4>
                <p className="mt-2 leading-relaxed text-ink/80">{brief.outcome}</p>
              </div>
            )}
            {brief.limits && (
              <div data-reveal="" style={order(3)} className="pl-5">
                <h4 className="text-sm font-medium">What it can&rsquo;t do</h4>
                <p className="mt-2 leading-relaxed text-ink/80">{brief.limits}</p>
              </div>
            )}
          </div>
        </div>
        <ProjectLinks project={project} notes={notes} />
      </div>
    </article>
  );
}
