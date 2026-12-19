import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { Icon } from "@/components/Icon";
import { DrawLine, Reveal, Spotlight, TiltCard, WordReveal } from "@/components/motion";
import { Nav } from "@/components/Nav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkThumb } from "@/components/WorkThumb";
import { faqs, processSteps, services, site, stack, trackRecord, whatsappLink } from "@/lib/site";
import { homeJsonLd, JsonLd } from "@/lib/seo";
import { work } from "@/lib/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <JsonLd data={homeJsonLd()} />
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  body,
  center = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-lg text-muted text-pretty">{body}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="bg-glow absolute -left-40 top-20 size-[520px] rounded-full blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 size-[420px] rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/5"
      />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal y={12}>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </p>
          </Reveal>

          <h1 className="mt-7 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <WordReveal text="Software for your business," />{" "}
            <WordReveal text="built to stay up." className="text-gradient" delay={0.25} />
          </h1>

          <Reveal delay={0.5}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              I'm Shivansh — a software engineer who builds production fintech systems by day. I help startups and
              small businesses, in India and abroad, launch websites, build their first product, and connect the
              tools they already use.
            </p>
          </Reveal>

          <Reveal delay={0.65}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.bookingUrl}
                className="btn group bg-accent text-on-accent shadow-[0_0_40px_-10px_var(--accent)] hover:brightness-110"
              >
                Book a free 20-min call
                <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
              </a>
              <Link href="/#work" className="btn-ghost">
                See my work
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.8}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["Fixed prices", "Progress you can see", "You own all the code"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.95}>
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Integrates with</p>
              <ul className="flex flex-wrap gap-2 text-xs">
                {["Stripe", "Razorpay", "WhatsApp", "Shopify", "Google Sheets", "AWS"].map((t) => (
                  <li key={t} className="rounded-full border border-line bg-card/70 px-2.5 py-1 text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHead
        eyebrow="Services"
        title="How I can help"
        body="Not sure which one you need? Just tell me the problem — I'll suggest the simplest thing that solves it."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.1} className="h-full">
            <Spotlight className="card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent transition duration-300 group-hover:bg-accent group-hover:text-on-accent">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.pitch}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6 text-xs">
                {s.examples.map((e) => (
                  <li key={e} className="rounded-full border border-line px-2.5 py-1 text-muted">
                    {e}
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-line p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">Small jobs welcome too</p>
            <p className="mt-1 text-sm text-muted">A bug fix, one new feature or a second opinion on your code — just ask.</p>
          </div>
          <Link href="/#contact" className="btn-ghost group shrink-0">
            Tell me about it <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="relative scroll-mt-20 overflow-hidden bg-card py-20 sm:py-28">
      <div aria-hidden="true" className="bg-glow absolute right-0 top-0 size-[500px] rounded-full opacity-50 blur-[100px]" />
      <div className="container-x relative">
        <SectionHead
          eyebrow="Selected work"
          title="Real results, plus demos you can try"
          body="One system from my full-time work, and three working demos built like real client projects — click through them right now."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {work.map((w, i) => {
            // Real work gets a full-width card above the demos.
            const featured = w.kind !== "Concept build";
            return (
              <Reveal
                key={w.slug}
                delay={featured ? 0 : (i % 2) * 0.12}
                className={`h-full ${featured ? "md:col-span-2 lg:col-span-3" : ""}`}
              >
                <div className="group relative h-full rounded-3xl">
                  <TiltCard
                    className={`h-full rounded-3xl border border-line bg-paper p-4 transition duration-300 group-hover:border-accent/40 group-hover:shadow-[0_40px_80px_-40px_rgba(22,24,29,0.5)] ${
                      featured ? "flex flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-6" : "flex flex-col"
                    }`}
                  >
                    {/* The whole card opens the case study; content above it ignores clicks except the demo button. */}
                    <Link
                      href={`/work/${w.slug}`}
                      aria-label={`Read case study: ${w.title}`}
                      className="absolute inset-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    />
                    <div className="pointer-events-none [transform:translateZ(40px)]">
                      <div className="overflow-hidden rounded-2xl">
                        <div className="transition duration-500 group-hover:scale-[1.04]">
                          <WorkThumb slug={w.slug} accent={w.accent} />
                        </div>
                      </div>
                    </div>
                    <div className="pointer-events-none flex flex-1 flex-col px-2 pb-2 pt-5 [transform:translateZ(25px)]">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`rounded-full px-2.5 py-1 font-medium ${
                            w.kind === "Concept build" ? "bg-warm-soft text-amber-800 dark:text-amber-300" : "bg-accent text-on-accent"
                          }`}
                        >
                          {w.kind}
                        </span>
                        <span className="text-muted">{w.service}</span>
                      </div>
                      <h3
                        className={`mt-3 font-display font-semibold leading-snug tracking-tight ${
                          featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                        }`}
                      >
                        {w.title}
                      </h3>
                      <p className={`mt-2 text-sm text-muted ${featured ? "sm:text-base" : ""}`}>{w.tagline}</p>
                      <div className="mt-auto flex flex-wrap gap-2 pt-6">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition group-hover:bg-accent group-hover:text-on-accent">
                          Read case study
                          <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                        </span>
                        {w.demo && (
                          <Link
                            href={w.demo}
                            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <span className="relative flex size-2">
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                            </span>
                            Try live demo
                          </Link>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHead eyebrow="How it works" title="Three simple steps" />
      <div className="relative mt-16">
        <DrawLine className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-accent via-accent/50 to-transparent sm:block" />
        <ol className="grid gap-8 sm:grid-cols-3">
          {processSteps.map((p, i) => (
            <li key={p.step} className="relative">
              <Reveal delay={i * 0.12}>
                <span className="relative z-10 grid size-12 place-items-center rounded-full border border-accent/30 bg-paper font-mono text-sm font-semibold text-accent shadow-[0_0_0_6px_var(--color-paper)]">
                  {p.step}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden border-y border-line bg-card py-20 sm:py-28">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="bg-glow absolute -right-32 top-10 size-[460px] rounded-full blur-[120px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">About me</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              Production experience, <span className="text-gradient">freelance flexibility.</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                I'm a software engineer in fintech. Day to day I build a multi-lender digital lending platform: backend
                services, RBI compliance workflows and the third-party integrations everything else depends on.
              </p>
              <p>
                Lending is where downtime costs real money, so I've learned to care about what keeps software running:
                retries, fallbacks, logging and cost. As a freelancer I bring that same standard to smaller teams — you
                work directly with me, from the first call to launch day.
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "GitHub", href: site.links.github },
                { label: "Writing on Medium", href: site.links.medium },
                { label: "LinkedIn", href: site.links.linkedin },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="btn-ghost py-2">
                    {l.label} <Icon name="external" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="relative mx-auto w-full max-w-[320px] lg:mr-0">
              <div className="relative aspect-[531/800] overflow-hidden rounded-3xl border border-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
                <Image
                  src="/shivansh.jpg"
                  alt="Shivansh Mishra"
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-20 text-white">
                  <p className="font-display text-lg font-semibold">{site.name}</p>
                  <p className="text-sm text-white/80">Software engineer · India</p>
                </figcaption>
              </div>
              <p className="glass absolute -left-3 top-6 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                Available for projects
              </p>
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-16 text-sm leading-relaxed text-muted/80">
            <span className="font-medium text-ink">Works with:</span> {stack.join(" · ")}
          </p>
        </Reveal>

        <Reveal>
          <p className="eyebrow mt-16">Track record · in production, with real money moving through it</p>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trackRecord.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-paper p-6">
                <p className="font-display text-4xl font-bold tracking-tight text-accent">{r.value}</p>
                <p className="mt-2 font-semibold leading-snug">{r.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.detail}</p>
                {r.writeup && (
                  <a
                    href={r.writeup.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold hover:text-accent"
                  >
                    Read how <Icon name="external" className="size-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="container-x scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead eyebrow="FAQ" title="Common questions" />
        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-on-accent">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line bg-card py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHead
            eyebrow="Start a project"
            title="Tell me what you're building."
            body="Share a few details and I'll come back within one working day with questions, a rough timeline and next steps."
          />
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="btn bg-[#25d366] text-[#0b3d20] hover:brightness-105"
              >
                <Icon name="chat" className="size-4" /> Chat on WhatsApp
              </a>
              {/* Only once a real booking link is set; the fallback would just point back to this section. */}
              {site.bookingUrl !== "/#contact" && (
                <a href={site.bookingUrl} className="btn-primary group">
                  Book a free call <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </a>
              )}
            </div>
            <p className="mt-3 text-sm text-muted">Prefer messaging? WhatsApp is usually the fastest way to reach me.</p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
