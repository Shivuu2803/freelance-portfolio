// /llms.txt — a plain-markdown summary of the site for AI assistants and answer engines (llmstxt.org).
// Generated from the same data as the pages, so it never drifts from what visitors see.
import { faqs, services, site, stack, trackRecord } from "@/lib/site";
import { work } from "@/lib/work";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name} — Freelance Web Developer & Software Engineer`,
    "",
    `> ${site.name} is a software engineer in fintech, based in India, who freelances for startups and small businesses in India, the US and worldwide. He builds business websites, booking systems, web apps and MVPs, and integrations with Razorpay, Stripe, WhatsApp, Google Sheets and CRMs. Fixed prices agreed upfront; clients own all the code.`,
    "",
    "## Contact",
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- WhatsApp: +${site.whatsapp}`,
    `- Enquiry form: ${site.url}/#contact`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- GitHub: ${site.links.github}`,
    "",
    "## Services",
    ...services.map((s) => `- **${s.title}**: ${s.pitch} (${s.examples.join(", ")})`),
    "",
    "## Track record (production, full-time role)",
    ...trackRecord.map((t) => `- ${t.value} ${t.label}: ${t.detail}`),
    "",
    "## Work",
    ...work.map(
      (w) =>
        `- [${w.title}](${site.url}/work/${w.slug}) (${w.kind}): ${w.tagline}` +
        (w.demo ? ` Live demo: ${site.url}${w.demo}` : ""),
    ),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`- **${f.q}** ${f.a}`]),
    "",
    "## Tech stack",
    stack.join(", "),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
