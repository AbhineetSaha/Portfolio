/**
 * Single source of truth for every word on this site.
 * Everything here is either verifiable from a public repo / package registry
 * or was stated directly by Abhineet. Nothing is inferred or embellished.
 * Entries whose publication is still undecided are not in this file at all.
 */

export const site = {
  url: "https://www.abhineetsaha.dev",
  name: "Abhineet Saha",
  role: "Software Engineer",
  description:
    "Software engineer building backend systems, data correctness and developer tooling. MedianCMS, Cardboard, PyxTrace, UniRGB. IEEE Access co-author.",
  location: "India",
};

/** The homepage H1. The one line the whole site has to support. */
export const headline =
  "I build the parts of software that have to be right, and the tools that prove they are.";

export const links = {
  github: "https://github.com/AbhineetSaha",
  linkedin: "https://www.linkedin.com/in/abhineetsaha/",
  leetcode: "https://leetcode.com/u/AbhineetSaha/",
  email: "abhineetsaha.2004@gmail.com",
  /** This site's own repository. */
  source: "https://github.com/AbhineetSaha/portfolio",
};

/** The hero's check run: four facts, each linked to where it can be checked. */
export const statusBoard = [
  { status: "production", name: "MedianCMS", detail: "multi-tenant CMS, team of six", href: "/work/median-cms" },
  { status: "production", name: "Cardboard.Trading", detail: "Rust on Cloudflare Workers", href: "/work/cardboard-trading" },
  { status: "released", name: "pyxtrace 4.0.0", detail: "on PyPI, MIT", href: "https://pypi.org/project/pyxtrace/" },
  { status: "published", name: "IEEE Access, 2026", detail: "second author", href: "/research" },
];

/** Supporting line, then the introduction. This is the part people actually read. */
export const intro = [
  "Backend systems, data correctness and developer tooling.",
  "I work on the layer underneath products: the database, the migration, the test that catches a regression before a user does. Most recently that meant a multi-tenant CMS, MedianCMS, and a Rust card catalog running at the edge, Cardboard. On my own time I build tools that measure honestly. PyxTrace is a CI gate that counts work instead of timing it, and UniRGB controls PC lighting without vendor software.",
];

export const now = [
  {
    label: "Now",
    body: "Cardboard: Pokémon, shop atlas and hardening work.",
  },
  {
    label: "Building",
    body: "tenantscope, a test-suite check for queries that forget the tenant filter.",
  },
  {
    label: "Recently",
    body: "PyxTrace 4.0.0, which runs your existing pytest suite between two commits.",
  },
];

// ---------------------------------------------------------------------------
// Content model
// ---------------------------------------------------------------------------

export type Pillar =
  | "Products & Platforms"
  | "Developer Tools & Infrastructure"
  | "Research & Applied ML"
  | "Archive";
export type Category =
  | "AI/ML"
  | "Software Engineering"
  | "Full Stack"
  | "Frontend & Interactive"
  | "Infrastructure"
  | "Developer Tools"
  | "Systems & Hardware"
  | "Geospatial"
  | "Research"
  | "Open Source";
/** "Contribution" = merged upstream. "Attempted" = offered, not merged; shown as "Not merged". */
export type Status =
  | "Production"
  | "Released"
  | "Active"
  | "Live"
  | "In progress"
  | "Prototype"
  | "Archived"
  | "Contribution"
  | "Attempted";
/** Only "public" entries are rendered anywhere. */
export type Visibility = "public" | "pending";

export type Attribution = "AS" | "shared" | "others" | "co-authored" | "unresolved";
export type Contributor =
  | "AS"
  | "team"
  | "owner"
  | "co-authors"
  | "collaborator"
  | "collective";
export type Credit = { who: Contributor; part?: string; share?: string };
/** One row of a sheet's revision table (approved copy only; never an open-question ID). */
export type Revision = {
  rev: string;
  change: string;
  attribution: Attribution;
  credits: Credit[];
  date?: string;
};
/** Public links only. Gated repositories are never added. */
export type Link = { label: string; href: string };
/** A prose block: `h` starts a section; `p` and `ul` render in order. */
export type Block = { h?: string; p?: string[]; ul?: string[] };

export type Project = {
  slug: string;
  sheet: string;
  /** Featured sheets only. */
  rank?: number;
  /** false for archive rows and DocDrift: a register row, no page. */
  hasPage: boolean;
  visibility: Visibility;
  name: string;
  tagline?: string;
  /** Listing blurb and default meta description. */
  summary: string;
  /** Overrides the meta description where a sharper line exists. */
  description?: string;
  pillar: Pillar;
  categories: Category[];
  status: Status;
  /** null renders as an em dash. */
  year: number | null;
  period: string | null;
  role: string;
  team: string | null;
  stack: string[];
  links: Link[];
  /** Internal cross-links, shown on the sheet. */
  related?: Link[];
  /** Approved case-study copy as headed blocks; M2 maps it onto the sheet anatomy. */
  body?: Block[];
  /** Case-study sections kept from the earlier model. Omitted sections don't render. */
  detail?: {
    overview?: string;
    problem?: string;
    contribution?: string[];
    approach?: string[];
    challenges?: string[];
    outcome?: string;
    /** The canonical home for known limits. */
    limits?: string[];
  };
  /** Featured only: one line for the homepage, under the name. */
  lede?: string;
  /**
   * Featured only: the same questions answered for every project, in short.
   * The project's own page carries the long form.
   */
  brief?: {
    problem: string;
    built: string[];
    decision?: string;
    outcome?: string;
    limits?: string;
    notClaimed?: string;
  };
  revisions?: Revision[];
  /** Ledger IDs. Never rendered; kept so claims stay traceable. */
  evidence: string[];
};

export const projects: Project[] = [
  {
    slug: "median-cms",
    sheet: "A-101",
    rank: 1,
    hasPage: true,
    visibility: "public",
    name: "MedianCMS",
    tagline:
      "Tenancy, performance, tests and a route-rename engine for a multi-tenant headless CMS.",
    summary:
      "MedianCMS is a multi-tenant headless CMS: typed schemas, a block page builder, a media library, a routing engine and live preview. It isn't my project. Six engineers build it, and two of them own more of it than I do. From January to August 2026 I worked on the parts that decide whether a multi-tenant product can be trusted: who can read what, how fast routes resolve, what happens when an editor renames a URL, and whether a regression gets caught before it ships.",
    description:
      "How I worked on tenancy, performance, tests and a confidence-scored route-rename engine for MedianCMS.",
    pillar: "Products & Platforms",
    categories: ["Software Engineering", "Full Stack"],
    status: "Production",
    year: 2026,
    period: "Jan–Aug 2026",
    role: "Software engineer, contract",
    team: "Six engineers",
    stack: ["TypeScript", "Next.js", "tRPC", "PostgreSQL", "PL/pgSQL", "Vitest"],
    links: [
      { label: "mediancms.com", href: "https://mediancms.com" },
      {
        label: "create-median-app",
        href: "https://www.npmjs.com/package/create-median-app",
      },
    ],
    lede: "A multi-tenant headless CMS. I worked on the parts that decide whether it can be trusted.",
    brief: {
      problem:
        "Many client websites share one database, so a missed tenant filter is a data leak, not a bug. And renaming a URL silently orphaned every page bound to it, so editors had to ask an engineer to do it by hand.",
      built: [
        "A route-rename engine, end to end: migration, resolver, API, review UI and tests. About 1,450 lines of engine and 1,300 of tests.",
        "Tenant scoping through the routing RPCs: a 560-line migration, in my second month.",
        "Three routing endpoints with multi-second p99 latency, traced to a per-item subquery, a missing composite index and a matcher that read every tenant's routes.",
        "About a third of the test code. Nobody assigned it; it was the most useful thing I could see to do.",
        "Two server-side request forgery fixes, an XSS path between the CMS and the sites it previews, and a Next.js CVE upgrade.",
      ],
      decision:
        "A binding's confidence is the minimum of its parameters, not the average, and only 90 or above re-binds on its own. Averaging would hide exactly the uncertain parameter a person needs to see.",
      outcome:
        "Editors trigger renames themselves and review only what the resolver wasn't sure about. I recorded the endpoints' p99 before the fixes and never after, so I don't quote an improvement.",
    },
    body: [
      {
        h: "The piece I'd show first: renaming a URL without breaking every page behind it",
        ul: [
          "The problem. A route like /blog/[slug] binds documents through its parameters. Rename it to /articles/[postSlug] and every binding points at a parameter that no longer exists. Nothing errors; pages just stop resolving. So renames were effectively forbidden, and editors had to ask an engineer.",
          "What I built. A constraint resolver. It snapshots every binding, indexes candidate documents by schema, slug field and normalised value (including alias fields), and scores each parameter 0–100. At 90 or above it re-binds automatically; anything lower goes to a review dialog. A binding's confidence is the minimum of its parameters, not the average, because one uncertain parameter should pull the whole binding into review.",
          "The hard parts. One document can list the same slug in four alias arrays. Naive counting called that ambiguous, so candidates collapse by document first. When a parameter is renamed but stays in the same position, there's a positional fallback. Every read path also tolerates two generations of JSONB keys.",
          "Discipline. The 295-line schema migration shipped first, on its own, before any code depended on it.",
          "Size. About 1,450 lines of engine and about 1,300 lines of tests, end to end: migration, engine, API, review UI and tests.",
        ],
      },
      {
        h: "Other work, in the order it happened",
        ul: [
          "Tenant scoping. A 560-line migration threading website scoping through the routing RPCs, in my second month. In a multi-tenant product, a miss is a data leak, not a bug.",
          "Tests. About 35 PRs over five weeks: harnesses for the data layer, tRPC context and the WASM boundary, with coverage organised by subsystem. I ended up writing about a third of the test code. Nobody assigned it; it was the most useful thing I could see to do.",
          "Three slow endpoints. Three routing procedures had multi-second p99 latency in production. The fixes: a per-item correlated subquery rewritten as one set-based query, a missing composite index, and a route matcher that read across tenants to answer a single-tenant question, now tenant-filtered. The last one was also an isolation problem. I recorded the baselines and never recorded the “after”, so I won't quote an improvement figure.",
          "Security. Two server-side request forgery issues, a cross-site scripting path between the CMS and the sites it previews, and an upgrade for a published Next.js CVE (CVE-2026-23864). The fix that needed design rather than a patch was one sanitisation layer for rendered content: the hard question is what to allow.",
          "One CLI, two frameworks. The scaffolding CLI only produced Next.js apps, while we told people the renderer was framework-agnostic. I added per-framework template namespaces, a three-tier framework resolution (flag → which binary invoked it → prompt) and TanStack Start as a second target. I shipped it without tests, and I shouldn't have.",
          "Pages, preview and media. The Pages surface shows routes that currently cannot route, rather than pretending they're published. A bit over half of the framework-agnostic live-preview overlay is mine. A blue-green rebuild of the media library, about 1,900 lines and all mine, shipped feature by feature beside the old one. Filename uniqueness is enforced in the database, not the form.",
          "Dogfooding. I co-led moving an education platform off Sanity onto the CMS, writing about half of the integration layer.",
        ],
      },
    ],
    revisions: [
      { rev: "A", change: "CMS platform, schema builder, renderer, admin", attribution: "others", credits: [{ who: "team" }] },
      { rev: "B", change: "Tenant scoping of routing RPCs", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "C", change: "Test harnesses and about a third of test code", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "D", change: "Route endpoint fixes (index, set query, tenant filter)", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "E", change: "SSRF/XSS fixes, CVE upgrade", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "F", change: "Scaffolding CLI (most of it)", attribution: "others", credits: [{ who: "team" }] },
      { rev: "G", change: "Multi-framework scaffolding", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "H", change: "Live-preview overlay", attribution: "shared", credits: [{ who: "AS", share: "a bit over half" }, { who: "team" }] },
      { rev: "I", change: "Education-platform migration", attribution: "shared", credits: [{ who: "AS", part: "co-lead" }, { who: "team", part: "one colleague, co-lead" }] },
      { rev: "J", change: "Media library rebuild", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "K", change: "Route-binding migration engine", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "L", change: "Pages surface (most of it)", attribution: "shared", credits: [{ who: "AS", share: "most" }, { who: "team" }] },
      { rev: "M", change: "Cargo.lock tracking and --locked CI for the Rust services", attribution: "AS", credits: [{ who: "AS" }] },
    ],
    evidence: ["MC-1", "MC-2", "MC-3", "MC-4", "MC-5", "MC-6", "MC-7", "MC-8", "MC-9", "MC-10", "MC-11", "MC-12"],
  },
  {
    slug: "cardboard-trading",
    sheet: "A-102",
    rank: 2,
    hasPage: true,
    visibility: "public",
    name: "Cardboard.Trading",
    tagline:
      "Pokémon as a second game, a Rust deck builder and an open-data shop atlas, on a Rust/Workers catalog.",
    summary:
      "Cardboard is an independent catalog for Magic: The Gathering and Pokémon cards: every printing, set pages, a deck builder, a pack-opening simulator and a local game-shop atlas. It's a Rust application compiled to WebAssembly, rendered on Cloudflare Workers with Leptos and hydrated per page family, with one SQLite (D1) database per game. The platform and most of its code are the owner's. I have 186 commits on main so far, and here is what I built.",
    description:
      "Pokémon, a Rust deck builder and an SSRF-safe shop atlas on Cardboard's Rust/Workers catalog.",
    pillar: "Products & Platforms",
    categories: ["Software Engineering", "Infrastructure", "Full Stack", "Geospatial"],
    status: "Production",
    year: 2026,
    period: "Oct 2026 – present",
    role: "Software engineer, with the owner",
    team: "With the product's owner",
    stack: ["Rust", "Leptos", "Cloudflare Workers", "D1", "R2", "Queues", "Playwright"],
    links: [
      { label: "cardboard.trading", href: "https://cardboard.trading" },
      { label: "mtg.cardboard.trading", href: "https://mtg.cardboard.trading" },
      { label: "pokemon.cardboard.trading", href: "https://pokemon.cardboard.trading" },
    ],
    lede: "A Magic and Pokémon card catalog in Rust, running at the edge. On the owner's platform, I added Pokémon as a second game, a deck builder and a shop atlas.",
    brief: {
      problem:
        "Routes, SQL, images, search, set pages and sitemaps all assumed Magic: The Gathering. Adding Pokémon couldn't change anything for Magic.",
      built: [
        "Pokémon as a second game: an importer that reads TCGdex releases as data and never executes them, the Pokémon host, search, set pages and sitemaps.",
        "A Pokémon deck-rules validator: one pure function that runs on the server and in the browser.",
        "A local game-shop finder from OpenStreetMap, with a website verifier that refuses to reach private networks, even through redirects.",
        "A read-only security audit, then every fix: rate limiting, one-year HSTS, a production schema baseline with a drift check, and a test that every forced index exists.",
        "The deck builder, twice: in TypeScript for the earlier codebase, then ported to Rust.",
      ],
      decision:
        "Pokémon search substitutes the game only as an enum-derived id, so Magic's SQL text and query plan stay byte-for-byte the same.",
      outcome:
        "Live at pokemon.cardboard.trading. I have 186 commits on main; the platform and most of its code are the owner's.",
    },
    body: [
      {
        h: "Pokémon, as a second game on an MTG-only platform",
        ul: [
          "The problem. Routes, SQL, images, search, set pages and sitemaps all assumed Magic.",
          "What I built: an importer that reads a TCGdex release as data and never executes it; the Pokémon host, set pages and sitemap; a capability table that decides what each game can do; and Pokémon search, where the game is substituted only as an enum-derived id, so Magic's SQL text and query plan stay byte-for-byte the same.",
          "Bugs worth testing for. A late Magic suggestion could land after you switched to Pokémon. Separately, pressing Back could restore the Pokémon radio while the page state still said Magic. Both are fixed with browser tests.",
          "The owner's decision. The owner chose separate databases per game and wrote the import-integrity checks.",
        ],
      },
      {
        h: "Deck rules that never guess",
        p: [
          "The Pokémon deck validator is a pure function that runs on both the server and in the browser:",
        ],
        ul: [
          "60 cards, at least one Basic Pokémon, four per name except Basic Energy, and the ACE SPEC, Radiant and Prism Star limits.",
          "Legality follows reprints by matching name plus printed text. When same-name Trainer cards have different text, the result is “unresolved”, never “legal”.",
          "I also extended the owner's queue-based price refresh to Pokémon, keeping each game's leases and commits isolated and stopping cleanly on rate-limit responses.",
        ],
      },
      {
        h: "A shop finder built from open data",
        ul: [
          "The data. Local game stores come from OpenStreetMap. When Overpass returned 502s on US-wide queries, I switched to Geofabrik extracts with point-in-polygon boundary placement.",
          "Privacy. The snapshot ships as hashed tiles, and distance is ranked in your browser, so the server never sees your location.",
          "Checking store websites safely. The verifier treats every store website as untrusted: it refuses to reach private networks, including through redirects, and bounds how much it reads and how long it waits.",
          "Spreadsheets. Names from open map data are neutralised before they reach a review spreadsheet, so they can't run as formulas.",
          "The owner's part. The owner hardened the shop routes' caching and privacy and approved the data sources and licences.",
        ],
      },
      {
        h: "An audit, then the fixes",
        p: ["I ran a read-only audit and then shipped every fix:"],
        ul: [
          "Rate limiting for expensive routes, with privacy-safe logging.",
          "A one-year HSTS header on every response the Rust Worker handles.",
          "The production schema committed as a baseline that nothing applies, with a drift check.",
          "A test that every index the Worker's SQL forces actually exists.",
          "A CI step for cheap logic tests.",
        ],
      },
      {
        p: [
          "It all had to run inside WebAssembly on the Worker, and I tested the limiter's logging against the built Worker in Miniflare.",
        ],
      },
      {
        h: "The deck builder, twice",
        p: [
          "I wrote the original deck builder in TypeScript for the earlier codebase, then ported it to Rust. It parses MTGO, Arena, Moxfield and Archidekt lists, resolves all names in one batched database session, and totals in integer cents. The port fixed a bug where foil and etched marks (*F*/*E*) were read as collector numbers, which priced the wrong printing. The owner later built the v2 deck workspace on top.",
        ],
      },
      {
        h: "Smaller things that matter",
        ul: [
          "Card search uses one bounded statement and no full-text index. It caps the name scan, shows “50+” when the list is cut off, and lets the latest reply win.",
          "I generalised the owner's homepage edge cache into per-scope config, added a catalog scope for canonical HTML, and put nofollow on query links.",
          "A publisher race fixed.",
          "A layout-shift fix with a test that holds the image request back.",
          "Before the Rust rewrite, I fixed crawl discovery: production robots.txt was blocking everything and the sitemap returned 404.",
        ],
      },
    ],
    revisions: [
      { rev: "A", change: "Rust/Leptos catalog platform, D1 generations, release pipeline", attribution: "others", credits: [{ who: "owner" }] },
      { rev: "B", change: "Crawl discovery (robots and sitemap from D1)", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "C", change: "Deck builder (TypeScript), then the Rust port", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "D", change: "Separate database per game; import integrity checks; sitemap pipeline", attribution: "others", credits: [{ who: "owner" }] },
      { rev: "E", change: "Pokémon import, host, search, sets, discovery sitemaps", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "F", change: "Pokémon deck rules validator", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "G", change: "Pokémon prices on the owner's queue design", attribution: "shared", credits: [{ who: "AS", part: "extension to a second game" }, { who: "owner", part: "base design" }] },
      { rev: "H", change: "Shop finder and atlas; hardened website verifier", attribution: "shared", credits: [{ who: "AS", part: "finder, atlas, verifier" }, { who: "owner", part: "route caching and privacy, data approvals" }] },
      { rev: "I", change: "Security audit fixes: rate limiting, HSTS, schema baseline, index tests", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "J", change: "Catalog edge-cache scope on the owner's cache gateway, nofollow", attribution: "shared", credits: [{ who: "AS", part: "scope, nofollow" }, { who: "owner", part: "gateway" }] },
      { rev: "K", change: "Bot-original media for crawlers", attribution: "others", credits: [{ who: "owner" }] },
      { rev: "L", change: "v2 deck workspace", attribution: "others", credits: [{ who: "owner" }] },
    ],
    evidence: ["CB-1", "CB-2", "CB-3", "CB-4", "CB-5", "CB-6", "CB-8", "CB-9", "CB-10", "CB-11", "CB-12", "CB-14", "CB-15", "CB-16", "CB-17", "CB-19", "CB-20", "CB-22", "CB-23", "CB-24", "CB-25", "CB-26"],
  },
  {
    slug: "pyxtrace",
    sheet: "T-201",
    rank: 3,
    hasPage: true,
    visibility: "public",
    name: "PyxTrace",
    tagline: "Performance regression gate for Python CI · on PyPI",
    summary:
      "Fails a pull request when it makes Python code do more work. Counts function calls and lines executed instead of timing them, so the same commit on the same Python gives the same numbers every run. Published to PyPI as pyxtrace, MIT licensed.",
    description:
      "PyxTrace: a deterministic performance-regression gate for Python CI. Counts, not timings.",
    pillar: "Developer Tools & Infrastructure",
    categories: ["Developer Tools", "Open Source"],
    status: "Released",
    year: 2025,
    period: "Sep 2025 – present",
    role: "Author",
    team: null,
    stack: ["Python", "sys.settrace", "sys.monitoring", "pytest", "Rich", "GitHub Actions"],
    links: [
      { label: "Source", href: "https://github.com/AbhineetSaha/pyxTrace" },
      { label: "PyPI", href: "https://pypi.org/project/pyxtrace/" },
    ],
    lede: "A CI gate that fails a pull request when Python code does more work, not when a timer wobbles.",
    brief: {
      problem:
        "Wall-clock benchmarks are too noisy to gate on. Seven runs of unchanged code spread 3.1% on an idle laptop, and shared CI runners are worse. Set the threshold tight and it fails on code nobody touched; set it wide and real regressions walk through. Most teams end up deleting the job.",
      built: [
        "The tracer, the run format, the diff and its attribution, and the CLI, from a v1 visual tracer to 4.0.0.",
        "4.0.0 runs your existing pytest suite on both commits, each in its own git worktree, and re-runs only the tests the change can reach.",
        "3.0.0 fixed every way the counts could drift or the gate could answer wrongly. Each bug was reproduced first and has a regression test.",
        "An overhead budget in CI: the build fails if tracing costs more than 150x on the benchmark.",
      ],
      decision:
        "Report measurements, not conclusions. It prints “runs 120x and makes 1 more call each time”; whether that's an N+1 is left to the reader, because one input size can't tell.",
      limits:
        "Work inside C is invisible. Moving a workload onto a backtracking regex made it about 230,000x slower with identical counts. The README leads with that.",
      outcome: "Seven releases on PyPI, 1.0.0 to 4.0.0. MIT licensed.",
    },
    detail: {
      overview:
        "A CI gate for Python performance regressions. Since 4.0.0, pyxtrace diff main HEAD runs the project's existing pytest suite on both commits, each in its own git worktree, counts the calls and lines each function executes, and reports which changed function caused the growth. If any function grew past the threshold, it exits 1 and the build fails.",
      problem:
        "Wall-clock benchmarks are too noisy to gate on. Seven timed runs of the same unchanged code on an idle machine spread by 3.1%; a shared CI runner is worse, and sub-millisecond workloads swing past 15%. So the threshold is either tight and flaky or wide and blind, and most teams end up deleting the job. Operation counts on the same seven runs were identical.",
      contribution: [
        "Designed and wrote the tool: the tracer, the run format, the diff and its attribution, and the CLI.",
        "Rewrote it for 2.x. Version 1 was a live visual tracer for bytecode, heap and syscalls; 2.x is a regression gate. Published to PyPI, supporting Python 3.10 and up.",
        "Hardened it in 3.0.0, a release where every change fixes a way the counts could drift or the gate could give a wrong or missing answer. Each fix was reproduced first and has a regression test.",
        "Made it run whole test suites in 4.0.0: pytest-suite mode, a git worktree per commit, and only the tests affected by the change run again.",
      ],
      approach: [
        "A tracing hook counts calls and lines per function, inside one root directory: sys.settrace, or sys.monitoring on Python 3.12+. Each thread counts into its own counters, merged when the run is read, so nothing is lost even on free-threaded Python; asyncio needs nothing extra because coroutines run on the event loop’s thread.",
        "Determinism is handled rather than documented away. The CLI relaunches scripts with PYTHONHASHSEED=0, runs wait for threads the way python app.py does, and functions are keyed by qualified name so two classes’ __init__ never merge.",
        "Each run is saved as .pyxtrace/<commit sha>.pyxt, so a gate diffs two commits by name. A run with uncommitted changes is saved separately and never overwrites the commit’s clean baseline. Because the counts are exact, the base commit’s run can be cached rather than re-recorded on every pull request.",
        "diff exits 0 on a pass, 1 on a regression and 2 on a usage error or an unreadable run file, so CI can tell a caught regression from a broken setup.",
        "The diff attributes growth: the function where the extra work was introduced ranks above the functions that only ran more often because of it.",
        "It reports measurements, not conclusions. “Runs 120x and makes 1 more call each time” is what it prints; whether that is an N+1 is left to the reader, because one input size can’t tell the difference.",
        "A minimum-operations floor stops a 2 → 3 line change from tripping a percentage threshold. Timing is still shown for orientation, but never gated on.",
      ],
      challenges: [
        "Tracing every call is expensive: about 49x on a deliberately call-heavy worst case and about 9x on real code (sqlglot parsing 838 SQL statements), against cProfile’s 8x and 3.4x. A benchmark in the repo fails CI past 150x, so overhead can’t creep up unnoticed.",
        "Work inside C is invisible. A regression in a C extension, a regex or I/O adds no Python operations, so it isn’t caught — moving a workload onto a backtracking regex made it 230,000x slower with identical counts. The README leads with that limit instead of burying it.",
        "Counts are exact per Python minor version, not across them: 3.12 inlined comprehensions, so moving from 3.11 reports false regressions with no code change. Each run records its interpreter, and diff warns when the two sides differ.",
        "Operation counts are a proxy for cost, not a measure of it. An algorithmic change can cut operations and still be slower, so the gate flags the regression and a real timer confirms it.",
      ],
    },
    revisions: [
      { rev: "A", change: "v1 visual tracer", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "B", change: "README and licence (Apr 2025)", attribution: "others", credits: [{ who: "collaborator" }] },
      { rev: "C", change: "2.x regression-gate rewrite", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "D", change: "3.0.0 determinism hardening", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "E", change: "4.0.0 pytest-suite mode, worktrees, affected tests", attribution: "AS", credits: [{ who: "AS" }] },
    ],
    evidence: ["PX-1", "PX-2", "PX-3", "PX-4", "PX-5", "PX-6", "PX-7", "PX-8"],
  },
  {
    // A studio, not an engineering case study: shown under Experience.
    slug: "postdock",
    sheet: "A-103",
    hasPage: false,
    visibility: "public",
    name: "PostDock",
    tagline: "An AI-native studio: data, models, agents, products and growth.",
    summary:
      "PostDock is an AI-native studio where I work on engineering. As described on postdock.co, it offers AI Lab (data, models, agents), Product, Growth and Launch. Engagements start with a two-week positioning sprint and a fixed written quote, and clients own the code, the data and the models at handover.",
    pillar: "Products & Platforms",
    categories: ["Software Engineering", "AI/ML"],
    status: "Active",
    year: null,
    period: null,
    role: "Engineering",
    team: "Studio team",
    stack: [],
    links: [{ label: "postdock.co", href: "https://postdock.co" }],
    body: [
      {
        h: "My part",
        p: ["I contribute to the studio's engineering."],
      },
    ],
    revisions: [
      { rev: "A", change: "Engineering contributions", attribution: "unresolved", credits: [] },
      { rev: "B", change: "Public site", attribution: "unresolved", credits: [] },
    ],
    evidence: ["PD-1", "PD-2"],
  },
  {
    // An archive row until the components Abhineet built are confirmed (no case study without them).
    slug: "kamikaze",
    sheet: "A-104",
    hasPage: false,
    visibility: "public",
    name: "Kamikaze",
    tagline:
      "The web home of an independent techno collective: passes, events and an interactive hero.",
    summary:
      "Kamikaze is an independent techno collective in India. Its line is “the room is the headliner”: no VIP, no backstage, one ticket, one room. The site has to feel like the night while doing practical work: announcing events, issuing numbered passes with referrals, taking demo submissions and showing the recap. I built the frontend and the interactive experience.",
    pillar: "Products & Platforms",
    categories: ["Frontend & Interactive"],
    status: "Live",
    year: 2026,
    period: "2026",
    role: "Frontend and interactive experience",
    team: null,
    stack: ["Next.js", "React", "TypeScript", "GSAP", "WebGL2"],
    links: [{ label: "kamikaze.host", href: "https://kamikaze.host" }],
    body: [
      {
        h: "The experience (as it exists on the live site)",
        p: [
          "A WebGL2 sigil renders behind the hero and steps aside for visitors who prefer reduced motion. Reveals are timed with GSAP. An optional sound layer follows the beat. A custom cursor and flash layer carry the club's visual language, a countdown leads to the next “rite”, and passes produce a shareable story card. This describes the site, not individual authorship.",
        ],
      },
      {
        h: "Outcome (the collective's own figure, not a site metric)",
        p: ["Rite 001 in Trivandrum was planned for 250 people. 500 came."],
      },
      {
        h: "Not claimed",
        p: ["The backend (Supabase functions, database), hosting or analytics setup."],
      },
    ],
    revisions: [
      { rev: "A", change: "Brand, content, events", attribution: "others", credits: [{ who: "collective" }] },
      { rev: "B", change: "Frontend and interactive layer", attribution: "unresolved", credits: [] },
      { rev: "C", change: "Backend, data, functions", attribution: "others", credits: [{ who: "team" }] },
    ],
    evidence: ["KZ-1", "KZ-2", "KZ-3", "KZ-4", "KZ-5"],
  },
  {
    slug: "unirgb",
    sheet: "T-202",
    rank: 4,
    lede: "PC lighting without vendor software, with the writes that could brick hardware fenced off.",
    brief: {
      problem:
        "RGB control usually means several heavy vendor apps fighting over the same devices. And RAM lighting goes over SMBus, the same bus as memory configuration, where a wrong write can brick hardware.",
      built: [
        "All of it, from the device protocols to the installer: a Tk window and tray app, per-device adapters, and an elevated helper for the features that need a driver.",
        "A Device Lab that simulates the RAM controllers on a virtual bus, with byte traces, tripwires and fault injection.",
        "145 tests on Windows CI, including one that fails the build if any SMBus primitive appears in the app package.",
        "A clean antivirus scan. Defender flagged the one-file build as a trojan, a false positive; a folder build without UPX and a locally compiled bootloader fixed it.",
      ],
      decision:
        "Make the dangerous thing impossible, not just discouraged: memory-configuration and power-controller addresses are fenced off, and only the elevated helper can touch the bus.",
      outcome:
        "Released as v0.3.0, with checksums on every release. Not code-signed yet, so Windows SmartScreen warns on install.",
    },
    hasPage: true,
    visibility: "public",
    name: "UniRGB",
    tagline: "PC lighting without vendor software · Windows",
    summary:
      "One open-source Windows app for PC lighting. It talks to supported devices directly over HID and SMBus, without their vendor apps, and lists every device it can't control with the reason. Python standard library only, GPL-3.0.",
    pillar: "Developer Tools & Infrastructure",
    categories: ["Developer Tools", "Systems & Hardware", "Open Source"],
    status: "Released",
    year: 2026,
    period: "Oct–Nov 2026",
    role: "Author",
    team: "Solo",
    stack: ["Python", "HID", "SMBus", "Tk", "PyInstaller", "Inno Setup", "PawnIO"],
    links: [
      { label: "Source", href: "https://github.com/AbhineetSaha/UniRGB" },
      {
        label: "Latest release",
        href: "https://github.com/AbhineetSaha/UniRGB/releases/latest",
      },
    ],
    detail: {
      overview:
        "A tray app that controls the lighting on a Razer Basilisk V3 Pro, MSI's Mystic Light controller, Evision V2 keyboards, an Ant Esports AIO pump display and ENE-controlled RAM by talking to each device directly. Anything it finds but can't control is still listed, with the reason. Razer Chroma devices fall back to Razer's SDK when Synapse is installed.",
    },
    body: [
      { h: "What I did", p: ["Designed and wrote it, from the device protocols to the installer."] },
      {
        h: "Safety first, because some of these writes can brick hardware",
        ul: [
          "RAM lighting goes over SMBus, so addresses for memory configuration and power controllers are fenced off and can't be addressed.",
          "Every transfer holds the system-wide SMBus mutex.",
          "A test fails the build if any SMBus primitive appears in the app package. Only the elevated helper can touch the bus.",
          "The helper accepts a fixed list of requests over a named pipe that only you and the system can open, and it exits after 60 seconds idle.",
          "The pump display shares a chip with other gadgets, so UniRGB sends nothing to it until you confirm it's your cooler.",
        ],
      },
      {
        h: "Testing without the hardware",
        p: ["A Device Lab simulates the RAM controllers on a virtual bus, with byte traces, tripwires and fault injection. The app is tested never to import it. 145 tests run on Windows in CI."],
      },
      {
        h: "The antivirus problem",
        p: ["Windows Defender flagged the one-file build as a trojan, a false positive. Shipping a folder build with no UPX compression and a locally compiled bootloader produced a clean scan. The build also refuses to continue unless the downloaded driver's SHA-256 matches the pinned hash."],
      },
      {
        h: "Working with vendor apps",
        p: ["When Razer Synapse or MSI Center already holds a device, UniRGB says which app it is and how to release it, instead of fighting it. Lighting is written live rather than saved to the device, with two documented exceptions: MSI's direct mode and mouse DPI stages."],
      },
      {
        h: "Install and runtime",
        ul: [
          "Lighting needs no driver and no admin rights. CPU temperature and RAM lighting need the PawnIO driver, which is installed after one admin prompt and only if you tick those features.",
          "No third-party packages at runtime: the standard library, and Tk for the window.",
          "Releases aren't code-signed yet, so Windows SmartScreen warns on install. Each release lists checksums you can verify.",
        ],
      },
    ],
    revisions: [
      { rev: "A", change: "v0.1.0 device protocols and tray app", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "B", change: "v0.2.0 CPU temperature, setup, tray, Synapse detection", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "C", change: "v0.3.0 RAM lighting, Tk window, folder build", attribution: "AS", credits: [{ who: "AS" }] },
    ],
    evidence: ["UR-1", "UR-2", "UR-3", "UR-4", "UR-5", "UR-6", "UR-7", "UR-8", "UR-9", "UR-10", "UR-11", "UR-12", "UR-14"],
  },
  {
    slug: "lingualens",
    sheet: "R-302",
    rank: 5,
    lede: "Photo in, translated photo out, as five small services.",
    brief: {
      problem:
        "Turn a photo of a sign into the same photo with the text translated in place, as services that can be run and replaced one at a time.",
      built: [
        "Five FastAPI services behind a gateway: detection, recognition, translation and overlay, with strict Pydantic schemas.",
        "Two recognition paths: Tesseract with a language fallback, or one Gemini call that reads every box at once and returns structured JSON.",
        "An overlay that fills each box from the colour around it, estimates the ink colour and binary-searches a font size that fits.",
      ],
      limits:
        "The gateway retries even on client errors, and the overlay fonts cover Latin scripts only.",
    },
    hasPage: true,
    visibility: "public",
    name: "LinguaLens",
    tagline: "Photo in, translated photo out: five FastAPI services and a dashboard.",
    summary:
      "Give it a photo of a sign, get back the same photo with the text translated in place. LinguaLens is five small FastAPI services behind a gateway, plus a Streamlit dashboard showing the original, the overlay and the detections side by side.",
    pillar: "Research & Applied ML",
    categories: ["AI/ML", "Software Engineering"],
    status: "Prototype",
    year: 2025,
    period: "Nov 2025",
    role: "Author",
    team: null,
    stack: ["Python", "FastAPI", "httpx", "Pydantic v2", "Tesseract", "Gemini", "Streamlit"],
    // No public link.
    links: [],
    related: [{ label: "Related publication (second author)", href: "/research" }],
    body: [
      {
        h: "The pipeline",
        ul: [
          "Gateway: accepts the upload and calls each stage in order.",
          "Detection: Tesseract word boxes.",
          "Recognition: either Tesseract, which tries the hinted language, then the default, then a list of fifteen; or a single Gemini 2.5 Flash call that reads all boxes at once and returns structured JSON.",
          "Translation: a batched Gemini call.",
          "Overlay: fills each box with the averaged colour of a thin strip around it, estimates the ink colour, and binary-searches a font size that fits.",
        ],
      },
      {
        p: [
          "The schemas are strict Pydantic models, and a start script brings each service up only after the previous one passes its health check.",
        ],
      },
      {
        h: "How it relates to the paper",
        p: [
          "This came out of the same capstone as the IEEE Access paper I co-authored, but it is a different implementation. The paper's pipeline uses a YOLOv11-based detector with multi-scale attention, EasyOCR and PaddleOCR recognition, and a translation step; that code lives in the first author's repository. LinguaLens is my service architecture built on Tesseract and Gemini.",
        ],
      },
    ],
    detail: {
      limits: [
        "The gateway retries even on client errors.",
        "The overlay fonts cover Latin-based scripts only, so Chinese, Japanese, Korean and Indic translations won't render yet.",
        "The target language is fixed when the translation service starts.",
      ],
    },
    revisions: [
      { rev: "A", change: "Services, schemas, gateway, start script", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "B", change: "Gemini recognition path", attribution: "AS", credits: [{ who: "AS" }] },
      { rev: "C", change: "Streamlit dashboard", attribution: "AS", credits: [{ who: "AS" }] },
    ],
    evidence: ["LL-1", "LL-2", "LL-3", "LL-4", "LL-5", "LL-6", "LL-7", "LL-8", "LL-10", "RP-4", "RP-7"],
  },
  {
    slug: "doc-extract-service",
    sheet: "T-203",
    hasPage: true,
    visibility: "public",
    name: "doc-extract-service",
    summary:
      "A Postgres-backed job queue, built as the foundation for a document-extraction service, without a separate broker.",
    pillar: "Developer Tools & Infrastructure",
    categories: ["Infrastructure", "Software Engineering"],
    status: "In progress",
    year: 2026,
    period: null,
    role: "Author",
    team: null,
    stack: [],
    links: [],
    body: [
      {
        ul: [
          "How jobs are handled: workers claim jobs with FOR UPDATE SKIP LOCKED; a completion is accepted only if the job's status, id and attempt number still match, so a worker holding a stale claim can't overwrite a newer result; failures back off exponentially and a job is marked dead after five attempts; a five-minute lease and a sweeper return jobs whose claims went stale.",
          "Tests: 39 in all. In one concurrency test, four workers processed 500 jobs and each job completed once under the tested conditions.",
          "Status: the extraction step itself is still a stub. (Private repository.)",
        ],
      },
    ],
    evidence: ["DX-1"],
  },
  {
    slug: "tenantscope",
    sheet: "T-205",
    hasPage: true,
    visibility: "public",
    name: "tenantscope",
    tagline: "Tenant-filter check for test suites · in progress",
    summary:
      "Will read the SQL your test suite actually sends and flag queries on tenant tables that have no tenant filter, with the call site. Built for app-layer isolation (Drizzle, Kysely, pg), not row-level security.",
    pillar: "Developer Tools & Infrastructure",
    categories: ["Developer Tools"],
    status: "In progress",
    year: 2026,
    period: null,
    role: "Author",
    team: null,
    stack: ["TypeScript", "PostgreSQL"],
    links: [],
    evidence: ["TS-1"],
  },
  {
    slug: "docdrift",
    sheet: "R-304",
    hasPage: false,
    visibility: "public",
    name: "DocDrift",
    summary:
      "Upload PDFs to a conversation and ask questions. Answers are extracted from the documents: FastEmbed embeddings, a NumPy cosine search, and the best-matching sentences returned as the answer. It started with Gemini and FAISS, then moved to local models to fit a 4 GB deployment image. It has no tests yet.",
    pillar: "Research & Applied ML",
    categories: ["AI/ML", "Full Stack"],
    status: "Prototype",
    year: 2025,
    period: null,
    role: "Author",
    team: null,
    stack: [],
    // No public link.
    links: [],
    evidence: ["DD-1"],
  },
  // No public link.
  archive("X-409", "task-manager", "task-manager", "Deploy and docs work on a tutorial project.", ["Full Stack"], "Contributor (deploy and docs on a tutorial base)", "Archived", 2024),
  archive("X-410", "bot-iot-ids", "Bot-IoT intrusion detection", "Tree models (contribution, PR #3).", ["AI/ML"], "Contributor", "Contribution", null),
  archive("X-411", "netflix-analysis", "Netflix analysis", "A small patch (contribution).", ["AI/ML"], "Contributor", "Contribution", 2024),
  archive("X-413", "veda", "Veda", "A UI redesign of a medical-assistant app (contribution).", ["Frontend & Interactive"], "Contributor (UI redesign)", "Contribution", 2026),
  archive("X-414", "timetable-scheduler", "Timetable scheduler", "VIT-AP timetable to Google Calendar (contribution).", ["Software Engineering"], "Contributor", "Contribution", null),
];

/** An archive register row: no page, one line, at most one public link. */
function archive(
  sheet: string,
  slug: string,
  name: string,
  summary: string,
  categories: Category[],
  role: string,
  status: Status,
  year: number | null,
  href?: string,
  label = "GitHub",
): Project {
  return {
    slug, sheet, hasPage: false, visibility: "public", name, summary,
    pillar: "Archive", categories, status, year, period: null, role, team: null,
    stack: [], links: href ? [{ label, href }] : [], evidence: [],
  };
}

export type Publication = {
  slug: "ieee-access-2026";
  sheet: "R-301";
  route: "/research";
  hasPage: true;
  visibility: Visibility;
  name: string;
  pillar: "Research & Applied ML";
  categories: Category[];
  status: "Released";
  year: 2026;
  role: string;
  title: string;
  summary: string;
  description: string;
  authors: { name: string; isSelf: boolean }[];
  correspondingAuthor: string;
  venue: "IEEE Access";
  issn: "2169-3536";
  type: "Journal article (Early Access)";
  dateAdded: "2026-11-09";
  volume?: string;
  doi: string;
  articleNumber: string;
  licence: { name: "CC BY 4.0"; url: "https://creativecommons.org/licenses/by/4.0/" };
  contribution: string;
  results: { measure: string; mlt2019: string; rects: string }[];
  links: Link[];
  revisions: Revision[];
  related: ["lingualens"];
  evidence: string[];
};

export const publication: Publication = {
  slug: "ieee-access-2026",
  sheet: "R-301",
  route: "/research",
  hasPage: true,
  visibility: "public",
  name: "IEEE Access publication",
  pillar: "Research & Applied ML",
  categories: ["Research", "AI/ML"],
  status: "Released",
  year: 2026,
  role: "Second author: web application and backend",
  title:
    "An End-to-End Deep Learning Driven Web Application for Multilingual Scene Text Understanding and Translation Using Multi-Scale CBAM and Cross-Attention Mechanism",
  summary:
    "Text in photos of streets and signboards defeats most OCR: clutter, perspective, and scripts with very different stroke widths. The paper builds an end-to-end framework that detects, recognises and translates multilingual scene text, delivered as a web application. Detection uses a YOLOv11 baseline with a multi-scale attention module (three parallel kernel sizes for different stroke widths) and cross-attention between a deep branch and a high-resolution branch. Recognition uses EasyOCR and a fine-tuned PaddleOCR model.",
  description:
    "IEEE Access (2026): multilingual scene-text understanding and translation. Second author; web application and backend.",
  authors: [
    { name: "T. R. S. Santhosh", isSelf: false },
    { name: "A. Saha", isSelf: true },
    { name: "T. Khan", isSelf: false },
    { name: "A. H. Shahid", isSelf: false },
  ],
  correspondingAuthor: "A. H. Shahid",
  venue: "IEEE Access",
  issn: "2169-3536",
  type: "Journal article (Early Access)",
  dateAdded: "2026-11-09",
  doi: "10.1109/ACCESS.2026.3752123",
  articleNumber: "11783363",
  licence: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  contribution: "Web application and backend implementation",
  results: [
    { measure: "Detection H-mean", mlt2019: "75.16%", rects: "86.66%" },
    { measure: "Detection mAP@0.5", mlt2019: "0.663", rects: "0.797" },
    { measure: "Recognition 1-NED", mlt2019: "0.7063", rects: "0.8566" },
  ],
  links: [
    { label: "Read on IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11783363" },
    { label: "DOI", href: "https://doi.org/10.1109/ACCESS.2026.3752123" },
    {
      label: "First author's code and data",
      href: "https://github.com/SaiSanthosh1508/End-to-End-Text-Translation-Pipeline",
    },
  ],
  revisions: [
    { rev: "A", change: "The published research: method, models, training and evaluation", attribution: "co-authored", credits: [{ who: "co-authors", part: "the paper's four authors; individual roles not stated" }] },
    { rev: "B", change: "Web application and backend implementation", attribution: "AS", credits: [{ who: "AS" }] },
  ],
  related: ["lingualens"],
  evidence: ["RP-1", "RP-2", "RP-3", "RP-4", "RP-5", "RP-7"],
};

/** IEEE reference style, for the copy-citation buttons. */
export const citation = `${publication.authors
  .map((a) => a.name)
  .join(", ")
  .replace(/, ([^,]*)$/, ", and $1")}, "${publication.title}," ${publication.venue}, ${publication.year}, doi: ${publication.doi}.`;

// ---------------------------------------------------------------------------
// Publication gate and register
// ---------------------------------------------------------------------------

/** The publication gate. Every page, the sitemap and metadata read through this. */
export function publicOnly<T extends { visibility: Visibility }>(entries: T[]): T[] {
  return entries.filter((entry) => entry.visibility === "public");
}

export const publicProjects = publicOnly(projects);
/** Projects with their own /work/<slug> page. */
export const sheets = publicProjects.filter((p) => p.hasPage);
/** Featured sheets in rank order. */
export const featured = sheets
  .filter((p) => p.rank !== undefined)
  .sort((a, b) => a.rank! - b.rank!);

/** The four projects that get the full homepage treatment; the rest of `featured` are "also built". */
export const flagships = featured.filter((p) => p.rank! <= 4);
export const alsoBuilt = featured.filter((p) => p.rank! > 4);

/**
 * Real screenshots, shown as hover previews. Only Abhineet's own published
 * work: products other people own get none until their owners clear one.
 */
export const previews: Record<string, { src: string; alt: string }> = {
  pyxtrace: {
    src: "/work/pyxtrace-demo-poster.jpg",
    alt: "pyxtrace diff main HEAD in a terminal: three functions regressed, each on the call path of the changed handle_request",
  },
  unirgb: {
    src: "/work/unirgb-app.jpg",
    alt: "UniRGB 0.1.0: controllable and monitor-only devices on the left, and the lighting panel for a DRAM module with its requested and confirmed colour",
  },
};

/** The stack map's projects and groups. Every tool comes from one of these projects' `stack`. */
const stackProjects = ["median-cms", "cardboard-trading", "pyxtrace", "unirgb", "lingualens", "tenantscope"].map(
  (slug) => {
    const project = publicProjects.find((p) => p.slug === slug);
    if (!project) throw new Error(`content.ts: stack map project ${slug} is not public`);
    return project;
  },
);
const stackGroups = [
  { label: "Languages", tools: ["TypeScript", "Python", "Rust", "PL/pgSQL"] },
  { label: "Web and APIs", tools: ["Next.js", "tRPC", "Leptos", "FastAPI", "Pydantic v2", "httpx", "Streamlit"] },
  { label: "Data and edge", tools: ["PostgreSQL", "Cloudflare Workers", "D1", "R2", "Queues"] },
  { label: "Systems", tools: ["sys.settrace", "sys.monitoring", "HID", "SMBus", "PawnIO", "Tk", "Rich"] },
  { label: "Testing and release", tools: ["Vitest", "pytest", "Playwright", "GitHub Actions", "PyInstaller", "Inno Setup"] },
  { label: "OCR and models", tools: ["Tesseract", "Gemini"] },
];
export const stackMap = {
  projects: stackProjects.map((p) => ({ slug: p.slug, name: p.name })),
  groups: stackGroups.map((g) => ({
    label: g.label,
    tools: g.tools.map((name) => ({
      name,
      used: stackProjects.filter((p) => p.stack.includes(name)).map((p) => p.slug),
    })),
  })),
};

/** Attribution rules for revision rows. Returns the problems found. */
export function revisionProblems(revisions: Revision[]): string[] {
  const problems: string[] = [];
  for (const r of revisions) {
    const who = r.credits.map((c) => c.who);
    const hasAS = who.includes("AS");
    const others = who.filter((w) => w !== "AS");
    const ok =
      r.attribution === "AS" ? who.length > 0 && others.length === 0
      : r.attribution === "shared" ? hasAS && others.length > 0
      : r.attribution === "others" ? who.length > 0 && !hasAS
      : r.attribution === "co-authored" ? who.includes("co-authors")
      : !hasAS; // unresolved: never credited to AS
    if (!ok) problems.push(`rev ${r.rev}: "${r.attribution}" does not match credits [${who.join(", ")}]`);
  }
  const revs = revisions.map((r) => r.rev);
  if (new Set(revs).size !== revs.length) problems.push("duplicate rev letter");
  return problems;
}

export const statusLabel = (status: Status) =>
  status === "Attempted" ? "Not merged" : status;

export type RegisterRow = {
  sheet: string;
  slug: string;
  name: string;
  pillar: Pillar;
  categories: Category[];
  role: string;
  status: Status;
  year: number | null;
  /** = slug; rendered as the row's id. */
  anchorId: string;
  href: string;
  hasPage: boolean;
  summary: string;
  publicLinks: Link[];
  rank?: number;
};

export function toRegisterRow(entry: Project | Publication): RegisterRow {
  const isPublication = "route" in entry;
  return {
    sheet: entry.sheet,
    slug: entry.slug,
    name: entry.name,
    pillar: entry.pillar,
    categories: entry.categories,
    role: entry.role,
    status: entry.status,
    year: entry.year,
    anchorId: entry.slug,
    href: isPublication
      ? entry.route
      : entry.hasPage
        ? `/work/${entry.slug}`
        : `/work#${entry.slug}`,
    hasPage: entry.hasPage,
    summary: entry.summary,
    publicLinks: entry.links,
    rank: isPublication ? undefined : entry.rank,
  };
}

/** Year descending (unknown last), then rank, then sheet number. */
export const register: RegisterRow[] = [
  ...publicProjects,
  ...publicOnly([publication]),
]
  .map(toRegisterRow)
  .sort(
    (a, b) =>
      (b.year ?? 0) - (a.year ?? 0) ||
      (a.rank ?? 99) - (b.rank ?? 99) ||
      a.sheet.localeCompare(b.sheet),
  );

// ---------------------------------------------------------------------------
// MedianCMS work log: notes of the median-cms project
// ---------------------------------------------------------------------------

export type WorkPost = {
  slug: string;
  title: string;
  /** One line under the title. Says what the work was, not why it mattered. */
  dek: string;
  period: string;
  tags: string[];
  body: Block[];
  evidence: string[];
};

/**
 * Write-ups of individual pieces of work inside a product six engineers built,
 * so the framing stays honest about what was mine and what was the team's.
 */
export const workPosts: WorkPost[] = [
  {
    slug: "multi-tenant-scoping",
    title: "Scoping the database by tenant",
    dek: "A 560-line migration adding website scoping to the RPC layer, in my second month.",
    period: "Feb 2026",
    tags: ["PostgreSQL", "PL/pgSQL", "Multi-tenancy"],
    evidence: ["MC-3"],
    body: [
      {
        p: [
          "The CMS serves many client websites out of one database. A set of routing RPCs were not scoped by website — they were correct in practice because of how the application called them, which is a different thing from being correct.",
        ],
      },
      {
        h: "The work",
        p: [
          "One migration, 560 lines of SQL, threading website scoping through the routing functions and their callers. It is not clever code. It is the kind of change where the only thing that matters is that you didn't miss one, because a miss in a multi-tenant product is a data leak rather than a bug.",
          "The same theme came back twice more — once in the performance work, where a route matcher was scanning across tenants, and once making proxied admin links resolve to the right organisation. Tenancy isn't a feature you finish.",
        ],
      },
      {
        p: [
          "This landed in my second month, which surprised me at the time. It's also the reason the later performance work read as a tenancy problem to me and not just a slow query.",
        ],
      },
    ],
  },
  {
    slug: "test-suite",
    title: "Becoming the person who writes the tests",
    dek: "Roughly 35 pull requests over five weeks, and the largest share of the test suite.",
    period: "Feb — Mar 2026",
    tags: ["Vitest", "TypeScript", "Testing"],
    evidence: ["MC-4"],
    body: [
      {
        p: [
          "A six-engineer team was merging around 95 commits a month into a CMS with thin regression coverage. Nobody assigned this to me. It was the most useful thing I could see to do, and doing it turned out to be the best map of the codebase I could have drawn.",
        ],
      },
      {
        h: "What went in",
        ul: [
          "Harnesses for the parts that make testing this codebase annoying: the Supabase data layer, tRPC context, and the WASM boundary.",
          "Coverage by subsystem rather than by file — auth and security, API routes, server actions, block lifecycle and CRUD procedures, the renderer core, script and asset procedures.",
          "Tooling that reports coverage, so the number was visible to everyone instead of being something you ran locally and forgot.",
        ],
      },
      {
        h: "The tests worth having",
        p: [
          "Not the happy paths. The highest-value tests were the ones covering failure: WASM failing to initialise, an upstream proxy returning garbage, the paths nobody exercises until production does it for them.",
          "I also fixed a flaky lazy-load test rather than retrying it. A flaky suite is worse than a small one, because people stop reading the red.",
        ],
      },
      {
        p: [
          "I ended up writing about a third of all test code in the repository, more than anyone else on the team. Six months later it is still the contribution I'd defend hardest, and it's the one that shows up on no dashboard.",
        ],
      },
    ],
  },
  {
    slug: "query-performance",
    title: "Three slow endpoints and a query that scanned every tenant",
    dek: "Three routing procedures with multi-second p99. The worst one was also a tenancy bug.",
    period: "Apr 2026",
    tags: ["PostgreSQL", "PL/pgSQL", "Sentry"],
    evidence: ["MC-5"],
    body: [
      {
        p: [
          "Production monitoring showed three routing procedures with multi-second p99 latency. I took the investigation and the fixes.",
        ],
      },
      {
        h: "What each one turned out to be",
        ul: [
          "Block ID validation was running a correlated subquery per block. Rewritten as a single = ANY() set operation.",
          "A missing composite index. Adding it fixed the endpoint with no application change at all, which is the most satisfying kind of fix and the least interesting to write about.",
          "The route pattern matcher was regex-scanning every tenant's routes to find one website's match. Filtering by tenant and marking the function STABLE fixed the latency. It was also, separately, an isolation problem: a function that reads across tenants to answer a single-tenant question is one bug away from returning the wrong one.",
        ],
      },
      {
        h: "The risky part",
        p: [
          "The rewrites dropped the previous function overloads, so every caller in the monorepo had to move in lockstep. That went out as one reviewed PR with the breaking change spelled out in the description, rather than a series of small ones that would each have left the tree half-migrated.",
        ],
      },
      {
        h: "What I got wrong",
        p: [
          "I recorded the baselines carefully and never recorded the after. The fixes are correct and the reasoning is documented, but I cannot tell you what the p99 became, which means I can't honestly claim an improvement figure. Measuring afterwards costs about ten minutes. I do it now.",
        ],
      },
    ],
  },
  {
    slug: "postmessage-and-sanitisation",
    title: "Two SSRF issues, an XSS path and a CVE",
    dek: "Security work in a multi-tenant product, mostly found by reading code nobody was looking at.",
    period: "Apr — May 2026",
    tags: ["Security", "Next.js", "TypeScript"],
    evidence: ["MC-6"],
    body: [
      {
        p: [
          "None of these came from a report. They came from working in the surrounding code and noticing something.",
        ],
      },
      {
        h: "The findings",
        ul: [
          "Two server-side request forgery issues.",
          "A cross-site scripting path between the CMS and the sites it previews.",
          "A published Next.js CVE (CVE-2026-23864) — an upgrade, plus verifying nothing in our usage broke on the way.",
        ],
      },
      {
        h: "The one that needed design, not a patch",
        p: [
          "The cross-site scripting fix is a single sanitisation layer that all rendered content goes through, which is not small, because the interesting question is what to allow rather than what to strip. Sanitisers that strip too much break real content and get bypassed by whoever needs the content to work.",
        ],
      },
    ],
  },
  {
    slug: "cross-framework-cli",
    title: "A scaffolding CLI that only scaffolded one framework",
    dek: "Making 'framework-agnostic' true at the point a developer first types a command.",
    period: "May 2026",
    tags: ["TypeScript", "Bun", "TanStack Start", "npm"],
    evidence: ["MC-7"],
    body: [
      {
        p: [
          "create-median-app is a published npm CLI that scaffolds an app pre-wired to the CMS. I did not create it and I do not maintain it — a colleague owns roughly three quarters of it. I contributed one feature, and it is the one that made the tool stop contradicting the product.",
        ],
      },
      {
        h: "The contradiction",
        p: [
          "We told people the renderer was framework-agnostic. The CLI produced Next.js apps and nothing else. That is the first thing a developer touches, so whatever it does is what they believe.",
        ],
      },
      {
        h: "What I built",
        ul: [
          "Restructured the template tree into per-framework namespaces, so adding a third framework is additive rather than a rewrite of the CLI.",
          "A three-tier framework resolution layer: an explicit --framework flag, else inference from which of the three published binaries invoked the process, else an interactive prompt.",
          "TanStack Start as the second target, including wiring its splat routing to the CMS's parametric route helper.",
        ],
      },
      {
        h: "The fiddly part",
        p: [
          "Binary-name inference. The package ships three bins, so running the TanStack binary has already answered the framework question and prompting again is rude. Working out how you were invoked is annoying because npm and bun expose that differently, so the CLI checks several sources. Flag coverage also has to be complete, or the tool hangs on a prompt in CI.",
        ],
      },
      {
        h: "What I'd do differently",
        p: [
          "I shipped it without tests. The resolution logic branches across flags, binary names and two template registries — precisely the shape unit tests exist for. I hold a much higher bar in product code and I applied a lower one here because it was 'just tooling'. That was not a good reason.",
        ],
      },
    ],
  },
  {
    slug: "pages-surface",
    title: "The Pages surface",
    dek: "The screen editors use to reason about site structure, and what it has to admit it doesn't know.",
    period: "May 2026",
    tags: ["React", "Next.js", "RSC"],
    evidence: ["MC-8"],
    body: [
      {
        p: [
          "Pages is where an editor sees how the site is put together — what routes exist, what content is bound to them, what will actually resolve. I built and iterated most of this surface; a colleague holds the rest.",
        ],
      },
      {
        h: "The design problem",
        p: [
          "The honest state of a page is more complicated than 'published'. A page can exist, have content, and still not be reachable because its route has no binding. Showing that as a normal page is a lie. Hiding it is worse.",
          "So the surface distinguishes bindings that were set manually from ones resolved automatically, and it renders a distinct preview state for pages that currently cannot route. It is less tidy than a uniform list. It is also the only version that tells the truth.",
        ],
      },
      {
        p: [
          "The route rename flow from the migration engine lands here too — this is where an editor triggers a rename and reviews what the resolver wasn't sure about.",
        ],
      },
    ],
  },
  {
    slug: "live-preview-overlays",
    title: "Editing overlays that don't know what framework they're on",
    dek: "In-context editing inside a cross-origin preview iframe, for any host frontend.",
    period: "May — Jun 2026",
    tags: ["TypeScript", "React", "TanStack Start"],
    evidence: ["MC-9"],
    body: [
      {
        p: [
          "A headless CMS sells on being framework-agnostic. That claim gets tested by live preview: an editor loads their real site in an iframe, clicks a heading, and edits it in place. The overlay doing that cannot assume React, or Next.js, or anything about how the host page renders.",
        ],
      },
      {
        h: "What the work involved",
        ul: [
          "An overlay script that operates on the DOM directly rather than through any framework's component tree, so the same script works against a Next.js app and a TanStack Start app.",
          "Click interception that distinguishes 'the editor is selecting a block' from 'the editor is using the site', which is subtler than it sounds when the site has its own click handlers.",
          "Cross-origin message passing between the CMS shell and the previewed site, which later became a security problem worth its own write-up.",
        ],
      },
      {
        p: [
          "I wrote a bit over half of the overlay script; the rest is a colleague's. Rendering support for TanStack Start in the CMS renderer was mine, and I shipped scaffolding support for the same framework in our CLI the same day — the two halves of one capability.",
        ],
      },
    ],
  },
  {
    slug: "university-migration",
    title: "Moving a production education platform off Sanity",
    dek: "Dogfooding: migrating an education platform onto our own CMS. Co-led.",
    period: "Jun — Jul 2026",
    tags: ["Next.js", "TypeScript", "Turborepo"],
    evidence: ["MC-10"],
    body: [
      {
        p: [
          "The education platform is a real platform with real users, running on Sanity. Moving it onto our own CMS was the first serious test of whether the product worked for someone who wasn't us. I co-led this with one other engineer — we wrote roughly half the integration layer each.",
        ],
      },
      {
        h: "What I worked on",
        ul: [
          "The CMS write client for document upserts, and migrating the data layer and diploma issuance across.",
          "Turning /events/{event} into a CMS-driven dynamic route, plus catch-all CMS routing for the rest.",
          "Splitting lesson detail and knowledge-check pages into composable CMS blocks instead of hardcoded templates.",
          "Deriving application types from the generated CMS schemas, so the app breaks at compile time when the model changes rather than at runtime.",
          "Removing the Sanity code once nothing depended on it.",
        ],
      },
      {
        h: "Why it was worth doing",
        p: [
          "Consuming your own CMS finds things no internal test suite does — reference hydration for author avatars, image reference resolution, locale routing surviving the move to a shared proxy. Several CMS improvements came directly out of being annoyed by our own product for a few weeks.",
        ],
      },
    ],
  },
  {
    slug: "media-library-rebuild",
    title: "Rebuilding a live media library without taking it down",
    dek: "A blue-green rewrite: new route, parallel component tree, incremental cutover.",
    period: "Jun — Aug 2026",
    tags: ["React", "Next.js", "PostgreSQL"],
    evidence: ["MC-11"],
    body: [
      {
        p: [
          "The old media library worked, in the sense that it did not crash. Editors used it daily and disliked it. Rewriting a surface people depend on every day is the kind of task that goes badly if you do it in one commit.",
        ],
      },
      {
        h: "The approach",
        p: [
          "Blue-green, at the component level. I built a new route with a parallel component tree next to the existing one instead of editing it in place. Both shipped, both worked, and the new one grew feature by feature until it was worth switching to — grid and pagination first, then bulk selection, then the asset details panel, then rename.",
          "Every one of those was a small merge that could not break the library people were currently using. Nothing had to be finished before anything else could ship.",
        ],
      },
      {
        h: "The one genuinely tricky bit",
        p: [
          "Rename. Filenames have to be unique per organisation, which means the check belongs in the database rather than in the form, and the failure has to come back as something an editor can act on rather than a constraint violation. That was more work than the entire grid.",
        ],
      },
      {
        p: [
          "The new tree is around 1,900 lines and all of it is mine. It runs alongside the legacy library rather than having replaced it in one motion, which is exactly what I wanted.",
        ],
      },
    ],
  },
  {
    slug: "route-binding-migration",
    title: "Renaming a URL without breaking every page behind it",
    dek: "A confidence-scored resolver that reconnects orphaned content bindings when an editor restructures a route.",
    period: "Jul 2026",
    tags: ["TypeScript", "PostgreSQL", "tRPC", "Vitest"],
    evidence: ["MC-12"],
    body: [
      {
        p: [
          "This is the piece of work I would show someone first. I designed and built it end to end — the database migration, the resolution engine, the API procedures, the review UI and the tests. It is about 1,450 lines of engine plus roughly 1,300 lines of tests, and four lines of it were written by somebody else.",
        ],
      },
      {
        h: "The problem",
        p: [
          "A route in the CMS is a pattern like /blog/[slug]. Documents get bound to it through its parameters. Rename the path — say to /articles/[postSlug] — and every one of those bindings points at a parameter that no longer exists. The pages don't error. They just quietly stop resolving, and the first person to find out is a reader hitting a 404 on content that was published months ago.",
          "So route renaming was effectively forbidden. Editors who wanted to restructure URLs had to ask an engineer, and the engineer had to do it by hand.",
        ],
      },
      {
        h: "The approach",
        p: [
          "The shape of it is a constraint resolver. Before anything changes, take a snapshot of every existing binding. Then index every candidate document by (schema name, slug field, normalised value), reading both the primary slug field and the alias fields. For each parameter in the new route, score the candidates from 0 to 100.",
          "Anything at 90 or above resolves automatically. Anything below that gets surfaced in a review dialog for a human to decide. A binding's confidence is the min() of its parameters, not the average — one uncertain parameter should drag the whole binding into review, and averaging would hide exactly the case you want to catch.",
        ],
      },
      {
        h: "The parts that were actually hard",
        ul: [
          "Ambiguity detection. A single document can list the same slug across four separate alias arrays. Naive candidate counting saw four matches, called it ambiguous and pushed an unambiguous binding into manual review. The fix was collapsing candidates by document before the count — a small function that removed a large amount of pointless human work.",
          "Renamed parameters. When a parameter's name changes but its position doesn't, name matching finds nothing. There's a positional fallback for that, plus spelling tolerance for the near-misses.",
          "Two generations of data. Legacy JSONB rows store keys in snake_case; newer writes use camelCase. Every read path has to tolerate both, because there is no moment where the old rows stop existing.",
        ],
      },
      {
        h: "Migration discipline",
        p: [
          "The schema change shipped first, on its own, in a 295-line PostgreSQL migration — an expand phase, deployed and running before any code depended on it. The engine came afterwards. That ordering is the difference between a rollout and an outage.",
        ],
      },
      {
        h: "What I took from it",
        p: [
          "The matching algorithm is the least interesting part. The design decision that mattered was choosing where automation stops. It could have auto-resolved everything and been right most of the time — but the failure mode here is silently broken published content, and most of the time is not good enough when nobody finds out.",
        ],
      },
    ],
  },
  {
    slug: "reproducible-rust-builds",
    title: "Build integrity in a language I don't write",
    dek: "Tracking Cargo.lock and enforcing --locked in CI. Small, boring, worth it.",
    period: "Aug 2026",
    tags: ["Rust", "CI"],
    evidence: ["MC-13"],
    body: [
      {
        p: [
          "The repository has two Rust services. I have written zero lines of Rust in them and I don't claim the language — my involvement is dependency and CI hygiene, and I'd rather say that plainly than let a lockfile commit look like Rust experience on a contribution graph.",
          "What was wrong: Cargo.lock wasn't tracked, so the services didn't build the same way twice. Tracking it and enforcing --locked in CI makes the build reproducible. Ten minutes of work, no visible result, and it stops the class of incident where CI is green and a machine somewhere isn't.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const about = [
  "I'm a software engineer from India, with a B.Tech in Computer Science from VIT-AP (2022–2026, CGPA 9.25).",
  "For most of 2026 I was a contract engineer on MedianCMS, a multi-tenant headless CMS built by a six-person team. My work there was the unglamorous kind that decides whether a product can be trusted: scoping the database by tenant, chasing three slow endpoints down to a missing index and a query that scanned every tenant, writing about a third of the test code, and designing the engine that lets editors rename a URL without silently breaking the pages behind it.",
  "Since October I've worked on Cardboard, a Magic: The Gathering and Pokémon catalog built in Rust on Cloudflare Workers. The platform is its owner's. I built the Pokémon import, search, deck rules and set pages on top of the owner's catalog design, extended the owner's price refresh to Pokémon, ported the deck builder to Rust, built a local game-shop finder from OpenStreetMap, and ran a security audit and shipped its fixes.",
  "I work on engineering at PostDock, an AI-native studio, and I'm second author on an IEEE Access paper about reading and translating multilingual text in photos. My part of that paper was the web application and backend.",
  "I like problems where “mostly right” isn't good enough, and I try to leave behind a check that will notice if things stop being right. When I don't have a number, I say so instead of rounding one up.",
];

export const principles = [
  {
    href: "/work/pyxtrace",
    title: "Measure before fixing, and keep the measurement.",
    body: "PyxTrace exists because timings can't be gated on. The MedianCMS performance post admits the after-numbers were never recorded, and the lesson is stated plainly.",
  },
  {
    href: "/work/median-cms",
    title: "Decide where automation stops.",
    body: "The route resolver auto-fixes only at ≥90 confidence and takes the minimum, not the average. Pokémon legality says “unresolved” rather than guess.",
  },
  {
    href: "/work/unirgb",
    title: "Make the dangerous thing impossible, not just discouraged.",
    body: "UniRGB's address fences and banned-primitive test. Cardboard's private-network guard on its website verifier. Tenant filters inside the function, not in the caller.",
  },
  {
    href: "/work/cardboard-trading",
    title: "Say what isn't yours, and what doesn't work.",
    body: "Every project here says which parts were mine and which were the owner's or the team's. PyxTrace's README leads with what it can't see.",
  },
];

export const contact =
  "If you're hiring for backend, platform or developer-tools work, or want to build something with PostDock, email is best. I read everything.";

/** The experience ledger, newest first. `href` goes to the work itself. */
export const experience: {
  period: string;
  org: string;
  role: string;
  body: string;
  href?: string;
}[] = [
  {
    period: "Oct 2026 – now",
    org: "Cardboard.Trading",
    role: "Software engineer, with the owner",
    body: "Pokémon as a second game, deck rules, a shop atlas from open data and a security audit, on a Rust catalog running on Cloudflare Workers.",
    href: "/work/cardboard-trading",
  },
  {
    period: "Current",
    org: "PostDock",
    role: "Engineering",
    body: "An AI-native studio. I contribute to its engineering.",
    href: "https://postdock.co",
  },
  {
    period: "Jan – Aug 2026",
    org: "MedianCMS",
    role: "Software engineer, contract",
    body: "A multi-tenant headless CMS, with a team of six: tenancy, query performance, a third of the test code and a route-rename engine.",
    href: "/work/median-cms",
  },
  {
    period: "2022 – 2026",
    org: "VIT-AP",
    role: "B.Tech, Computer Science and Engineering",
    body: "CGPA 9.25.",
  },
  {
    period: "During B.Tech",
    org: "Mozilla Open Source Community, VIT-AP",
    role: "Technical Lead",
    body: "Led a team of 12+, mentoring juniors on GitHub workflows.",
  },
  {
    period: "2025",
    org: "Google Dev Sprint '25",
    role: "Finalist",
    body: "Built and presented a working prototype under time constraints, judged by industry leads.",
  },
];

export const certifications = [
  { name: "Microsoft Certified: Azure AI Engineer Associate", issuer: "Microsoft" },
  { name: "GitHub Foundations", issuer: "GitHub" },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
  },
];

// ---------------------------------------------------------------------------
// Build-time guards: a violation fails `next build`.
// ---------------------------------------------------------------------------

/** Open-item markers and internal decision IDs must never reach a public string. */
const marker = /\[VERIFY|\bQ\d{1,2}\b/;
const publicData = JSON.stringify([
  site, intro, now, publicProjects, publicOnly([publication]), workPosts,
  about, principles, contact, certifications,
  headline, statusBoard, experience,
]);
const hit = publicData.match(marker);
if (hit) throw new Error(`content.ts: open-item marker in public copy: ${hit[0]}`);

for (const entry of [...publicProjects, publication]) {
  const problems = revisionProblems(entry.revisions ?? []);
  if (problems.length) throw new Error(`content.ts: ${entry.slug} revisions: ${problems.join("; ")}`);
}

// The check itself must reject wrong credits, or a broken rule would pass everything above.
const wrongCredits: Revision[] = [
  { rev: "A", change: "x", attribution: "AS", credits: [{ who: "team" }] },
  { rev: "A", change: "x", attribution: "shared", credits: [{ who: "team" }] },
  { rev: "A", change: "x", attribution: "others", credits: [{ who: "AS" }] },
  { rev: "A", change: "x", attribution: "unresolved", credits: [{ who: "AS" }] },
];
for (const r of wrongCredits)
  if (!revisionProblems([r]).length) throw new Error(`content.ts: revisionProblems accepts "${r.attribution}" credited to ${r.credits[0].who}`);

// The stack map may only show what the project stacks say, and must show all of it.
const mappedTools = stackMap.groups.flatMap((g) => g.tools);
for (const tool of mappedTools)
  if (!tool.used.length) throw new Error(`content.ts: stack map tool ${tool.name} is in no project's stack`);
for (const project of stackProjects)
  for (const name of project.stack)
    if (!mappedTools.some((t) => t.name === name))
      throw new Error(`content.ts: ${project.slug} stack item ${name} has no stack map group`);

const slugs = register.map((row) => row.slug);
if (new Set(slugs).size !== slugs.length)
  throw new Error("content.ts: duplicate register slug");
