import Link from "next/link";
import { CopyButton } from "../components/copy-button";
import { citation, publication, site } from "../content";
import { jsonLd, pageMeta, person } from "../meta";
import { Container, Ownership } from "../section";

export const metadata = pageMeta({
  title: `${publication.venue} (${publication.year})`,
  description: publication.description,
  path: publication.route,
  type: "article",
});

const added = new Date(`${publication.dateAdded}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const article = {
  "@type": "ScholarlyArticle",
  headline: publication.title,
  url: `${site.url}${publication.route}`,
  author: publication.authors.map((a) =>
    a.isSelf ? { "@type": "Person", "@id": person["@id"], name: a.name } : { "@type": "Person", name: a.name },
  ),
  isPartOf: { "@type": "Periodical", name: publication.venue, issn: publication.issn },
  datePublished: publication.dateAdded,
  sameAs: `https://doi.org/${publication.doi}`,
  license: publication.licence.url,
};

export default function ResearchPage() {
  const record = [
    ["Journal", `${publication.venue}, Early Access`],
    ["Added to IEEE Xplore", added],
    ["DOI", publication.doi],
    ["Article", publication.articleNumber],
    ["Licence", `Open access, ${publication.licence.name}`],
    ["Position", "Second of four authors"],
    ["My part", publication.contribution],
  ];

  return (
    <main id="main" className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(article)} />
      <Container className="pt-10 sm:pt-14">
        <Link href="/#research" className="text-sm text-muted hover:text-ink">
          <span aria-hidden>← </span>Home
        </Link>

        <header className="mt-10 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
          <p className="text-sm text-muted lg:pt-3">Research</p>
          <div>
            <h1 className="max-w-[30ch] text-(length:--step-3) leading-[1.1] font-medium tracking-[-0.025em] text-balance">
              {publication.title}
            </h1>
            <p className="mt-5 text-ink/85">
              {publication.authors.map((a, i) => (
                <span key={a.name}>
                  {i > 0 && ", "}
                  <span className={a.isSelf ? "font-medium text-ink underline decoration-accent decoration-2 underline-offset-4" : ""}>
                    {a.name}
                  </span>
                </span>
              ))}
              <span className="text-muted">. Corresponding author: {publication.correspondingAuthor}.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href={publication.links[0].href} className="border border-ink bg-ink px-4 py-2.5 text-paper hover:border-accent hover:bg-accent">
                {publication.links[0].label}
              </a>
              <CopyButton text={citation} label="Copy citation" className="border border-ink px-4 py-2.5 hover:border-accent hover:text-accent" />
            </div>
          </div>
        </header>

        <div className="mt-16 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 self-start border-t border-rule pt-4 text-sm sm:grid-cols-3 lg:sticky lg:top-20 lg:grid-cols-1">
            {record.map(([term, value]) => (
              <div key={term}>
                <dt className="text-muted">{term}</dt>
                <dd className="mt-0.5 break-words">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="max-w-[68ch] max-lg:mt-12">
            <h2 className="border-t border-ink pt-5 text-sm font-medium">What the paper does</h2>
            <p className="mt-6 leading-relaxed text-ink/85">{publication.summary}</p>

            <h2 className="mt-16 border-t border-ink pt-5 text-sm font-medium">Published results</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink text-left text-muted">
                    <th scope="col" className="py-2 pr-4 font-normal">Measure</th>
                    <th scope="col" className="py-2 pr-4 font-normal">ICDAR MLT-2019</th>
                    <th scope="col" className="py-2 font-normal">ReCTS</th>
                  </tr>
                </thead>
                <tbody>
                  {publication.results.map((r) => (
                    <tr key={r.measure} className="border-b border-rule">
                      <th scope="row" className="py-2.5 pr-4 text-left font-normal">{r.measure}</th>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">{r.mlt2019}</td>
                      <td className="py-2.5 font-mono tabular-nums">{r.rects}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted">As reported in the paper&rsquo;s abstract.</p>

            <h2 className="mt-16 border-t border-ink pt-5 text-sm font-medium">Who did what</h2>
            <p className="mt-6 leading-relaxed text-ink/85">
              I&rsquo;m the second of four authors. My part was the web application and
              backend implementation. The method, the models and the experiments are the
              published research of the paper&rsquo;s authors as a whole, and I don&rsquo;t
              claim them.
            </p>
            <div className="mt-6">
              <Ownership revisions={publication.revisions} />
            </div>

            <h2 className="mt-16 border-t border-ink pt-5 text-sm font-medium">Related</h2>
            <ul className="mt-6 space-y-2">
              {publication.links.slice(1).map((l) => (
                <li key={l.href}><a href={l.href} className="link">{l.label}</a></li>
              ))}
              <li>
                <Link href="/work/lingualens" className="link">LinguaLens</Link>
                <span className="text-muted">, my separate service implementation from the same capstone (Tesseract and Gemini, not the paper&rsquo;s models)</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </main>
  );
}
