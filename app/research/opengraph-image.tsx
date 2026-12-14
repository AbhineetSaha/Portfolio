import { publication, site } from "../content";
import { byline, card } from "../og";

export const dynamic = "force-static";
export { size, contentType } from "../og";
export const alt = `${publication.title} — ${site.name}`;

export default function Image() {
  return card({
    eyebrow: `Research · ${publication.venue} (${publication.year})`,
    title: publication.title,
    footer: byline,
  });
}
