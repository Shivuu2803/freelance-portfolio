import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkThumb } from "@/components/WorkThumb";
import { site } from "@/lib/site";
import { caseStudyJsonLd, JsonLd } from "@/lib/seo";
import { getCaseStudy, work } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  const path = `/work/${cs.slug}`;
  return {
    title: cs.title,
    description: cs.tagline,
    keywords: [cs.service, cs.short, ...cs.stack],
    alternates: { canonical: path },
    openGraph: { title: cs.title, description: cs.tagline, url: path, type: "article", siteName: site.name },
    twitter: { card: "summary_large_image", title: cs.title, description: cs.tagline },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  const index = work.findIndex((w) => w.slug === cs.slug);
  const next = work[(index + 1) % work.length];
  const isConcept = cs.kind === "Concept build";

  return (
    <>
      <Nav />
      <main className="pt-16">
        <article className="container-x py-14 sm:py-20">
          <Link href="/#work" className="btn-ghost group py-2">
            <Icon name="arrow" className="size-4 rotate-180 transition group-hover:-translate-x-1" />
            All work
          </Link>

          <header className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`rounded-full px-2.5 py-1 font-medium ${
                    isConcept ? "bg-warm-soft text-amber-800 dark:text-amber-300" : "bg-accent text-on-accent"
                  }`}
                >
                  {cs.kind}
                </span>
                <span className="text-muted">{cs.service}</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                {cs.title}
              </h1>
              <p className="mt-4 text-lg text-muted">{cs.tagline}</p>
              <p className="mt-2 text-sm text-muted">{cs.client}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {cs.demo && (
                  <Link href={cs.demo} className="btn-primary">
                    Open live demo <Icon name="arrow" className="size-4" />
                  </Link>
                )}
                {cs.external && (
                  <a href={cs.external.href} target="_blank" rel="noreferrer" className="btn-primary">
                    {cs.external.label} <Icon name="external" className="size-4" />
                  </a>
                )}
                <a href={site.bookingUrl} className="btn-ghost">
                  Need something like this?
                </a>
              </div>
            </div>
            <WorkThumb slug={cs.slug} accent={cs.accent} />
          </header>

          {isConcept && (
            <p className="mt-10 rounded-xl border border-dashed border-line bg-card p-4 text-sm text-muted">
              This is a concept build: the client is fictional and the demo runs on sample data, but the flow and
              engineering are exactly what I'd ship for a real project.
            </p>
          )}
          {cs.kind === "Production work" && (
            <p className="mt-10 rounded-xl border border-dashed border-line bg-card p-4 text-sm text-muted">
              This is from my full-time role. The company isn't named and the details are kept general for
              confidentiality, but the system is live in production and the numbers are real.
            </p>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-12">
              <section>
                <p className="eyebrow">The problem</p>
                <p className="mt-3 text-lg leading-relaxed">{cs.problem}</p>
              </section>
              <section>
                <p className="eyebrow">The approach</p>
                <ol className="mt-4 space-y-4">
                  {cs.approach.map((a, i) => (
                    <li key={a} className="flex gap-4">
                      <span className="font-mono text-sm text-accent">0{i + 1}</span>
                      <span className="leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <p className="eyebrow">What's inside</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {cs.features.map((f) => (
                    <li key={f} className="card flex items-center gap-3 p-4 text-sm">
                      <Icon name="check" className="size-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6">
              <div className="card p-6">
                <p className="eyebrow">{isConcept ? "In the demo" : "Results"}</p>
                <ul className="mt-4 space-y-4">
                  {cs.outcome.map((o) => (
                    <li key={o.label}>
                      <p className="font-display text-3xl font-bold" style={{ color: cs.accent }}>
                        {o.value}
                      </p>
                      <p className="text-sm text-muted">{o.label}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {cs.writeup && (
                <a
                  href={cs.writeup.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card group block p-6 transition hover:border-accent/40"
                >
                  <p className="eyebrow">{isConcept ? "Built for real" : "The full story"}</p>
                  <p className="mt-3 text-sm text-muted">
                    {isConcept ? "I've shipped this pattern in production. Read the write-up:" : "I wrote up how this works:"}
                  </p>
                  <p className="mt-2 font-semibold leading-snug group-hover:text-accent">
                    {cs.writeup.title} <Icon name="external" className="inline size-3.5" />
                  </p>
                </a>
              )}
              <div className="card p-6">
                <p className="eyebrow">Stack</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cs.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <Link
            href={`/work/${next.slug}`}
            className="group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line bg-card p-6 hover:border-ink"
          >
            <div>
              <p className="text-xs text-muted">Next project</p>
              <p className="mt-1 font-display text-lg font-semibold sm:text-xl">{next.title}</p>
            </div>
            <Icon name="arrow" className="size-5 shrink-0 transition group-hover:translate-x-1" />
          </Link>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
      <JsonLd data={caseStudyJsonLd(cs)} />
    </>
  );
}
