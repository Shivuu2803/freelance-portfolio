"use client";

import { useEffect, useState } from "react";

type PlanId = "monthly" | "quarterly" | "half" | "yearly";
type Plan = { id: PlanId; name: string; months: number; price: number };
type Member = { id: number; name: string; phone: string; plan: PlanId; expires: Date; reminded?: boolean };
type CheckIn = { time: string; memberId: number; name: string };
type Filter = "due" | "expired" | "all";

const GYM = "Pulse Fitness";

const plans: Plan[] = [
  { id: "monthly", name: "Monthly", months: 1, price: 1500 },
  { id: "quarterly", name: "Quarterly", months: 3, price: 4000 },
  { id: "half", name: "Half-yearly", months: 6, price: 7000 },
  { id: "yearly", name: "Yearly", months: 12, price: 12000 },
];

// Name, plan, and days until the plan ends (relative to today), so there are always renewals to chase.
const roster: [string, PlanId, number][] = [
  ["Priya Patel", "quarterly", 2],
  ["Rohit Verma", "monthly", -4],
  ["Sneha Iyer", "yearly", 140],
  ["Karan Mehta", "monthly", 0],
  ["Ananya Gupta", "half", 5],
  ["Vikram Singh", "monthly", 12],
  ["Neha Kapoor", "quarterly", -11],
  ["Arjun Nair", "yearly", 210],
  ["Pooja Joshi", "monthly", 6],
  ["Rahul Yadav", "half", 48],
  ["Divya Menon", "monthly", 1],
  ["Siddharth Rao", "quarterly", 33],
  ["Isha Malhotra", "monthly", -2],
  ["Aditya Kulkarni", "half", 95],
  ["Kavya Shetty", "monthly", 19],
  ["Manish Tiwari", "quarterly", 3],
  ["Ritika Bansal", "yearly", 300],
  ["Harsh Agarwal", "monthly", -26],
  ["Meera Pillai", "quarterly", 61],
  ["Nikhil Jain", "monthly", 25],
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const planById = (id: PlanId) => plans.find((p) => p.id === id)!;
const firstName = (name: string) => name.split(" ")[0];
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");
const fmtDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function addMonths(d: Date, n: number) {
  const x = new Date(d);
  x.setMonth(x.getMonth() + n);
  return x;
}
const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 86400000);

function phoneFor(i: number) {
  const digits = `9${812345670 + i * 7919}`;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

const seedCheckIns: CheckIn[] = [
  { time: "7:10 am", memberId: 10, name: "Rahul Yadav" },
  { time: "6:20 am", memberId: 6, name: "Vikram Singh" },
  { time: "6:05 am", memberId: 3, name: "Sneha Iyer" },
];

export function GymDemo() {
  const [today, setToday] = useState<Date | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [collected, setCollected] = useState(186500);
  const [checkIns, setCheckIns] = useState<CheckIn[]>(seedCheckIns);
  const [filter, setFilter] = useState<Filter>("due");
  const [query, setQuery] = useState("");
  const [reminding, setReminding] = useState<Member | null>(null);
  const [renewing, setRenewing] = useState<Member | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    setToday(t);
    setMembers(roster.map(([name, plan, days], i) => ({ id: i + 1, name, plan, phone: phoneFor(i), expires: addDays(t, days) })));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  if (!today) return <div className="h-[700px]" />;

  const daysLeft = (m: Member) => daysBetween(today, m.expires);
  const due = members.filter((m) => daysLeft(m) >= 0 && daysLeft(m) <= 7);
  const expired = members.filter((m) => daysLeft(m) < 0);
  const unreminded = due.filter((m) => !m.reminded);

  const rows = members
    .filter((m) => (filter === "due" ? due.includes(m) : filter === "expired" ? expired.includes(m) : true))
    .filter((m) => `${m.name} ${m.phone}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.expires.getTime() - b.expires.getTime());

  function markReminded(ids: number[]) {
    setMembers((ms) => ms.map((m) => (ids.includes(m.id) ? { ...m, reminded: true } : m)));
  }

  function renew(member: Member, planId: PlanId, mode: "UPI" | "Cash") {
    const plan = planById(planId);
    const expires = addMonths(member.expires < today! ? today! : member.expires, plan.months);
    setMembers((ms) => ms.map((m) => (m.id === member.id ? { ...m, plan: planId, expires, reminded: false } : m)));
    setCollected((c) => c + plan.price);
    setRenewing(null);
    setToast(`${firstName(member.name)} renewed till ${fmtDate(expires)} · ${inr(plan.price)} by ${mode}`);
  }

  function checkIn(member: Member) {
    const time = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    setCheckIns((c) => [{ time, memberId: member.id, name: member.name }, ...c]);
    setToast(`${firstName(member.name)} checked in`);
  }

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "due", label: "Due this week", count: due.length },
    { id: "expired", label: "Expired", count: expired.length },
    { id: "all", label: "All members", count: members.length },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-600">{GYM} · membership manager</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">Every member and every renewal, on one screen.</h1>
        <p className="mt-2 text-muted">
          Remind members on WhatsApp, renew their plan by UPI or cash, and check them in at the front desk. Go ahead and
          click around — it's all sample data.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kpi label="Active members" value={String(members.length - expired.length)} />
        <Kpi label="Renewals due this week" value={String(due.length)} tone="text-amber-700" />
        <Kpi label="Expired" value={String(expired.length)} tone="text-red-600" />
        <Kpi label="Collected this month" value={inr(collected)} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        <section className="card overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-line p-1 text-sm" role="tablist">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={filter === t.id}
                    onClick={() => setFilter(t.id)}
                    className={`rounded-full px-3 py-1.5 font-medium transition ${filter === t.id ? "bg-ink text-paper" : "text-muted"}`}
                  >
                    {t.label} <span className="opacity-60">{t.count}</span>
                  </button>
                ))}
              </div>
              {filter === "due" && unreminded.length > 0 && (
                <button
                  onClick={() => {
                    markReminded(unreminded.map((m) => m.id));
                    setToast(`Sent ${plural(unreminded.length, "WhatsApp reminder")}`);
                  }}
                  className="rounded-full bg-[#25d366] px-4 py-2 text-sm font-semibold text-white hover:brightness-95"
                >
                  Remind all {unreminded.length} on WhatsApp
                </button>
              )}
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or phone"
              className="input py-2"
              aria-label="Search members"
            />
          </div>

          <ul className="divide-y divide-line">
            {rows.map((m) => {
              const d = daysLeft(m);
              return (
                <li key={m.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                    {initials(m.name)}
                  </span>
                  <div className="min-w-40 flex-1">
                    <p className="font-medium">{m.name}</p>
                    <p className="text-xs text-muted">
                      {planById(m.plan).name} · {m.phone}
                    </p>
                  </div>
                  <Expiry days={d} date={m.expires} />
                  <div className="flex gap-2">
                    {d <= 7 &&
                      (m.reminded ? (
                        <span className="self-center text-xs font-medium text-emerald-700">Reminded ✓</span>
                      ) : (
                        <button
                          onClick={() => setReminding(m)}
                          className="rounded-full bg-[#25d366] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-95"
                        >
                          Remind
                        </button>
                      ))}
                    <button
                      onClick={() => setRenewing(m)}
                      className="rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold hover:border-ink"
                    >
                      Renew
                    </button>
                  </div>
                </li>
              );
            })}
            {rows.length === 0 && <li className="px-5 py-10 text-center text-sm text-muted">No members here.</li>}
          </ul>
        </section>

        <FrontDesk members={members} today={today} checkIns={checkIns} onCheckIn={checkIn} />
      </div>

      {reminding && (
        <ReminderModal
          member={reminding}
          days={daysLeft(reminding)}
          onClose={() => setReminding(null)}
          onSend={() => {
            markReminded([reminding.id]);
            setToast(`Reminder sent to ${firstName(reminding.name)} on WhatsApp`);
            setReminding(null);
          }}
        />
      )}
      {renewing && <RenewModal member={renewing} today={today} onClose={() => setRenewing(null)} onRenew={renew} />}

      {toast && (
        <p
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2.5 text-sm text-paper shadow-lg"
        >
          {toast}
        </p>
      )}
    </div>
  );
}

function Kpi({ label, value, tone = "" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="card p-4 sm:p-5">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 font-display text-2xl font-bold tabular-nums ${tone}`}>{value}</p>
    </div>
  );
}

function Expiry({ days, date }: { days: number; date: Date }) {
  if (days < 0) {
    return <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">Expired {plural(-days, "day")} ago</span>;
  }
  if (days <= 7) {
    return (
      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
        {days === 0 ? "Expires today" : `Expires in ${plural(days, "day")}`}
      </span>
    );
  }
  return <span className="px-2.5 py-1 text-xs text-muted">Active till {fmtDate(date)}</span>;
}

function FrontDesk({
  members,
  today,
  checkIns,
  onCheckIn,
}: {
  members: Member[];
  today: Date;
  checkIns: CheckIn[];
  onCheckIn: (m: Member) => void;
}) {
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const matches = q
    ? members.filter((m) => m.name.toLowerCase().includes(q) || m.phone.replace(/\D/g, "").endsWith(q.replace(/\D/g, "") || "_")).slice(0, 4)
    : [];
  const inToday = new Set(checkIns.map((c) => c.memberId));

  return (
    <aside className="space-y-6">
      <section className="card p-5">
        <p className="font-semibold">Front desk check-in</p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Name or last 4 digits of phone"
          className="input mt-3 py-2"
          aria-label="Find a member to check in"
        />
        {q && (
          <ul className="mt-3 space-y-2">
            {matches.map((m) => {
              const lapsed = daysBetween(today, m.expires) < 0;
              return (
                <li key={m.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">{m.name}</span>
                  {inToday.has(m.id) ? (
                    <span className="text-xs font-medium text-emerald-700">In ✓</span>
                  ) : lapsed ? (
                    <span className="text-xs font-medium text-red-600">Expired — renew first</span>
                  ) : (
                    <button
                      onClick={() => {
                        onCheckIn(m);
                        setSearch("");
                      }}
                      className="rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white hover:bg-violet-700"
                    >
                      Check in
                    </button>
                  )}
                </li>
              );
            })}
            {matches.length === 0 && <li className="text-xs text-muted">No member found.</li>}
          </ul>
        )}
      </section>

      <section className="card p-5">
        <p className="flex items-center justify-between font-semibold">
          Today's check-ins <span className="text-sm font-normal text-muted">{checkIns.length}</span>
        </p>
        <ul className="mt-3 space-y-2.5 text-sm">
          {checkIns.slice(0, 8).map((c, i) => (
            <li key={`${c.memberId}-${i}`} className="flex gap-3">
              <span className="w-16 shrink-0 font-mono text-xs text-muted">{c.time}</span>
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="font-semibold">{title}</p>
          <button onClick={onClose} className="text-sm text-muted hover:text-ink" aria-label="Close">
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ReminderModal({ member, days, onClose, onSend }: { member: Member; days: number; onClose: () => void; onSend: () => void }) {
  const plan = planById(member.plan);
  const when =
    days < 0
      ? `ended on ${fmtDate(member.expires)}`
      : days === 0
        ? "ends today"
        : `ends in ${plural(days, "day")} (${fmtDate(member.expires)})`;
  const message = `Hi ${firstName(member.name)} 👋\n\nYour ${plan.name.toLowerCase()} membership at ${GYM} ${when}.\n\nRenew for ${inr(plan.price)} by UPI or at the front desk to keep training without a break 💪\n\nReply 1 and we'll send you a UPI payment link.`;

  return (
    <Modal title={`WhatsApp reminder to ${member.name}`} onClose={onClose}>
      <div className="rounded-xl bg-[#e5ddd5] p-4">
        <p className="max-w-[90%] whitespace-pre-line rounded-xl rounded-tl-none bg-white p-3 text-sm text-[#111b21] shadow-sm">{message}</p>
      </div>
      <p className="mt-3 text-xs text-muted">Sent automatically from the gym's WhatsApp Business number.</p>
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={onClose} className="btn-ghost py-2">
          Cancel
        </button>
        <button onClick={onSend} className="btn bg-[#25d366] py-2 text-white hover:brightness-95">
          Send on WhatsApp
        </button>
      </div>
    </Modal>
  );
}

function RenewModal({
  member,
  today,
  onClose,
  onRenew,
}: {
  member: Member;
  today: Date;
  onClose: () => void;
  onRenew: (m: Member, plan: PlanId, mode: "UPI" | "Cash") => void;
}) {
  const [planId, setPlanId] = useState<PlanId>(member.plan);
  const [mode, setMode] = useState<"UPI" | "Cash">("UPI");
  const plan = planById(planId);
  const newExpiry = addMonths(member.expires < today ? today : member.expires, plan.months);

  return (
    <Modal title={`Renew ${member.name}`} onClose={onClose}>
      <div className="space-y-2">
        {plans.map((p) => (
          <label
            key={p.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${
              planId === p.id ? "border-violet-600 bg-violet-50" : "border-line"
            }`}
          >
            <input type="radio" name="plan" checked={planId === p.id} onChange={() => setPlanId(p.id)} className="accent-violet-600" />
            <span className="flex-1 font-medium">{p.name}</span>
            <span className="text-muted">{inr(p.price)}</span>
          </label>
        ))}
      </div>
      <div className="mt-4 inline-flex rounded-full border border-line p-1 text-sm">
        {(["UPI", "Cash"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-1.5 font-medium ${mode === m ? "bg-ink text-paper" : "text-muted"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        New expiry: <span className="font-semibold text-ink">{fmtDate(newExpiry)}</span>
      </p>
      <button onClick={() => onRenew(member, planId, mode)} className="btn mt-5 w-full bg-violet-600 text-white hover:bg-violet-700">
        Collect {inr(plan.price)} & renew
      </button>
    </Modal>
  );
}
