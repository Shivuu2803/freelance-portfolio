"use client";

import { useEffect, useMemo, useState } from "react";

type Treatment = { id: string; name: string; mins: number; price: number; deposit: number };
type Booking = {
  id: string;
  treatment: string;
  date: string; // YYYY-MM-DD
  time: string;
  name: string;
  phone: string;
  deposit: number;
  sample?: boolean;
};

const treatments: Treatment[] = [
  { id: "consult", name: "Consultation", mins: 20, price: 500, deposit: 200 },
  { id: "clean", name: "Cleaning & polish", mins: 45, price: 1200, deposit: 300 },
  { id: "white", name: "Teeth whitening", mins: 60, price: 4500, deposit: 1000 },
  { id: "rct", name: "Root canal assessment", mins: 30, price: 800, deposit: 300 },
];

const times = ["10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
const STORAGE_KEY = "brightsmile-bookings";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Parse YYYY-MM-DD as a local date (new Date("YYYY-MM-DD") is UTC and can shift the day).
const fromIso = (s: string) => new Date(`${s}T00:00:00`);

// Deterministic "already booked" slots so the calendar looks like a real, busy clinic.
function isTaken(date: string, time: string) {
  let h = 0;
  for (const c of date + time) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 3 === 0;
}

function loadBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveBookings(b: Booking[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(b));
  } catch {
    // Storage can be unavailable (private mode); the demo still works in memory.
  }
}

export function ClinicDemo() {
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<"patient" | "desk">("patient");
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setToday(new Date());
    setBookings(loadBookings());
  }, []);

  function addBooking(b: Booking) {
    const next = [...bookings, b];
    setBookings(next);
    saveBookings(next);
  }

  function resetBookings() {
    setBookings([]);
    saveBookings([]);
  }

  if (!today) return <div className="h-[600px]" />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600">Brightsmile Dental</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">Book your visit online</h1>
        </div>
        <div className="inline-flex rounded-full border border-line bg-card p-1 text-sm" role="tablist">
          {(["patient", "desk"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-2 font-medium transition ${view === v ? "bg-ink text-paper" : "text-muted"}`}
            >
              {v === "patient" ? "Patient view" : "Front desk view"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {view === "patient" ? (
          <PatientFlow today={today} bookings={bookings} onBooked={addBooking} onViewDesk={() => setView("desk")} />
        ) : (
          <FrontDesk today={today} bookings={bookings} onReset={resetBookings} />
        )}
      </div>
    </div>
  );
}

function PatientFlow({
  today,
  bookings,
  onBooked,
  onViewDesk,
}: {
  today: Date;
  bookings: Booking[];
  onBooked: (b: Booking) => void;
  onViewDesk: () => void;
}) {
  const [step, setStep] = useState(1);
  const [treatment, setTreatment] = useState<Treatment | null>(null);
  // Default to the first open day (the clinic is closed on Sundays).
  const [date, setDate] = useState(() => {
    const d = new Date(today);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return iso(d);
  });
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [paying, setPaying] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today);
        d.setDate(d.getDate() + i);
        return d;
      }),
    [today],
  );

  const taken = (t: string) =>
    isTaken(date, t) || bookings.some((b) => b.date === date && b.time === t);

  function restart() {
    setStep(1);
    setTreatment(null);
    setTime(null);
    setBooking(null);
  }

  const steps = ["Treatment", "Date & time", "Your details", "Deposit"];

  if (booking && treatment) {
    return <Confirmation booking={booking} treatment={treatment} onRestart={restart} onViewDesk={onViewDesk} />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="card p-5 sm:p-7">
        <ol className="flex gap-2 text-xs">
          {steps.map((s, i) => (
            <li key={s} className="flex-1">
              <div className={`h-1.5 rounded-full ${i + 1 <= step ? "bg-blue-600" : "bg-line"}`} />
              <p className={`mt-2 hidden sm:block ${i + 1 === step ? "font-semibold text-ink" : "text-muted"}`}>{s}</p>
            </li>
          ))}
        </ol>

        {step === 1 && (
          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold">What would you like to book?</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {treatments.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTreatment(t);
                    setStep(2);
                  }}
                  className={`rounded-xl border p-4 text-left transition hover:border-blue-600 ${
                    treatment?.id === t.id ? "border-blue-600 bg-blue-50" : "border-line"
                  }`}
                >
                  <p className="font-semibold">{t.name}</p>
                  <p className="mt-1 text-sm text-muted">
                    {t.mins} min · {inr(t.price)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold">Pick a date and time</h2>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {days.map((d) => {
                const value = iso(d);
                const closed = d.getDay() === 0;
                return (
                  <button
                    key={value}
                    disabled={closed}
                    onClick={() => {
                      setDate(value);
                      setTime(null);
                    }}
                    className={`min-w-16 rounded-xl border px-3 py-2.5 text-center text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      date === value ? "border-blue-600 bg-blue-600 text-white" : "border-line hover:border-blue-600"
                    }`}
                  >
                    <span className="block text-xs opacity-80">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                    <span className="block font-semibold">{d.getDate()}</span>
                  </button>
                );
              })}
            </div>
            {fromIso(date).getDay() === 0 ? (
              <p className="mt-4 text-sm text-muted">Closed on Sundays.</p>
            ) : (
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {times.map((t) => {
                  const busy = taken(t);
                  return (
                    <button
                      key={t}
                      disabled={busy}
                      onClick={() => setTime(t)}
                      className={`rounded-lg border py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:border-transparent disabled:bg-paper disabled:text-muted/50 disabled:line-through ${
                        time === t ? "border-blue-600 bg-blue-600 text-white" : "border-line hover:border-blue-600"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(1)} className="btn-ghost">Back</button>
              <button disabled={!time} onClick={() => setStep(3)} className="btn bg-blue-600 text-white disabled:opacity-40">
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setStep(4);
            }}
          >
            <h2 className="font-display text-xl font-semibold">Your details</h2>
            <label className="block space-y-1.5 text-sm font-medium">
              Full name
              <input required value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="Aarav Sharma" />
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              WhatsApp number
              <input
                required
                inputMode="numeric"
                pattern="[0-9]{10}"
                title="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="input"
                placeholder="98765 43210"
              />
            </label>
            <div className="flex justify-between pt-2">
              <button type="button" onClick={() => setStep(2)} className="btn-ghost">Back</button>
              <button type="submit" className="btn bg-blue-600 text-white">Continue</button>
            </div>
          </form>
        )}

        {step === 4 && treatment && (
          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold">Secure your slot</h2>
            <p className="mt-2 text-sm text-muted">
              A small deposit confirms your booking and is adjusted in your final bill.
            </p>
            <div className="mt-5 rounded-xl border border-line p-4 text-sm">
              <div className="flex justify-between"><span className="text-muted">Deposit now</span><span className="font-semibold">{inr(treatment.deposit)}</span></div>
              <div className="mt-2 flex justify-between"><span className="text-muted">Pay at clinic</span><span>{inr(treatment.price - treatment.deposit)}</span></div>
            </div>
            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(3)} className="btn-ghost">Back</button>
              <button onClick={() => setPaying(true)} className="btn bg-blue-600 text-white">
                Pay {inr(treatment.deposit)}
              </button>
            </div>
          </div>
        )}
      </div>

      <aside className="card h-fit p-5 text-sm">
        <p className="font-semibold">Your booking</p>
        <dl className="mt-4 space-y-3">
          <Row label="Treatment" value={treatment?.name} />
          <Row
            label="When"
            value={time ? `${fromIso(date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}, ${time}` : undefined}
          />
          <Row label="Patient" value={name || undefined} />
          <Row label="Total" value={treatment ? inr(treatment.price) : undefined} />
        </dl>
        <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
          📍 Brightsmile Dental, Civil Lines · Mon–Sat, 10:00–18:00
        </p>
      </aside>

      {paying && treatment && time && (
        <PaymentModal
          amount={treatment.deposit}
          onClose={() => setPaying(false)}
          onSuccess={() => {
            const b: Booking = {
              // Kept above the sample bookings' BS-2041+ range so list keys never collide.
              id: `BS-${Math.floor(3000 + Math.random() * 7000)}`,
              treatment: treatment.name,
              date,
              time,
              name,
              phone,
              deposit: treatment.deposit,
            };
            onBooked(b);
            setBooking(b);
            setPaying(false);
          }}
        />
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className={value ? "text-right font-medium" : "text-muted/60"}>{value ?? "—"}</dd>
    </div>
  );
}

function PaymentModal({ amount, onClose, onSuccess }: { amount: number; onClose: () => void; onSuccess: () => void }) {
  const [method, setMethod] = useState<"upi" | "card">("upi");
  const [state, setState] = useState<"idle" | "processing">("idle");

  function pay() {
    setState("processing");
    setTimeout(onSuccess, 1400);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label="Payment">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-card shadow-2xl">
        <div className="flex items-center justify-between bg-[#0c2451] px-5 py-4 text-white">
          <div>
            <p className="text-xs opacity-70">Brightsmile Dental</p>
            <p className="text-lg font-semibold">{inr(amount)}</p>
          </div>
          <button onClick={onClose} disabled={state === "processing"} className="text-sm opacity-70 hover:opacity-100" aria-label="Close payment">
            ✕
          </button>
        </div>
        <div className="space-y-3 p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Payment method · test mode</p>
          {(["upi", "card"] as const).map((m) => (
            <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${method === m ? "border-blue-600 bg-blue-50" : "border-line"}`}>
              <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} className="accent-blue-600" />
              {m === "upi" ? "UPI — GPay, PhonePe, Paytm" : "Debit / credit card"}
            </label>
          ))}
          <button onClick={pay} disabled={state === "processing"} className="btn mt-2 w-full bg-blue-600 text-white disabled:opacity-70">
            {state === "processing" ? "Processing payment…" : `Pay ${inr(amount)}`}
          </button>
          <p className="text-center text-[11px] text-muted">Simulated Razorpay checkout — no real money moves.</p>
        </div>
      </div>
    </div>
  );
}

function Confirmation({
  booking,
  treatment,
  onRestart,
  onViewDesk,
}: {
  booking: Booking;
  treatment: Treatment;
  onRestart: () => void;
  onViewDesk: () => void;
}) {
  const when = `${fromIso(booking.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} at ${booking.time}`;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card p-7">
        <div className="grid size-12 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
        <h2 className="mt-4 font-display text-2xl font-bold">You're booked, {booking.name.split(" ")[0]}!</h2>
        <p className="mt-2 text-muted">
          {treatment.name} on {when}. Booking ID <span className="font-mono text-ink">{booking.id}</span>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={onViewDesk} className="btn bg-blue-600 text-white">See it on the front desk</button>
          <button onClick={onRestart} className="btn-ghost">Book another</button>
        </div>
      </div>
      <div className="rounded-2xl bg-[#e5ddd5] p-5">
        <p className="text-center text-xs text-[#54656f]">WhatsApp · sent automatically</p>
        <div className="mt-4 max-w-[85%] rounded-xl rounded-tl-none bg-white p-3.5 text-sm shadow-sm">
          <p className="font-semibold">Brightsmile Dental</p>
          <p className="mt-1.5 whitespace-pre-line text-[#111b21]">
            {`Hi ${booking.name.split(" ")[0]}, your ${treatment.name.toLowerCase()} is confirmed for ${when}. ✅\n\nDeposit received: ${inr(booking.deposit)}\nBooking ID: ${booking.id}\n\nReply 1 to reschedule, 2 to cancel.`}
          </p>
          <p className="mt-1 text-right text-[10px] text-[#667781]">just now ✓✓</p>
        </div>
        <div className="mt-3 max-w-[85%] rounded-xl rounded-tl-none bg-white p-3.5 text-sm shadow-sm">
          <p className="text-[#111b21]">⏰ We'll send a reminder 24 hours before your visit.</p>
        </div>
      </div>
    </div>
  );
}

const sampleNames = ["Priya Verma", "Rohan Gupta", "Ananya Singh", "Kabir Khan", "Meera Iyer", "Vikram Rao"];

function FrontDesk({ today, bookings, onReset }: { today: Date; bookings: Booking[]; onReset: () => void }) {
  const todayIso = iso(today);

  // Sample bookings fill the schedule so the dashboard looks like a working day.
  const sample: Booking[] = useMemo(
    () =>
      times
        .filter((t) => isTaken(todayIso, t))
        .map((t, i) => {
          const tr = treatments[i % treatments.length];
          return {
            id: `BS-${2041 + i}`,
            treatment: tr.name,
            date: todayIso,
            time: t,
            name: sampleNames[i % sampleNames.length],
            phone: "",
            deposit: tr.deposit,
            sample: true,
          };
        }),
    [todayIso],
  );

  const all = [...sample, ...bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const todays = all.filter((b) => b.date === todayIso);
  const upcoming = all.filter((b) => b.date > todayIso);
  const deposits = all.reduce((s, b) => s + b.deposit, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Today", `${todays.length} visits`],
          ["Upcoming", `${upcoming.length} booked`],
          ["Deposits collected", inr(deposits)],
          ["Online bookings", `${bookings.length} via site`],
        ].map(([l, v]) => (
          <div key={l} className="card p-4">
            <p className="text-xs text-muted">{l}</p>
            <p className="mt-1 font-display text-xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="font-semibold">Schedule</p>
          {bookings.length > 0 && (
            <button onClick={onReset} className="text-xs text-muted underline hover:text-ink">
              Clear my demo bookings
            </button>
          )}
        </div>
        <ul className="divide-y divide-line">
          {all.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 text-sm">
              <span className="w-28 font-mono text-xs text-muted">
                {b.date === todayIso ? "Today" : fromIso(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {b.time}
              </span>
              <span className="min-w-32 flex-1 font-medium">{b.name}</span>
              <span className="text-muted">{b.treatment}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${b.sample ? "bg-paper text-muted" : "bg-blue-100 text-blue-700"}`}>
                {b.sample ? "phone" : "online · paid"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
