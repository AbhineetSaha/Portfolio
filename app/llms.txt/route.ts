import { headline, links, publication, sheets, site } from "../content";
import { getNotes } from "../writeups";

// llms.txt (llmstxt.org): a plain-text map for AI assistants. Google ignores it; others may not.
export const dynamic = "force-static";

export async function GET() {
  const notes = await getNotes();
  const line = (title: string, path: string, about: string) => `- [${title}](${site.url}${path}): ${about}`;

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a ${site.role.toLowerCase()} based in ${site.location}. ${headline}`,
    "",
    "## Pages",
    line("Home", "", "Profile, experience, flagship projects and contact."),
    line("Work", "/work", "Every published project, with role, stack and status."),
    line("Research", publication.route, publication.title),
    line("Notes", "/notes", "Write-ups and work-log entries."),
    line("Resume (PDF)", "/Abhineet_Saha_s_Resume.pdf", "One-page resume."),
    "",
    "## Projects",
    ...sheets.map((p) => line(p.name, `/work/${p.slug}`, p.description ?? p.summary)),
    "",
    "## Notes",
    ...notes.map((n) => line(n.title, `/work/${n.project}/${n.slug}`, n.summary)),
    "",
    "## Elsewhere",
    `- GitHub: ${links.github}`,
    `- LinkedIn: ${links.linkedin}`,
    `- Email: ${links.email}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
