import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { CursorPreview } from "./components/cursor";
import { Landing } from "./components/flight";
import { ThemeToggle, themeScript } from "./components/theme-toggle";
import { Motion, NavLinks, SectionLabel } from "./components/motion";
import { links, previews, site } from "./content";
import { jsonLd, person } from "./meta";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": person["@id"] },
};

const nav = [
  { label: "Work", href: "/work" },
  { label: "Research", href: "/research" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/#about" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // globals.css smooths in-page anchor jumps; this tells Next to jump, not glide, on route changes.
      data-scroll-behavior="smooth"
      // themeScript sets data-theme before React hydrates.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* A plain inline script so it runs as the HTML parses, before first paint. React logs a
            dev-only warning about it; next/script would defer it and flash the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(person, website)}
        />

        <header className="sticky top-0 z-40 border-b border-rule/70 bg-paper/85 backdrop-blur-md print:hidden">
          <div className="mx-auto flex h-14 w-full max-w-[76rem] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
            <div className="flex min-w-0 items-center gap-4">
              <Link href="/" aria-label={`${site.name}, home`} className="flex items-center gap-3">
                {/* AS monogram ("Nib"): a one-legged A narrowing to a point, whose crossbar runs
                    on as one unbroken stroke through the S. */}
                <svg aria-hidden viewBox="0 0 64 56" className="h-8 w-[2.3rem] shrink-0">
                  <path
                    fill="currentColor"
                    d="M20.3 10.5 C21.5 13 22.2 15.5 22.1 18 L10.3 51.6 C9.8 53 8.4 53.8 7 53.5 C5.4 53.1 4.6 51.5 5.1 50 L17.3 17.5 C18 15 19 12.6 20.3 10.5 Z"
                  />
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 36.5 H27 C36 36.5 37 51 46.5 51 C54.5 51 59.5 46.5 59.5 40 C59.5 33 54 30.5 47 28.5 C40.5 26.6 35.5 23.5 35.5 16.5 C35.5 9.5 41 5 47.5 5 C53 5 57 7.5 59 11.5"
                  />
                </svg>
                <span className="hidden leading-none md:block">
                  <span className="block text-[0.9375rem] font-semibold whitespace-nowrap uppercase tracking-[0.04em]">
                    {site.name}
                  </span>
                  <span className="mt-1 hidden font-mono text-[0.625rem] whitespace-nowrap uppercase tracking-[0.18em] text-muted lg:block">
                    Engineer / Builder / Researcher
                  </span>
                </span>
              </Link>
              <SectionLabel />
            </div>
            <nav aria-label="Main" className="flex items-center gap-1 text-sm sm:gap-2">
              <NavLinks items={nav} />
              <ThemeToggle />
              <a data-magnetic href={`mailto:${links.email}`} className="btn-solid ml-1 px-3 py-1.5 max-[359px]:hidden">
                Email
              </a>
            </nav>
          </div>
        </header>

        {children}
        <Motion />
        <CursorPreview previews={previews} />
        <Landing />

        <footer className="mt-24 border-t border-rule print:hidden">
          <div className="mx-auto grid w-full max-w-[76rem] gap-6 px-5 py-10 text-sm text-muted sm:grid-cols-[1fr_auto] sm:px-8">
            <p className="max-w-[46ch] leading-relaxed">
              {site.name}, software engineer in {site.location}. Every number on this
              site has a source; if you find one that doesn&rsquo;t,{" "}
              <a className="link text-ink" href={`mailto:${links.email}`}>
                tell me
              </a>
              .
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
              <li><a className="hover:text-ink" href={links.github}>GitHub</a></li>
              <li><a className="hover:text-ink" href={links.linkedin}>LinkedIn</a></li>
              <li><a className="hover:text-ink" href={links.source}>Source of this site</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
