import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { work } from "@/lib/work";
import { Icon } from "./Icon";
import { Logo } from "./Nav";

const explore = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const demos = work.filter((w) => w.demo).map((w) => ({ label: w.short, href: w.demo! }));
  const connect = [
    { label: "WhatsApp", href: whatsappLink() },
    { label: "Email", href: `mailto:${site.email}` },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
    { label: "Medium", href: site.links.medium },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-card">
      <div aria-hidden="true" className="bg-glow absolute -bottom-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full opacity-60 blur-[120px]" />

      {/* Extra bottom padding on mobile so the floating WhatsApp button never covers footer content. */}
      <div className="container-x relative pb-28 pt-14 sm:pb-24 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">
          <div className="col-span-2 max-w-sm sm:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-4 leading-relaxed text-muted">
              Freelance software engineer helping startups and small businesses ship reliable products — websites,
              web apps and integrations.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </p>
          </div>

          <FooterColumn title="Explore">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Connect">
            {connect.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex items-center gap-1 transition hover:text-ink"
                >
                  {l.label}
                  {l.href.startsWith("http") && <Icon name="external" className="size-3.5" />}
                </a>
              </li>
            ))}
          </FooterColumn>

          {/* Full-width row on mobile: the demo names are long and wrap badly in a half-width column. */}
          <FooterColumn
            title="Live demos"
            note="Fictional clients, sample data."
            className="col-span-2 sm:col-span-1"
          >
            {demos.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-start gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-muted">
            © {new Date().getFullYear()} <span className="font-medium text-ink">{site.name}</span>
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            {site.location}
          </p>
          <a href="#" className="btn-ghost group py-2 text-xs">
            Back to top
            <Icon name="arrow" className="size-3.5 -rotate-90 transition group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  note,
  className = "",
  children,
}: {
  title: string;
  note?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink">{title}</p>
      <ul className="mt-4 space-y-3 text-sm text-muted">{children}</ul>
      {note && <p className="mt-4 text-xs text-muted/80">{note}</p>}
    </div>
  );
}
