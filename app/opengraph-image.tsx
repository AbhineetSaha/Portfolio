import { headline, site } from "./content";
import { card } from "./og";

// Required by output: "export"; this route is prerendered at build time.
export const dynamic = "force-static";
export { size, contentType } from "./og";
export const alt = `${site.name}, ${site.role}: ${headline}`;

export default function OpengraphImage() {
  return card({
    eyebrow: `${site.name}, software engineer`,
    title: headline,
    footer: "Profound CMS · Cardboard.Trading · PyxTrace · UniRGB · IEEE Access",
  });
}
