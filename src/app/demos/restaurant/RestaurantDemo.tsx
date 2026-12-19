"use client";

import { useEffect, useState } from "react";

type Category = "Starters" | "Mains" | "Breads" | "Drinks";
type Dish = { id: string; name: string; desc?: string; price: number; veg: boolean; category: Category };
type Line = { id: string; qty: number };
type Status = "new" | "preparing" | "ready" | "served";
type Order = {
  id: string;
  table: number;
  lines: Line[];
  total: number;
  paidVia: "UPI" | "Counter";
  status: Status;
  placedAt: number;
  mine?: boolean;
};

const RESTAURANT = "Tadka House";
const TABLE = 4;
const GST_RATE = 0.05;

const categories: Category[] = ["Starters", "Mains", "Breads", "Drinks"];
const menu: Dish[] = [
  { id: "paneer-tikka", name: "Paneer Tikka", desc: "Char-grilled cottage cheese, mint chutney", price: 240, veg: true, category: "Starters" },
  { id: "chicken-65", name: "Chicken 65", desc: "Crispy, curry-leaf tempered", price: 260, veg: false, category: "Starters" },
  { id: "hara-bhara", name: "Hara Bhara Kabab", desc: "Spinach and green pea patties", price: 180, veg: true, category: "Starters" },
  { id: "dal-makhani", name: "Dal Makhani", desc: "Slow-cooked black lentils, butter", price: 220, veg: true, category: "Mains" },
  { id: "butter-chicken", name: "Butter Chicken", desc: "Tandoori chicken in tomato gravy", price: 320, veg: false, category: "Mains" },
  { id: "kadai-paneer", name: "Kadai Paneer", desc: "Paneer, peppers, kadai masala", price: 260, veg: true, category: "Mains" },
  { id: "butter-naan", name: "Butter Naan", price: 50, veg: true, category: "Breads" },
  { id: "garlic-naan", name: "Garlic Naan", price: 70, veg: true, category: "Breads" },
  { id: "tandoori-roti", name: "Tandoori Roti", price: 30, veg: true, category: "Breads" },
  { id: "masala-chaas", name: "Masala Chaas", desc: "Spiced buttermilk", price: 60, veg: true, category: "Drinks" },
  { id: "sweet-lassi", name: "Sweet Lassi", price: 90, veg: true, category: "Drinks" },
  { id: "lime-soda", name: "Fresh Lime Soda", desc: "Sweet or salted", price: 80, veg: true, category: "Drinks" },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const dishById = (id: string) => menu.find((d) => d.id === id)!;
const subtotalOf = (lines: Line[]) => lines.reduce((s, l) => s + dishById(l.id).price * l.qty, 0);
const gstOf = (subtotal: number) => Math.round(subtotal * GST_RATE);
const totalOf = (lines: Line[]) => subtotalOf(lines) + gstOf(subtotalOf(lines));

function minsAgo(from: number, now: number) {
  const m = Math.floor((now - from) / 60000);
  return m <= 0 ? "just now" : `${m} min ago`;
}

const nextStatus: Record<Status, Status> = { new: "preparing", preparing: "ready", ready: "served", served: "served" };

// Other tables' orders, so the kitchen screen looks like a normal evening.
function sampleOrders(now: number): Order[] {
  const orders: Omit<Order, "total">[] = [
    { id: "T5-030", table: 5, lines: [{ id: "chicken-65", qty: 1 }, { id: "masala-chaas", qty: 2 }], paidVia: "UPI", status: "ready", placedAt: now - 16 * 60000 },
    { id: "T2-031", table: 2, lines: [{ id: "paneer-tikka", qty: 1 }, { id: "dal-makhani", qty: 1 }, { id: "butter-naan", qty: 3 }], paidVia: "UPI", status: "preparing", placedAt: now - 9 * 60000 },
    { id: "T7-032", table: 7, lines: [{ id: "butter-chicken", qty: 2 }, { id: "garlic-naan", qty: 4 }, { id: "sweet-lassi", qty: 2 }], paidVia: "Counter", status: "new", placedAt: now - 3 * 60000 },
  ];
  return orders.map((o) => ({ ...o, total: totalOf(o.lines) }));
}

// Orders already served earlier today, so the owner's numbers start from a realistic day.
const earlier = { orders: 38, sales: 24860, upi: 29 };

export function RestaurantDemo() {
  const [now, setNow] = useState<number | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [nextNo, setNextNo] = useState(33);

  useEffect(() => {
    const start = Date.now();
    setNow(start);
    setOrders(sampleOrders(start));
    const tick = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(tick);
  }, []);

  if (now === null) return <div className="h-[760px]" />;

  function placeOrder(lines: Line[], paidVia: Order["paidVia"]) {
    const id = `T${TABLE}-0${nextNo}`;
    setNextNo((n) => n + 1);
    setOrders((os) => [
      { id, table: TABLE, lines, total: totalOf(lines), paidVia, status: "new", placedAt: Date.now(), mine: true },
      ...os,
    ]);
    return id;
  }

  function advance(id: string) {
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, status: nextStatus[o.status] } : o)));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-orange-600">{RESTAURANT} · QR table ordering</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">Guests order from the table. The kitchen sees it instantly.</h1>
        <p className="mt-2 text-muted">
          You're the guest at table {TABLE}: add a few dishes and pay by UPI. Your order lands on the kitchen screen —
          move it along there and watch your phone update.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
        <GuestPhone orders={orders} onPlace={placeOrder} />
        <div className="space-y-6">
          <OwnerStats orders={orders} />
          <KitchenBoard orders={orders} now={now} onAdvance={advance} />
          <OwnerSummary orders={orders} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Guest's phone ---------- */

function GuestPhone({
  orders,
  onPlace,
}: {
  orders: Order[];
  onPlace: (lines: Line[], paidVia: Order["paidVia"]) => string;
}) {
  const [screen, setScreen] = useState<"menu" | "cart" | "pay" | "status">("menu");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderId, setOrderId] = useState<string | null>(null);

  const lines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ id, qty }));
  const order = orders.find((o) => o.id === orderId);

  const setQty = (id: string, qty: number) => setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));

  function place(paidVia: Order["paidVia"]) {
    setOrderId(onPlace(lines, paidVia));
    setCart({});
    setScreen("status");
  }

  return (
    <div className="mx-auto w-full max-w-[360px] lg:sticky lg:top-20">
      <div className="overflow-hidden rounded-[2.5rem] border-[10px] border-[#16181d] bg-paper shadow-2xl">
        <div className="relative flex h-[620px] flex-col">
          {screen === "menu" && (
            <MenuScreen cart={cart} lines={lines} setQty={setQty} onViewOrder={() => setScreen("cart")} />
          )}
          {screen === "cart" && (
            <CartScreen
              lines={lines}
              setQty={setQty}
              onBack={() => setScreen("menu")}
              onPayUpi={() => setScreen("pay")}
              onPayCounter={() => place("Counter")}
            />
          )}
          {screen === "pay" && <UpiScreen amount={totalOf(lines)} onBack={() => setScreen("cart")} onPaid={() => place("UPI")} />}
          {screen === "status" && order && <StatusScreen order={order} onOrderMore={() => setScreen("menu")} />}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">Guest's phone · table {TABLE}</p>
    </div>
  );
}

function VegMark({ veg }: { veg: boolean }) {
  return (
    <span
      className={`grid size-3.5 shrink-0 place-items-center rounded-[3px] border ${veg ? "border-green-600" : "border-red-700"}`}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      role="img"
    >
      <span className={`size-1.5 rounded-full ${veg ? "bg-green-600" : "bg-red-700"}`} />
    </span>
  );
}

function Stepper({ qty, onChange }: { qty: number; onChange: (qty: number) => void }) {
  if (qty === 0) {
    return (
      <button
        onClick={() => onChange(1)}
        className="w-20 rounded-lg border border-orange-600 bg-orange-50 py-1.5 text-xs font-bold text-orange-700 hover:bg-orange-100"
      >
        ADD
      </button>
    );
  }
  return (
    <div className="flex w-20 items-center justify-between rounded-lg bg-orange-600 text-sm font-bold text-white">
      <button onClick={() => onChange(qty - 1)} className="px-2.5 py-1" aria-label="Remove one">
        −
      </button>
      <span className="tabular-nums">{qty}</span>
      <button onClick={() => onChange(qty + 1)} className="px-2.5 py-1" aria-label="Add one">
        +
      </button>
    </div>
  );
}

function MenuScreen({
  cart,
  lines,
  setQty,
  onViewOrder,
}: {
  cart: Record<string, number>;
  lines: Line[];
  setQty: (id: string, qty: number) => void;
  onViewOrder: () => void;
}) {
  const [category, setCategory] = useState<Category>("Starters");
  const [vegOnly, setVegOnly] = useState(false);
  const dishes = menu.filter((d) => d.category === category && (!vegOnly || d.veg));
  const count = lines.reduce((s, l) => s + l.qty, 0);

  return (
    <>
      <div className="border-b border-line bg-card px-5 pb-3 pt-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg font-bold">{RESTAURANT}</p>
            <p className="text-xs text-muted">Table {TABLE} · scanned via QR</p>
          </div>
          <button
            role="switch"
            aria-checked={vegOnly}
            onClick={() => setVegOnly((v) => !v)}
            className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs font-medium"
          >
            <VegMark veg />
            Veg only
            <span className={`relative h-3.5 w-6 rounded-full transition ${vegOnly ? "bg-green-600" : "bg-line"}`}>
              <span className={`absolute top-0.5 size-2.5 rounded-full bg-white transition-all ${vegOnly ? "left-3" : "left-0.5"}`} />
            </span>
          </button>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                category === c ? "bg-ink text-paper" : "bg-paper text-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
        {dishes.map((d) => (
          <li key={d.id} className="flex items-center gap-3 py-3.5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <VegMark veg={d.veg} />
                <p className="font-medium">{d.name}</p>
              </div>
              {d.desc && <p className="mt-0.5 text-xs text-muted">{d.desc}</p>}
              <p className="mt-1 text-sm font-semibold">{inr(d.price)}</p>
            </div>
            <Stepper qty={cart[d.id] ?? 0} onChange={(q) => setQty(d.id, q)} />
          </li>
        ))}
        {dishes.length === 0 && <li className="py-10 text-center text-sm text-muted">No veg dishes in this section.</li>}
      </ul>

      {count > 0 && (
        <button
          onClick={onViewOrder}
          className="m-3 flex items-center justify-between rounded-2xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-orange-700"
        >
          <span>
            {count} item{count > 1 ? "s" : ""} · {inr(subtotalOf(lines))}
          </span>
          <span>View order →</span>
        </button>
      )}
    </>
  );
}

function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-3 border-b border-line bg-card px-4 pb-3 pt-6">
      <button onClick={onBack} className="grid size-8 place-items-center rounded-full hover:bg-paper" aria-label="Back">
        ←
      </button>
      <p className="font-semibold">{title}</p>
    </div>
  );
}

function CartScreen({
  lines,
  setQty,
  onBack,
  onPayUpi,
  onPayCounter,
}: {
  lines: Line[];
  setQty: (id: string, qty: number) => void;
  onBack: () => void;
  onPayUpi: () => void;
  onPayCounter: () => void;
}) {
  const subtotal = subtotalOf(lines);
  const total = totalOf(lines);

  return (
    <>
      <ScreenHeader title={`Your order · table ${TABLE}`} onBack={onBack} />
      {lines.length === 0 ? (
        <div className="grid flex-1 place-items-center p-6 text-center text-sm text-muted">
          <div>
            <p>Your order is empty.</p>
            <button onClick={onBack} className="mt-3 font-semibold text-orange-700 underline">
              Back to the menu
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-5">
            <ul className="divide-y divide-line">
              {lines.map((l) => {
                const d = dishById(l.id);
                return (
                  <li key={l.id} className="flex items-center gap-3 py-3.5">
                    <VegMark veg={d.veg} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted">{inr(d.price * l.qty)}</p>
                    </div>
                    <Stepper qty={l.qty} onChange={(q) => setQty(l.id, q)} />
                  </li>
                );
              })}
            </ul>
            <dl className="mt-2 space-y-2 rounded-xl border border-line bg-card p-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Item total</dt>
                <dd>{inr(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">GST (5%)</dt>
                <dd>{inr(gstOf(subtotal))}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-semibold">
                <dt>To pay</dt>
                <dd>{inr(total)}</dd>
              </div>
            </dl>
          </div>
          <div className="space-y-2 p-3">
            <button onClick={onPayUpi} className="w-full rounded-2xl bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700">
              Pay {inr(total)} with UPI
            </button>
            <button onClick={onPayCounter} className="w-full rounded-2xl py-2 text-sm font-medium text-muted hover:text-ink">
              Pay at the counter instead
            </button>
          </div>
        </>
      )}
    </>
  );
}

function UpiScreen({ amount, onBack, onPaid }: { amount: number; onBack: () => void; onPaid: () => void }) {
  const [app, setApp] = useState("Google Pay");
  const [paying, setPaying] = useState(false);

  function pay() {
    setPaying(true);
    setTimeout(onPaid, 1400);
  }

  return (
    <>
      <ScreenHeader title="Pay with UPI" onBack={onBack} />
      <div className="flex-1 overflow-y-auto p-5">
        <div className="rounded-2xl bg-[#0c2451] p-5 text-center text-white">
          <p className="text-xs opacity-70">Paying {RESTAURANT}</p>
          <p className="mt-1 font-display text-3xl font-bold">{inr(amount)}</p>
          <p className="mt-1 text-xs opacity-70">Includes 5% GST</p>
        </div>
        <p className="mt-5 text-xs font-medium uppercase tracking-wide text-muted">Choose your UPI app</p>
        <div className="mt-2 space-y-2">
          {["Google Pay", "PhonePe", "Paytm", "BHIM UPI"].map((a) => (
            <label
              key={a}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${
                app === a ? "border-orange-600 bg-orange-50" : "border-line bg-card"
              }`}
            >
              <input type="radio" name="upi-app" checked={app === a} onChange={() => setApp(a)} className="accent-orange-600" />
              {a}
            </label>
          ))}
        </div>
      </div>
      <div className="p-3">
        <button
          onClick={pay}
          disabled={paying}
          className="w-full rounded-2xl bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-70"
        >
          {paying ? `Waiting for ${app}…` : `Pay ${inr(amount)}`}
        </button>
        <p className="mt-2 text-center text-[11px] text-muted">Simulated UPI checkout — no real money moves.</p>
      </div>
    </>
  );
}

const steps: { status: Status; label: string }[] = [
  { status: "new", label: "Order received" },
  { status: "preparing", label: "Being prepared" },
  { status: "ready", label: "Ready — on its way to your table" },
];
const stepIndex: Record<Status, number> = { new: 0, preparing: 1, ready: 2, served: 3 };

function StatusScreen({ order, onOrderMore }: { order: Order; onOrderMore: () => void }) {
  const current = stepIndex[order.status];

  return (
    <>
      <div className="flex-1 overflow-y-auto p-5 pt-8">
        <div className="text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
          <p className="mt-3 font-display text-xl font-bold">{order.status === "served" ? "Enjoy your meal! 🍛" : "Order placed"}</p>
          <p className="mt-1 text-xs text-muted">
            Order <span className="font-mono text-ink">#{order.id}</span> ·{" "}
            {order.paidVia === "UPI" ? `${inr(order.total)} paid by UPI` : `${inr(order.total)} to pay at the counter`}
          </p>
        </div>

        <ol className="mt-6 space-y-4 rounded-2xl border border-line bg-card p-4">
          {steps.map((s, i) => {
            const done = current > i;
            const active = current === i;
            return (
              <li key={s.status} className="flex items-center gap-3 text-sm">
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                    done ? "bg-emerald-600 text-white" : active ? "bg-orange-600 text-white" : "bg-paper text-muted"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className={active ? "font-semibold" : done ? "" : "text-muted"}>{s.label}</span>
                {active && <span className="ml-auto size-2 animate-pulse rounded-full bg-orange-500" />}
              </li>
            );
          })}
        </ol>

        {order.status !== "served" && (
          <p className="mt-4 rounded-xl bg-orange-50 p-3 text-xs text-orange-800">
            Try it: move this order along on the kitchen screen and watch this update.
          </p>
        )}

        <ul className="mt-5 space-y-1.5 text-sm">
          {order.lines.map((l) => (
            <li key={l.id} className="flex justify-between">
              <span>
                {l.qty} × {dishById(l.id).name}
              </span>
              <span className="text-muted">{inr(dishById(l.id).price * l.qty)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-3">
        <button onClick={onOrderMore} className="w-full rounded-2xl border border-line bg-card py-3 text-sm font-semibold hover:border-ink">
          Order something else
        </button>
      </div>
    </>
  );
}

/* ---------- Kitchen & owner ---------- */

const columns: { status: Status; title: string; action: string }[] = [
  { status: "new", title: "New", action: "Start cooking" },
  { status: "preparing", title: "Preparing", action: "Mark ready" },
  { status: "ready", title: "Ready to serve", action: "Served" },
];

function KitchenBoard({ orders, now, onAdvance }: { orders: Order[]; now: number; onAdvance: (id: string) => void }) {
  return (
    <section className="rounded-2xl bg-ink p-4 text-paper sm:p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Kitchen screen</p>
        <p className="flex items-center gap-2 text-xs text-paper/60">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Live
        </p>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {columns.map((c) => {
          const list = orders.filter((o) => o.status === c.status).sort((a, b) => a.placedAt - b.placedAt);
          return (
            <div key={c.status} className="rounded-xl bg-white/5 p-3">
              <p className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-paper/60">
                {c.title}
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-paper">{list.length}</span>
              </p>
              <ul className="mt-3 space-y-3">
                {list.length === 0 && (
                  <li className="rounded-lg border border-dashed border-white/10 p-4 text-center text-xs text-paper/40">Nothing here</li>
                )}
                {list.map((o) => (
                  <li key={o.id} className={`rounded-lg bg-white/[0.07] p-3 ${o.mine ? "ring-2 ring-orange-400" : ""}`}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold">Table {o.table}</p>
                      <p className="font-mono text-[11px] text-paper/50">{minsAgo(o.placedAt, now)}</p>
                    </div>
                    {o.mine && <p className="mt-0.5 text-[11px] font-medium text-orange-300">Your order</p>}
                    <ul className="mt-2 space-y-1 text-sm">
                      {o.lines.map((l) => (
                        <li key={l.id} className="flex gap-2">
                          <span className="font-mono text-paper/60">{l.qty}×</span>
                          {dishById(l.id).name}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          o.paidVia === "UPI" ? "bg-emerald-400/15 text-emerald-300" : "bg-amber-400/15 text-amber-300"
                        }`}
                      >
                        {o.paidVia === "UPI" ? "UPI paid" : "Pay at counter"}
                      </span>
                      <button
                        onClick={() => onAdvance(o.id)}
                        className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#16181d] hover:bg-orange-100"
                      >
                        {c.action}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function dayTotals(orders: Order[]) {
  const count = earlier.orders + orders.length;
  const sales = earlier.sales + orders.reduce((s, o) => s + o.total, 0);
  const upi = earlier.upi + orders.filter((o) => o.paidVia === "UPI").length;
  return { count, sales, upiShare: Math.round((upi / count) * 100) };
}

function OwnerStats({ orders }: { orders: Order[] }) {
  const { count, sales, upiShare } = dayTotals(orders);
  const onBoard = orders.filter((o) => o.status !== "served").length;
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {[
        ["Orders today", String(count)],
        ["Sales today", inr(sales)],
        ["Paid by UPI", `${upiShare}%`],
        ["In the kitchen", `${onBoard} orders`],
      ].map(([label, value]) => (
        <div key={label} className="card p-4">
          <p className="text-xs text-muted">{label}</p>
          <p className="mt-1 font-display text-xl font-bold tabular-nums">{value}</p>
        </div>
      ))}
    </div>
  );
}

function OwnerSummary({ orders }: { orders: Order[] }) {
  const { count, sales, upiShare } = dayTotals(orders);
  const tally = new Map<string, number>();
  for (const o of orders) for (const l of o.lines) tally.set(l.id, (tally.get(l.id) ?? 0) + l.qty);
  const top = [...tally.entries()].sort((a, b) => b[1] - a[1])[0];

  return (
    <section className="rounded-2xl bg-[#e5ddd5] p-5">
      <p className="text-center text-xs text-[#54656f]">WhatsApp · sent to the owner every night at 11 pm</p>
      <div className="mt-3 max-w-md rounded-xl rounded-tl-none bg-white p-3.5 text-sm shadow-sm">
        <p className="whitespace-pre-line text-[#111b21]">
          {`📊 ${RESTAURANT} — today so far\n\nOrders: ${count}\nSales: ${inr(sales)}\nPaid by UPI: ${upiShare}%${
            top ? `\nMost ordered right now: ${dishById(top[0]).name}` : ""
          }`}
        </p>
        <p className="mt-1 text-right text-[10px] text-[#667781]">11:00 pm ✓✓</p>
      </div>
    </section>
  );
}
