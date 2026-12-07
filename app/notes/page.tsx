import Link from "next/link";
import { sheets } from "../content";
import { pageMeta } from "../meta";
import { Container } from "../section";
import { formatDate, getNotes } from "../writeups";

export const metadata = pageMeta({
  title: "Notes",
  description: "Engineering notes from real work: tenancy, performance, migrations and tooling.",
  path: "/notes",
});

/** Every public write-up and log entry, grouped by the project it belongs to. */
export default async function NotesPage() {
  const notes = await getNotes();
  const groups = sheets
    .map((project) => ({ project, notes: notes.filter((n) => n.project === project.slug) }))
    .filter((g) => g.notes.length > 0);

  return (
    <main id="main" className="flex-1">
      <Container className="pt-14 sm:pt-20">
        <h1 className="text-(length:--step-4) leading-none font-medium tracking-[-0.035em]">Notes</h1>
        <p className="mt-5 max-w-[56ch] text-(length:--step-1) leading-snug text-ink/80">
          Write-ups of individual pieces of work: what broke, what I changed, and what
          I&rsquo;d do differently. The MedianCMS log reads best in order.
        </p>

        {groups.map(({ project, notes }) => (
          <section
            key={project.slug}
            id={project.slug}
            className="mt-20 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12"
          >
            <div className="border-t border-ink pt-3 lg:sticky lg:top-20 lg:self-start">
              <h2 className="font-medium">
                <Link href={`/work/${project.slug}`} className="hover:text-accent">{project.name}</Link>
              </h2>
              <p className="mt-1 text-sm text-muted">
                {notes.length} {notes.length === 1 ? "note" : "notes"}
              </p>
            </div>
            <ol className="border-t border-ink max-lg:mt-4 max-lg:border-t-0">
              {notes.map((note) => (
                <li key={note.slug} className="border-b border-rule">
                  <Link
                    href={`/work/${project.slug}/${note.slug}`}
                    className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[8rem_1fr]"
                  >
                    <span className="text-sm text-muted tabular-nums">
                      {note.date ? formatDate(note.date) : note.period}
                    </span>
                    <span>
                      <span className="text-(length:--step-1) leading-snug font-medium tracking-tight group-hover:text-accent">
                        {note.title}
                      </span>
                      <span className="mt-1.5 block leading-relaxed text-ink/75">{note.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </Container>
    </main>
  );
}
