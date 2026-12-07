# Design direction (December 2026)

The brief: keep the live site's identity (warm paper and near-black ink, one rust
accent, Geist and Geist Mono, labels in the left margin, light/dark from the system),
and turn it into a portfolio where a visitor can *see* the engineering rather than
read a list of it. No Drawing Set metaphor, no exploded architecture, no 3D.

## Positioning

> I build the parts of software that have to be right, and the tools that prove they are.

Every featured item supports that line: tenant scoping and a route-rename engine
(Profound CMS), a security audit and a never-guess rules validator (Cardboard), a CI gate
that counts instead of timing (PyxTrace), hardware writes fenced so they can't brick
anything (UniRGB). The site's own voice follows from it: every claim has a source, and
what wasn't Abhineet's is said plainly.

## What the reference does well, and what was taken

rishivhavle.works was studied on 2026-12-05 and again on 2026-12-06.

| Its idea | Why it works | How it shows up here |
|---|---|---|
| Year-grouped project register ("62 projects · 4 years") | Volume reads as momentum in two seconds | `/work` groups by year with category filters. No volume framing: the long tail is honest about being small |
| One "best work" with a live product preview | The visitor knows where to look first | Four flagship projects, each with its own specimen (a demo, a recording or real screenshots) |
| "Measured, then fixed" band with struck-through *from* values | Concrete, checkable numbers | Only numbers with a source. PyxTrace's seven real runs drive an interactive chart. The CMS work has no *after* numbers, so none are shown |
| Open-source PR cards | Shows work in other people's code | Folded into Experience and the archive, because the public PR list is short |
| Personal "Good evening" block | Reads as a person | About + Now, written in Abhineet's own register |

Not taken: the dithered canvas header, sticker emoji, handwriting labels, the command
palette, the GitHub heatmap (Abhineet's graph is mostly private-repo activity and
would mislead).

## Ideas considered

Scored 1–5. Impact = visual impact, Value = professional value to the four visitor
types, Cost = implementation complexity (5 = most expensive), Fit = relevance to
this person.

| # | Idea | Impact | Value | Cost | Fit | Decision |
|---|---|---|---|---|---|---|
| 1 | Hero status board: four verified facts rendered as a passing check run, each linked to its proof | 4 | 5 | 1 | 5 | **Built.** The one orchestrated motion moment |
| 2 | Brand statement as the H1, role line beneath | 4 | 5 | 1 | 5 | **Built** |
| 3 | PyxTrace noise chart: the README's seven real runs, a threshold slider showing wall-clock false alarms vs. counts that never move | 5 | 5 | 2 | 5 | **Built** |
| 4 | CMS resolver playground: min() vs average, 90 threshold, example bindings | 5 | 5 | 2 | 5 | **Built**, labelled as an illustration with example data |
| 5 | "Who built what" ledger on every project (mine / shared / not mine) | 3 | 5 | 1 | 5 | **Built**, from existing attribution data |
| 6 | Real product screenshots in a quiet browser frame | 4 | 4 | 1 | 4 | Built, then held back: no screenshots ship until each product owner clears them |
| 7 | PyxTrace's real CLI recording as an accessible video | 4 | 4 | 1 | 5 | **Built** (mp4 with controls; no autoplay under reduced motion) |
| 8 | Year-grouped archive with category filters | 3 | 4 | 2 | 4 | **Built** (works without JavaScript) |
| 9 | UniRGB guard diagram: unprivileged app → allow-listed pipe → helper → fenced bus | 4 | 5 | 2 | 5 | **Built** in HTML/CSS |
| 10 | Consistent case-study frame answering the same ten questions | 2 | 5 | 2 | 5 | **Built** ("At a glance" on every project page) |
| 11 | Experience ledger with role type (contract, co-founder, author, lead) | 3 | 5 | 1 | 5 | **Built** |
| 12 | Principles, each linked to the work that proves it | 3 | 4 | 1 | 5 | **Built** |
| 13 | Research citation with one-click copy | 2 | 4 | 1 | 4 | **Built** |
| 14 | Copy-email button with confirmation | 2 | 4 | 1 | 4 | **Built** |
| 15 | Cardboard system map with the owner's parts and Abhineet's highlighted | 4 | 4 | 3 | 4 | **Built** as a two-lane ownership map in place of the screenshots |
| 16 | Sticky section index with scroll position | 2 | 2 | 2 | 3 | Rejected: the page is short enough, and the header nav covers it |
| 17 | Command palette | 2 | 1 | 3 | 2 | Rejected: recruiters don't use it; it's the reference's identity |
| 18 | GitHub contribution heatmap | 3 | 1 | 2 | 1 | Rejected: would misrepresent private-repo activity |
| 19 | Text scramble / typewriter hero | 3 | 1 | 1 | 1 | Rejected: delays the one thing a 30-second visitor needs |
| 20 | WebGL/3D hero | 4 | 1 | 5 | 1 | Rejected by the brief and by the performance budget |
| 21 | Light/dark toggle | 2 | 2 | 2 | 3 | Postponed: the system setting is followed, as on the live site |
| 22 | Printable one-page CV route | 2 | 3 | 3 | 3 | Postponed: the résumé PDF covers it |
| 23 | Hover image reveal in the archive | 3 | 1 | 2 | 2 | Rejected: most archive rows have no image, so it would be inconsistent |

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| paper | `#fbfaf7` | `#0e0e0d` | page |
| surface | `#f3f1ea` | `#171614` | specimens, code |
| ink | `#1a1917` | `#eceae5` | text |
| muted | `#6d6a63` | `#94908a` | secondary text |
| rule | `#e4e0d6` | `#272521` | hairlines |
| accent | `#9c4221` | `#d98b63` | links, focus, the one emphasis |
| pass | `#2f6b3f` | `#86b893` | verification marks only |

Type: Geist for everything a person reads, Geist Mono only for things a machine
printed (CLI output, routes, counts, dates). Sentence-case labels; no tracked
all-caps eyebrows.

Layout: a 76rem container. A 14rem left rail holds each section's label and, for
projects, the fact sheet (role, period, team, status, stack), so a recruiter can
read down the rail and an engineer can read across.

Motion: one load sequence (the status board). Everything else moves only in answer to
the visitor. `prefers-reduced-motion` turns all of it off.
