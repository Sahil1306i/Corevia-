import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Globe2,
  Layers3,
  Link as LinkIcon,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

/**
 * Corevia — B2B Cleaning & Manpower Frontend
 * Stack: React + TailwindCSS + Framer Motion + Lucide Icons
 *
 * How to use:
 * 1) Create a fresh Vite + React + Tailwind project (or Next.js + Tailwind).
 * 2) Replace App.jsx with this file's contents (or mount <App/> on your page).
 * 3) Ensure framer-motion and lucide-react are installed:
 *    npm i framer-motion lucide-react
 * 4) Swap copy/images in the `content` object for your brand.
 */

// ---------------------------
// Data (Edit this for your site)
// ---------------------------
const content = {
  brand: {
    name: "Corevia",
    tagline: "B2B Cleaning & Manpower Solutions",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Approach", href: "#approach" },
    { label: "Case Studies", href: "#cases" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Reliable. Safe. On‑time.",
    title:
      "Enterprise‑grade cleaning & facility staffing you can measure.",
    subtitle:
      "From daily housekeeping to industrial deep‑cleaning, we provide trained crews, supervisors, and SLAs built for factories, offices, hospitals, and retail chains.",
    ctaPrimary: { label: "Get a Quote", href: "#contact" },
    ctaSecondary: { label: "View Services", href: "#services" },
    bullets: [
      { icon: ShieldCheck, text: "Compliant with ISO/OSH standards" },
      { icon: Users, text: "Verified & trained manpower on payroll" },
      { icon: Rocket, text: "Rapid mobilization across India" },
    ],
  },
  logos: [
    "DLF", "Infosys", "Medicare", "FlipKart Hubs", "BlueSteel", "FreshMart", "AeroWorks",
  ],
  services: [
    {
      icon: Layers3,
      title: "Housekeeping & Soft Services",
      desc: "Daily cleaning, pantry, washroom hygiene, glass & facade, waste segregation for offices and campuses.",
      points: [
        "Trained stewards & janitors",
        "Mechanized cleaning (auto‑scrubbers)",
        "Consumables supply & audits",
      ],
    },
    {
      icon: Cpu,
      title: "Industrial & Warehouse Cleaning",
      desc: "Pre‑shutdown deep‑cleaning, oil/grease removal, high‑reach dusting, floor restoration for plants & hubs.",
      points: [
        "Ride‑on sweepers & scrubbers",
        "EHS compliance & permits",
        "Night shifts without downtime",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Sanitization & Specialized Hygiene",
      desc: "Hospital‑grade protocols, bio‑medical waste handling assistance, and disinfection for sensitive zones.",
      points: [
        "WHO‑grade chemicals & SOPs",
        "ATP testing & reporting",
        "Pest control coordination",
      ],
    },
    {
      icon: Globe2,
      title: "Facility Manpower Outsourcing",
      desc: "Multi‑skill staffing: housekeeping, loaders, operators, gardeners, front‑desk, mailroom, and technicians.",
      points: [
        "Background‑verified staff",
        "Attendance & rostering system",
        "Supervisor + site manager included",
      ],
    },
  ],
  industries: [
    { icon: Building2, name: "Corporate Offices" },
    { icon: Users, name: "Hospitals & Clinics" },
    { icon: Globe2, name: "Logistics & Warehousing" },
    { icon: Cpu, name: "Manufacturing Plants" },
    { icon: Layers3, name: "Retail & Malls" },
  ],
  approach: [
    {
      step: "01",
      title: "Site Survey",
      desc: "Walkthrough, risk assessment, and scope finalization with SLAs & checklists.",
    },
    {
      step: "02",
      title: "Mobilize Crew",
      desc: "Deploy verified staff, provide uniforms, ID cards, and site‑specific training.",
    },
    {
      step: "03",
      title: "Operate & Monitor",
      desc: "Daily attendance, SOP compliance, chemical logs, and surprise QA audits.",
    },
    {
      step: "04",
      title: "Report & Improve",
      desc: "Weekly dashboards, issue closure, and continuous optimization of routes & shifts.",
    },
  ],
  cases: [
    {
      title: "HQ Campus: 30% Lower Complaints in 60 Days",
      impact: ["SLA > 98%", "Attendance 99.2%", "Consumable savings 18%"],
      summary:
        "Deployed 45‑member crew with mechanized cleaning and QR‑based checklists across 3 towers.",
      badge: "Corporate Offices",
    },
    {
      title: "E‑com Hub: 24×7 Turnaround Without Downtime",
      impact: ["45% faster spill response", "Zero safety incidents"],
      summary:
        "Introduced zonal sweeping schedules and ride‑on scrubbers to keep 120k sq.ft hub operational.",
      badge: "Logistics & Warehousing",
    },
    {
      title: "Hospital: NABH‑Ready Hygiene Program",
      impact: ["ATP pass rate > 95%", "HAI incidents reduced"],
      summary:
        "Color‑coded SOPs, biomedical waste segregation support, and escalation matrix for 220‑bed facility.",
      badge: "Healthcare",
    },
  ],
  testimonials: [
    {
      name: "Ankita Verma",
      role: "Facility Manager, Tech Park",
      quote:
        "Attendance, audits, and response times are visible on one dashboard. Complaints dropped dramatically.",
    },
    {
      name: "Rahul Mehta",
      role: "Ops Lead, National DC",
      quote:
        "They mobilized within 5 days with trained staff and machines. Safety compliance was top‑notch.",
    },
  ],
  contact: {
    email: "sales@corevia.example",
    phone: "+91 90XX‑XX‑XXXX",
    address: "PAN‑India | Offices in Delhi NCR, Jaipur, Bengaluru",
  },
};

// ---------------------------
// UI Primitives
// ---------------------------
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 md:px-6 ${className}`}>{children}</div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && (
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-200/50 bg-white/50 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:text-zinc-300">
        <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
      </div>
    )}
    <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-pretty text-zinc-600 dark:text-zinc-300">{subtitle}</p>
    )}
  </div>
);

// ---------------------------
// Navbar
// ---------------------------
function Navbar() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
      <Container className="flex items-center justify-between py-3">
        <a href="#home" className="group inline-flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold">{content.brand.name}</div>
            <div className="text-xs text-zinc-500 group-hover:text-zinc-700 dark:text-zinc-400">
              {content.brand.tagline}
            </div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-700 transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow dark:border-zinc-700 dark:bg-white dark:text-zinc-900"
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
        <button
          className="inline-flex items-center rounded-xl border border-zinc-200 p-2 md:hidden dark:border-zinc-800"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Container>
      {open && (
        <div className="border-t border-zinc-200 bg-white p-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <Container className="grid gap-2">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}

// ---------------------------
// Hero
// ---------------------------
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_-10%,rgba(56,189,248,0.25),transparent_60%),radial-gradient(60%_40%_at_80%_10%,rgba(16,185,129,0.20),transparent_50%)]" />
      <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
          >
            <Sparkles className="h-3.5 w-3.5" /> {content.hero.eyebrow}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.7 }}
            className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            {content.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-4 text-pretty text-lg text-zinc-600 dark:text-zinc-300"
          >
            {content.hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={content.hero.ctaPrimary.href}
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow transition hover:shadow-lg dark:bg:white dark:text-zinc-900"
            >
              {content.hero.ctaPrimary.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={content.hero.ctaSecondary.href}
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-sm transition hover:shadow dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
            >
              {content.hero.ctaSecondary.label}
              <ChevronRight className="h-4 w-4" />
            </a>
          </motion.div>
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="mt-8 grid max-w-lg gap-3"
          >
            {content.hero.bullets.map((b, i) => (
              <motion.li
                key={i}
                variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70"
              >
                <b.icon className="mt-0.5 h-4 w-4" />
                <span className="text-zinc-700 dark:text-zinc-300">{b.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Replace with site photo / crew shot */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-sky-50 via-emerald-50 to-indigo-50 shadow-sm dark:border-zinc-800 dark:from-indigo-950 dark:via-zinc-900 dark:to-emerald-950">
            <div className="grid h-full place-items-center p-6 text-center">
              <div className="mx-auto max-w-sm">
                <ShieldCheck className="mx-auto h-10 w-10" />
                <h3 className="mt-3 text-xl font-semibold">SLA‑driven facility hygiene</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  Drop an image of your crews, machines, or sites here. This card's gradient blends with most brand palettes.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
      <LogosMarquee />
    </section>
  );
}

// ---------------------------
// Logos Marquee
// ---------------------------
function LogosMarquee() {
  const items = [...content.logos, ...content.logos];
  return (
    <div className="relative border-y border-zinc-200 bg-white/50 py-6 dark:border-zinc-800 dark:bg-zinc-950/50">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent dark:from-zinc-950" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent dark:from-zinc-950" />
      <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-10 whitespace-nowrap px-6">
          {items.map((logo, i) => (
            <div
              key={i}
              className="inline-flex h-10 min-w-28 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </div>
  );
}

// ---------------------------
// Services Grid
// ---------------------------
function Services() {
  return (
    <section id="services" className="py-16 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="What we do"
          title="Cleaning & staffing built for busy facilities"
          subtitle="Pick specific services or a full FM contract. Our supervisors manage rosters, audits, and consumables so you don't have to."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.services.map((s) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{s.desc}</p>
              <ul className="mt-4 grid gap-2 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" /> {p}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 group-hover:underline dark:text-indigo-400">
                Request scope & pricing <ChevronRight className="h-4 w-4" />
              </a>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/10 to-emerald-400/10 blur-2xl" />
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// Industries + Stats
// ---------------------------
function Industries() {
  const stats = [
    { label: "Average SLA", value: "> 98%" },
    { label: "Sites Managed", value: "120+" },
    { label: "Crew On Payroll", value: "1,800+" },
  ];
  return (
    <section id="industries" className="bg-gradient-to-b from-white to-zinc-50 py-16 dark:from-zinc-950 dark:to-zinc-900 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Where we work"
              title="Sector‑specific SOPs & training"
              subtitle="We adapt checklists, chemicals, and PPE to your environment — corporate, healthcare, or industrial."
            />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {content.industries.map((ind) => (
                <div
                  key={ind.name}
                  className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <ind.icon className="h-4 w-4" /> {ind.name}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="text-3xl font-semibold tracking-tight">{s.value}</div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// Approach / Process
// ---------------------------
function Approach() {
  return (
    <section id="approach" className="py-16 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="How we deliver"
          title="SOP‑driven, audited, transparent"
          subtitle="Short feedback loops, visible progress, and shared dashboards so there's no mystery in service delivery."
        />
        <ol className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {content.approach.map((a) => (
            <li
              key={a.step}
              className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-3 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Step {a.step}
              </div>
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{a.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

// ---------------------------
// Case Studies
// ---------------------------
function Cases() {
  return (
    <section id="cases" className="bg-gradient-to-b from-zinc-50 to-white py-16 dark:from-zinc-900 dark:to-zinc-950 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="Proof"
          title="Selected results"
          subtitle="Every site runs on measurable SLAs. Here are a few snapshots."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {content.cases.map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-3 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {c.badge}
              </div>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{c.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm">
                {c.impact.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300">
                    <Star className="mt-0.5 h-4 w-4 flex-none" /> {i}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 group-hover:underline dark:text-indigo-400">
                Request full case study <LinkIcon className="h-4 w-4" />
              </a>
              <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gradient-to-br from-sky-500/10 to-indigo-500/10 blur-2xl" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// Testimonials
// ---------------------------
function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="What clients say"
          title="Trusted by facility & ops leaders"
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-6">
          {content.testimonials.map((t, idx) => (
            <motion.figure
              key={idx}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <blockquote className="text-balance text-lg leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                — {t.name}, {t.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// About / CTA
// ---------------------------
function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="About"
              title="Trained crews, strong supervision"
              subtitle="We hire, verify, train, equip, and manage crews — with site managers who own outcomes and keep you informed."
            />
            <ul className="mt-6 grid gap-2 text-sm">
              {[
                "Background checks & ID cards",
                "PPE, uniforms, and safety drills",
                "Mechanized cleaning equipment fleet",
                "Digital attendance & QA audits",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="grid h-full place-items-center p-6 text-center">
                <Users className="h-10 w-10" />
                <h3 className="mt-3 text-xl font-semibold">Your onsite crew</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  Swap this block with a team or site photo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// Contact
// ---------------------------
function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-white to-zinc-50 py-16 dark:from-zinc-950 dark:to-zinc-900 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="Let's talk"
          title="Share your site details"
          subtitle="Tell us your area in sq.ft, shift timings, and scope. We'll send a scope proposal with transparent pricing."
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-5">
          <form className="md:col-span-3">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Full name</label>
                <input className="rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-indigo-500/20 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-900" placeholder="Priya Sharma" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Work email</label>
                <input type="email" className="rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-indigo-500/20 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-900" placeholder="name@company.com" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Site location & scope</label>
                <textarea rows={4} className="rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-indigo-500/20 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-900" placeholder="Area, shifts, industry, any constraints (e.g., high traffic, sterile areas)..." />
              </div>
              <button type="button" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:shadow-lg dark:bg-white dark:text-zinc-900">
                <Mail className="h-4 w-4" /> Request proposal
              </button>
            </div>
          </form>
          <div className="md:col-span-2">
            <div className="grid gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="text-sm font-medium">Call</div>
                  <a href="tel:+9190XXXXXXXX" className="text-sm text-zinc-600 hover:underline dark:text-zinc-300">
                    {content.contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="text-sm font-medium">Email</div>
                  <a href="mailto:sales@corevia.example" className="text-sm text-zinc-600 hover:underline dark:text-zinc-300">
                    {content.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="text-sm font-medium">Offices</div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">{content.contact.address}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              We typically reply within one business day.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------
// App
// ---------------------------
export default function App() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Industries />
      <Approach />
      <Cases />
      <Testimonials />
      <About />
      <Contact />
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        © {new Date().getFullYear()} {content.brand.name}. All rights reserved.
      </footer>
    </div>
  );
}
