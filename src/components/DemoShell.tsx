import Link from "next/link";
import { site } from "@/lib/site";

export function DemoShell({
  caseStudy,
  title,
  children,
}: {
  caseStudy: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div data-theme="light" className="min-h-dvh bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-[#16181d] text-[#faf8f4]">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 text-sm">
          <Link
            href={`/work/${caseStudy}`}
            className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs font-medium transition hover:bg-white/10"
          >
            ← Case study
          </Link>
          <p className="truncate text-center">
            <span className="font-semibold">{title}</span>
            <span className="hidden opacity-50 sm:inline"> · concept demo with sample data</span>
          </p>
          <a href={site.bookingUrl} className="shrink-0 font-semibold text-emerald-300 hover:text-emerald-200">
            Hire me →
          </a>
        </div>
      </header>
      {children}
    </div>
  );
}
