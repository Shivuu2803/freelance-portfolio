// All editable site content lives here. Change copy and links in one place.

export const site = {
  name: "Shivansh Mishra",
  role: "Freelance Software Engineer",
  // `||` rather than `??`: an empty value in .env (e.g. `NEXT_PUBLIC_BOOKING_URL=`) must also use the fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://freelance-portfolio-tau-nine.vercel.app",
  email: "shivanshmishra2606@gmail.com",
  location: "India · works with clients worldwide",
  availability: "Currently taking on new projects",
  // Set NEXT_PUBLIC_BOOKING_URL to a Cal.com / Calendly link; falls back to the contact form.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/#contact",
  // International format without "+"; NEXT_PUBLIC_WHATSAPP_NUMBER can override it.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917906676220",
  // Google Search Console → Add property → URL prefix → "HTML tag": paste only the content="..." value here.
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "g7sqjVxm2X1sYy-3ALb30Md-Jd92h15l1KPoFa3ifTI",
  links: {
    linkedin: "https://www.linkedin.com/in/shivanshmishra02/",
    github: "https://github.com/Shivuu2803",
    medium: "https://medium.com/@shivanshmishra2606",
  },
};

/** wa.me link that opens a chat with me, with a first message already typed. */
export const whatsappLink = (text = "Hi Shivansh, I saw your website and I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const writeups = {
  fallback: {
    title: "How we kept our clients' business running when vendors went down",
    href: "https://medium.com/@shivanshmishra2606/how-we-kept-our-clients-business-running-when-vendors-went-down-463165822d9d",
  },
  cloudwatch: {
    title: "How we cut our AWS CloudWatch bill by 55%",
    href: "https://medium.com/@shivanshmishra2606/how-we-cut-our-aws-cloudwatch-bill-by-55-624dce304cee",
  },
};

// Results from my full-time work. Keep these in step with the CV and LinkedIn.
export const trackRecord: { value: string; label: string; detail: string; writeup?: { title: string; href: string } }[] = [
  {
    value: "60%",
    label: "higher client throughput during vendor outages",
    detail: "Automatic fallback and a resilient API gateway on AWS kept client workflows running when critical third-party providers went down.",
    writeup: writeups.fallback,
  },
  {
    value: "55%",
    label: "lower AWS CloudWatch bill",
    detail: "Leaner log and metric queries, tighter ingestion and sensible retention, with no loss of visibility.",
    writeup: writeups.cloudwatch,
  },
  {
    value: "11×",
    label: "faster test pipeline",
    detail: "Stronger backend infrastructure so every change is checked quickly and releases go out with confidence.",
  },
  {
    value: "0 → 1",
    label: "loan origination system, built from scratch",
    detail: "Borrower onboarding plus RBI digital-lending compliance: consent management, Key Fact Statements and cooling-off periods.",
  },
];

export type Service = {
  id: string;
  title: string;
  pitch: string;
  examples: string[];
  icon: "rocket" | "plug" | "layout";
};

export const services: Service[] = [
  {
    id: "websites",
    title: "Websites",
    pitch: "A fast, modern website for your business, with online booking and payments if you need them.",
    examples: ["Business sites", "Booking", "Landing pages"],
    icon: "layout",
  },
  {
    id: "apps",
    title: "Web apps",
    pitch: "Your idea turned into a working first version: logins, dashboards and an admin panel.",
    examples: ["MVPs", "Dashboards", "Internal tools"],
    icon: "rocket",
  },
  {
    id: "integrations",
    title: "Integrations",
    pitch: "Connect the tools you already use, so payments, messages and data flow on their own.",
    examples: ["Payments", "WhatsApp & email", "Sheets & CRMs"],
    icon: "plug",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Talk",
    body: "Tell me what you need on a free call or by message. No technical knowledge needed.",
  },
  {
    step: "02",
    title: "Agree on a price",
    body: "You get a clear plan and a fixed price before any work starts.",
  },
  {
    step: "03",
    title: "Build & launch",
    body: "You see progress as I go, and I'm still around after launch if anything needs fixing.",
  },
];

export const faqs = [
  {
    q: "How much does it cost?",
    a: "It depends on what you need. After a quick chat I'll give you a fixed price, so you know the full cost before any work starts.",
  },
  {
    q: "How long will it take?",
    a: "It depends on the size of the project. You'll get a timeline together with the price.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. Tell me what you want in plain words, and I'll take care of the technical side.",
  },
  {
    q: "Can you work on my existing website or app?",
    a: "Yes. I can fix bugs, add features or improve something that's already built.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Once the project is paid for, everything is yours.",
  },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Hono",
  "Express",
  "AWS Lambda",
  "DynamoDB",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Razorpay",
  "Stripe",
  "WhatsApp API",
  "Tailwind CSS",
  "React Native",
];
