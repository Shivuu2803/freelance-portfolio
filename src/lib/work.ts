import { writeups } from "./site";

export type CaseStudy = {
  slug: string;
  title: string;
  short: string;
  client: string;
  // Production work = built in my full-time role; the company stays unnamed but the numbers are real.
  kind: "Client project" | "Production work" | "Concept build";
  tagline: string;
  service: string;
  accent: string;
  demo?: string;
  external?: { label: string; href: string };
  // A real production version of this pattern, written up.
  writeup?: { title: string; href: string };
  problem: string;
  approach: string[];
  features: string[];
  outcome: { value: string; label: string }[];
  stack: string[];
};

export const work: CaseStudy[] = [
  {
    slug: "vendor-fallback",
    short: "Vendor fallback",
    title: "Keeping a lending platform running through vendor outages",
    client: "Multi-lender digital lending platform · my full-time work",
    kind: "Production work",
    tagline:
      "Automatic fallback for critical third-party APIs kept client workflows moving when providers went down, lifting throughput by 60%.",
    service: "Integrations",
    accent: "#0d9488",
    writeup: writeups.fallback,
    problem:
      "A digital lending platform relies on third-party providers at critical steps of every application. When one of them slowed down or went offline, applications stalled and client workflows stopped until someone stepped in by hand.",
    approach: [
      "Put a resilient API gateway on AWS in front of the critical third-party integrations, so every call passes through one place that can be controlled.",
      "Detect a failing provider automatically and route requests to a fallback, instead of letting applications stall.",
      "Ship every change through CI/CD across the AWS services, so fixes and improvements go out safely.",
    ],
    features: [
      "Resilient API gateway on AWS",
      "Automatic fallback routing",
      "Critical third-party integrations",
      "CI/CD-driven releases",
    ],
    outcome: [
      { value: "60%", label: "higher client throughput during vendor outages" },
      { value: "55%", label: "lower AWS CloudWatch cost on the same platform" },
    ],
    stack: ["TypeScript", "Node.js", "AWS Lambda", "API Gateway", "CloudWatch"],
  },
  {
    slug: "clinic-booking",
    short: "Clinic booking",
    title: "Online booking & payments for a dental clinic",
    client: "Brightsmile Dental — concept client",
    kind: "Concept build",
    tagline:
      "Patients book and pay in under a minute; the front desk stops juggling phone calls.",
    service: "Websites",
    accent: "#2563eb",
    demo: "/demos/clinic",
    problem:
      "Small clinics run bookings over phone and WhatsApp. Slots get double-booked, no-shows cost money, and staff spend hours confirming appointments by hand.",
    approach: [
      "Mobile-first booking flow: pick a treatment, a date and a free slot, then pay a small deposit.",
      "Deposits via Razorpay cut no-shows; confirmations go out automatically on WhatsApp.",
      "A simple admin view shows today's schedule and revenue — no training needed.",
    ],
    features: [
      "Live slot availability",
      "Deposit payment step",
      "WhatsApp confirmation preview",
      "Front-desk admin view",
    ],
    outcome: [
      { value: "4 steps", label: "from picking a treatment to a confirmed slot" },
      { value: "2 views", label: "one for patients, one for the front desk" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay", "WhatsApp API"],
  },
  {
    slug: "restaurant-ordering",
    short: "Restaurant QR ordering",
    title: "QR table ordering for a restaurant",
    client: "Tadka House — concept client",
    kind: "Concept build",
    tagline:
      "Guests scan, order and pay by UPI from the table, and the kitchen sees every order instantly. No aggregator commission.",
    service: "Integrations",
    accent: "#ea580c",
    demo: "/demos/restaurant",
    problem:
      "Busy restaurants run on paper slips. Waiters run back and forth, orders get missed in the kitchen at peak hours, and aggregator apps take a large cut of every online order.",
    approach: [
      "A QR code on each table opens the menu on the guest's phone, with no app to install.",
      "Guests pay by UPI before the order reaches the kitchen, or choose to pay at the counter.",
      "Orders land on a kitchen screen the moment they're placed, and the guest sees live status.",
    ],
    features: [
      "Veg / non-veg menu with categories",
      "UPI payment with a GST bill",
      "Live kitchen screen",
      "Nightly WhatsApp summary for the owner",
    ],
    outcome: [
      { value: "0 apps", label: "for guests to install — it opens in the browser" },
      { value: "1 screen", label: "for the kitchen to see and update every order" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay UPI", "WhatsApp API"],
  },
  {
    slug: "gym-membership",
    short: "Gym membership manager",
    title: "Membership & renewals manager for a gym",
    client: "Pulse Fitness — concept client",
    kind: "Concept build",
    tagline:
      "Every member, plan and renewal in one place, with one-tap WhatsApp reminders so fees stop slipping.",
    service: "Web apps",
    accent: "#7c3aed",
    demo: "/demos/gym",
    problem:
      "Most local gyms track members in a register or a spreadsheet. Renewals get missed, the owner chases fees by calling members one at a time, and nobody knows who's actually showing up.",
    approach: [
      "One dashboard with active members, renewals due this week and money collected this month.",
      "WhatsApp reminders with the plan and amount filled in, sent one by one or all at once.",
      "Renewals recorded in seconds, by UPI or cash, plus a quick front-desk check-in.",
    ],
    features: [
      "Renewals due & expired lists",
      "WhatsApp reminder messages",
      "Renew by UPI or cash",
      "Front-desk check-in",
    ],
    outcome: [
      { value: "1 tap", label: "to remind every member due this week" },
      { value: "4 plans", label: "monthly to yearly, renewed in seconds" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "WhatsApp API"],
  },
];

export const getCaseStudy = (slug: string) => work.find((w) => w.slug === slug);
