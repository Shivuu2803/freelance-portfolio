import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { work } from "@/lib/work";
import { Icon } from "./Icon";
import { Logo } from "./Nav";

// Mobile: tappable pills that wrap. sm+: plain text links in columns.
const linkCls =
  "inline-block transition hover:text-ink max-sm:rounded-full max-sm:border max-sm:border-line max-sm:bg-paper max-sm:px-3.5 max-sm:py-2 max-sm:text-[13px] max-sm:text-ink/85";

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
        <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">
          <div className="max-w-sm sm:col-span-3 lg:col-span-1">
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

          <FooterColumn title="Explore" className="max-sm:order-2">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Connect" className="max-sm:order-1">
            {connect.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`${linkCls.replace("inline-block", "inline-flex")} items-center gap-1`}
                >
                  {l.label}
                  {l.href.startsWith("http") && <Icon name="external" className="size-3.5" />}
                </a>
              </li>
            ))}
          </FooterColumn>

          {/* On mobile, links render as wrapping pills (see `linkCls`) and Connect comes first. */}
          <FooterColumn
            title="Live demos"
            note="Fictional clients, sample data."
            className="max-sm:order-3"
          >
            {demos.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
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
      <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted sm:mt-4 sm:block sm:space-y-3">{children}</ul>
      {note && <p className="mt-3 text-xs text-muted/80 sm:mt-4">{note}</p>}
    </div>
  );
}
