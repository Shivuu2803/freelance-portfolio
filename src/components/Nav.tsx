"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./theme";

const items = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-ink text-sm text-paper">SM</span>
      <span>
        Shivansh<span className="text-accent">.</span>
      </span>
    </Link>
  );
}

/** The home-page section currently in the middle of the screen, or null (e.g. while on the hero). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          setActive((prev) => (e.isIntersecting ? id : prev === id ? null : prev));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === "/";
  const section = useActiveSection(onHome);
  // Case studies and demos belong to "Work".
  const active = onHome ? section : pathname.startsWith("/work") || pathname.startsWith("/demos") ? "work" : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          solid
            ? "border-line/80 bg-paper/75 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-4 pl-4 pr-2">
          <Logo />

          <nav className="hidden items-center rounded-full border border-line/70 bg-card/60 p-1 text-sm md:flex" aria-label="Main">
            {items.map((i) => (
              <Link
                key={i.id}
                href={`/#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={`relative isolate rounded-full px-4 py-1.5 font-medium transition-colors ${
                  active === i.id ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {active === i.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-accent-soft"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {i.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={site.bookingUrl} className="btn-primary group hidden py-2.5 sm:inline-flex">
              Book a free call
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-line md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden md:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1 border-t border-line px-2 pb-3 pt-2">
                {items.map((i) => (
                  <Link
                    key={i.id}
                    href={`/#${i.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === i.id ? "true" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium ${
                      active === i.id ? "bg-accent-soft text-accent" : "hover:bg-card"
                    }`}
                  >
                    {i.label}
                    <Icon name="arrow" className="size-4 opacity-40" />
                  </Link>
                ))}
                <a href={site.bookingUrl} onClick={() => setOpen(false)} className="btn-primary mt-2">
                  Book a free call <Icon name="arrow" className="size-4" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
