import { site } from "../content";
import { byline, card } from "../og";

export const dynamic = "force-static";
export { size, contentType } from "../og";
export const alt = `Notes — ${site.name}`;

export default function Image() {
  return card({
    eyebrow: "Notes",
    title: "Engineering notes from real work: tenancy, performance, migrations and tooling.",
    footer: byline,
  });
}
