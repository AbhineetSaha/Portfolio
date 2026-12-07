import { Archive } from "../components/archive";
import { previews, publication, register, statusLabel } from "../content";
import { pageMeta } from "../meta";
import { Container } from "../section";

export const metadata = pageMeta({
  title: "Work",
  description:
    "Every project, newest first: products, developer tools, research, and the small and early work in between.",
  path: "/work",
});

export default function WorkPage() {
  const rows = register.map((r) => ({
    ...r,
    statusText: statusLabel(r.status),
    cta: r.slug === publication.slug
      ? "Paper and results"
      : r.hasPage
        ? "Case study"
        : r.publicLinks[0] && `${r.publicLinks[0].label} ↗`,
    image: previews[r.slug],
  }));
  return (
    <main id="main" className="flex-1">
      <Container className="pt-14 sm:pt-20">
        <h1 className="text-(length:--step-4) leading-none font-medium tracking-[-0.035em]">Work</h1>
        <p className="mt-5 max-w-[56ch] text-(length:--step-1) leading-snug text-ink/80">
          Everything, newest first: {rows.length} entries, from production platforms to
          coursework. Featured projects have a full case study; the rest are one line,
          because that&rsquo;s what they are.
        </p>
        <div className="mt-14">
          <Archive rows={rows} />
        </div>
      </Container>
    </main>
  );
}
