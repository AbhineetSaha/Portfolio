# Abhineet Saha · personal site

Personal site. Next.js 16 (App Router), React 19, Tailwind v4, TypeScript.
Every route is statically prerendered. Client JavaScript is limited to the
résumé dialog, the copy buttons, the `/work` filter and two small demos on the
homepage (`app/components/resolver-demo.tsx`, `app/components/noise-demo.tsx`).

## Development

```bash
npm run dev     # http://localhost:3000
npm run build   # production build (static export to out/)
npm run lint    # eslint
npm run preview # build, then serve out/ on the Workers runtime (http://localhost:8787)
npm run deploy  # build, then deploy to Cloudflare Workers (`wrangler login` first)
```

Hosting is an assets-only Cloudflare Worker ([`wrangler.jsonc`](wrangler.jsonc)) serving the
static export. Redirects for retired URLs live in [`public/_redirects`](public/_redirects);
`next.config.ts` redirects don't run in an export.

## Editing content

All copy lives in [`app/content.ts`](app/content.ts): identity, the headline and
hero status board, projects and their briefs, experience, the publication, the
MedianCMS work log, About, links. Nothing is
hardcoded into markup, so changing a word never means touching a component.

Adding a project means appending to the `projects` array with
`visibility: "public"`. Its register row (`/work`), its page (`/work/<slug>`, when
`hasPage` is true), the sitemap entry and, for featured entries (`rank`), the
homepage listing all follow from it. Ranks 1 to 4 are the homepage's flagship
case studies; higher ranks go under "Also built". A featured project's `brief`
answers the same questions in the same order on the homepage and its page.
Entries whose publication isn't approved are not added to this file at all.
`content.ts` fails the build if a public string contains an open-item marker or
two entries share a slug.

### Write-ups

Long-form write-ups live next to their project, not in a separate blog. Add an
MDX file to `content/projects/<project-slug>/` and it is served at
`/work/<project-slug>/<file-name>`, listed under "Notes on this project" on the project
page and on `/notes`, and added to the sitemap. Each file needs frontmatter:

```mdx
---
title: Counting instead of timing
description: One line, used in listings and as the meta description.
date: 2026-10-01
tags: [Python, CI]
---
```

A project with no folder (or an empty one) simply shows no write-ups. Element
styles for MDX live in [`app/mdx-components.tsx`](app/mdx-components.tsx). The
MedianCMS log entries are `workPosts` in `content.ts`, served at
`/work/median-cms/<slug>`.

Ground rule for this file: nothing goes in that isn't verifiable or true.
No invented metrics, no rounded-up scope, no implementation details of
production work that haven't been cleared for publication.

## Structure

```
app/
├── content.ts            # all site copy, the content model and the publication gate
├── layout.tsx            # fonts, metadata, header, footer
├── page.tsx              # homepage
├── section.tsx           # layout primitives and the "who built what" bar
├── components/           # specimens (screenshots, demos, diagrams), archive filter, copy button,
│                         # motion (scroll reveals, header section label), cursor preview, stack map
├── meta.ts               # per-route metadata (canonical, Open Graph)
├── writeups.ts           # loads write-ups and builds the notes list
├── mdx-components.tsx    # how write-up MDX maps onto the site's styles
├── work/                 # /work register
│   └── [slug]/           # a project page
│       └── [note]/       # a project's write-ups and log entries
├── research/             # the IEEE Access publication
├── notes/                # every write-up, grouped by project
├── icon.svg              # favicon
├── opengraph-image.tsx   # social card
├── sitemap.ts
└── robots.ts
content/
└── projects/<slug>/*.mdx # write-ups, one folder per project
public/work/              # real screenshots and the PyxTrace demo recording
next.config.ts            # permanent redirects from the retired /projects and /work/profound URLs
```

Design tokens live at the top of [`app/globals.css`](app/globals.css): seven
color tokens (`paper`, `surface`, `ink`, `muted`, `rule`, `accent`, `pass`),
each with a light and a dark value; the type scale (`--step--1` to `--step-4`);
and one easing curve (`--ease`). Dark mode follows the system setting. Corners
are square everywhere, so there is no radius token. The only motion that runs
without a click is the hero's check run on first load, and it is skipped when
the visitor prefers reduced motion.
