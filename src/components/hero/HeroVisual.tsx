"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { type Market, useMarket } from "@/lib/market";

/** Hero showcase: layered previews of the kind of software I build, drifting with the pointer at different depths. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const market = useMarket();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 60, damping: 18 });
  const y = useSpring(py, { stiffness: 60, damping: 18 });

  return (
    <div
      aria-hidden="true"
      className="relative h-[540px] w-full max-w-140 justify-self-center sm:h-[500px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <div aria-hidden="true" className="bg-glow absolute inset-[10%] rounded-full blur-3xl" />

      <Layer x={x} y={y} depth={14} delay={0.2} float={0} className="right-0 top-0 w-[80%]">
        <DashboardCard market={market} />
      </Layer>
      <Layer x={x} y={y} depth={26} delay={0.4} float={1.2} className="left-0 top-[33%] w-[62%] sm:top-[40%] sm:w-[60%]">
        <AutomationCard market={market} />
      </Layer>
      <Layer x={x} y={y} depth={40} delay={0.6} float={2.4} className="bottom-0 right-[4%] w-[40%] min-w-40">
        <BookingCard market={market} />
      </Layer>
      <Layer x={x} y={y} depth={52} delay={0.9} float={0.6} className="bottom-[3%] left-[3%] w-[46%] min-w-44">
        <PaymentToast market={market} />
      </Layer>
    </div>
  );
}

function Layer({
  x,
  y,
  depth,
  delay,
  float,
  className,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  delay: number;
  float: number;
  className: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);

  return (
    <motion.div className={`absolute ${className}`} style={reduce ? undefined : { x: tx, y: ty }}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, delay: float, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`border border-line bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ${className}`}>{children}</div>
  );
}

const ok = "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
const warn = "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";

function DashboardCard({ market }: { market: Market }) {
  return (
    <Frame className="relative rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-bold">Overview</p>
        <span className="rounded-full bg-paper px-2 py-0.5 font-mono text-[10px] text-muted">This month</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Revenue", market.revenue, "+9.5%"],
          ["Orders", "1,284", "+12%"],
          ["Uptime", "99.98%", "last 30 days"],
        ].map(([l, v, d]) => (
          <div key={l} className="rounded-lg bg-paper p-2">
            <p className="text-[9px] text-muted">{l}</p>
            <p className="font-display text-sm font-bold tabular-nums">{v}</p>
            <p className="text-[9px] text-emerald-600 dark:text-emerald-400">{d}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 80" className="mt-3 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 70 L30 64 L60 66 L90 54 L120 56 L150 44 L180 40 L210 30 L240 26 L270 14 L300 8 V80 H0 Z" fill="url(#hero-area)" />
        <path
          d="M0 70 L30 64 L60 66 L90 54 L120 56 L150 44 L180 40 L210 30 L240 26 L270 14 L300 8"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Frame>
  );
}

function AutomationCard({ market }: { market: Market }) {
  const steps: [string, "ok" | "fallback"][] = [
    ["Order received", "ok"],
    [`Payment verified · ${market.gateway}`, "ok"],
    ["WhatsApp failed → SMS sent", "fallback"],
    ["Logged to sheet", "ok"],
  ];
  return (
    <Frame className="relative rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold">Order #1042</p>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${ok}`}>delivered</span>
      </div>
      <ul className="mt-3 space-y-2">
        {steps.map(([label, state]) => (
          <li key={state + label} className="flex items-center gap-2 text-[11px]">
            <span className={`grid size-4 shrink-0 place-items-center rounded-full text-[9px] ${state === "ok" ? ok : warn}`}>
              {state === "ok" ? "✓" : "↻"}
            </span>
            <span className={state === "fallback" ? "text-amber-700 dark:text-amber-300" : "text-muted"}>{label}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function BookingCard({ market }: { market: Market }) {
  return (
    <Frame className="relative rounded-[1.6rem] p-3.5">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
      <p className="text-[11px] font-semibold">Brightsmile Dental</p>
      <p className="text-[9px] text-muted">Teeth whitening · Tomorrow</p>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {["9:30 AM", "10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "4:00 PM"].map((t, i) => (
          <span
            key={t}
            className={`rounded-md border py-1 text-center text-[9px] ${
              i === 4
                ? "border-accent bg-accent text-on-accent"
                : i === 1
                  ? "border-transparent text-muted/50 line-through"
                  : "border-line"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-3 block rounded-full bg-accent py-1.5 text-center text-[10px] font-semibold text-on-accent">
        Pay {market.deposit} deposit
      </span>
    </Frame>
  );
}

function PaymentToast({ market }: { market: Market }) {
  return (
    <Frame className="flex items-center gap-2.5 rounded-xl p-2.5">
      <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs ${ok}`}>✓</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold">Payment received</p>
        <p className="truncate text-[10px] text-muted">
          {market.deposit} via {market.payVia} · confirmation sent
        </p>
      </div>
    </Frame>
  );
}
