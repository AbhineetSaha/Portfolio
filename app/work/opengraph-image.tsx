import { site } from "../content";
import { byline, card } from "../og";

export const dynamic = "force-static";
export { size, contentType } from "../og";
export const alt = `Work — ${site.name}`;

export default function Image() {
  return card({
    eyebrow: "Work",
    title: "Every project, newest first: products, developer tools and research.",
    footer: byline,
  });
}
