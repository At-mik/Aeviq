"use client";

import Image from "next/image";
import {
  ArrowRight,
  Blocks,
  Bot,
  CalendarCheck,
  Check,
  ChevronRight,
  ClipboardList,
  DatabaseZap,
  FileText,
  GitBranch,
  Globe2,
  Headphones,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Package,
  Play,
  Quote,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Store,
  Utensils,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

const navigationItems = [
  { label: "Services", href: "#services" },
  { label: "Systems", href: "#systems" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
];

const logoItems = ["RETAIL", "RESTAURANTS", "CLINICS", "CREATORS", "AGENCIES", "LOCAL BRANDS"];

const serviceItems: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
}> = [
  {
    icon: ReceiptText,
    title: "Billing Systems",
    text: "Fast invoice, payment, customer, and reporting flows built for daily business use.",
  },
  {
    icon: Package,
    title: "Inventory Apps",
    text: "Track stock, suppliers, alerts, and product movement through clean operational apps.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Order Systems",
    text: "Capture orders, status updates, customer details, and confirmations inside WhatsApp.",
  },
  {
    icon: Utensils,
    title: "Restaurant Management",
    text: "Menus, orders, tables, kitchen flow, billing, and customer data in one polished system.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Systems",
    text: "Booking, reminders, availability, staff calendars, and customer communication.",
  },
  {
    icon: Globe2,
    title: "Business Websites",
    text: "Premium conversion-focused websites with cinematic visuals and practical lead flow.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Panels",
    text: "Secure dashboards for managing content, users, orders, services, and internal data.",
  },
  {
    icon: ClipboardList,
    title: "Booking Systems",
    text: "Reservation and scheduling platforms designed for clear availability and fast action.",
  },
  {
    icon: Blocks,
    title: "Portfolio Sites",
    text: "Luxury personal and studio sites that present work with sharp hierarchy and motion.",
  },
  {
    icon: Store,
    title: "CRM Dashboards",
    text: "Lead tracking, customer history, follow-ups, pipeline stages, and team visibility.",
  },
  {
    icon: Headphones,
    title: "Customer Support Chatbots",
    text: "AI support agents that answer questions, qualify issues, and hand off cleanly.",
  },
  {
    icon: Workflow,
    title: "WhatsApp Automation",
    text: "Automated replies, lead routing, order updates, reminders, and business workflows.",
  },
  {
    icon: Bot,
    title: "Website AI Assistants",
    text: "On-site assistants that guide visitors, answer questions, and convert intent.",
  },
  {
    icon: FileText,
    title: "PDF/Document Chatbots",
    text: "AI chat over documents, menus, policies, catalogues, training files, and PDFs.",
  },
  {
    icon: Zap,
    title: "Lead Generation Bots",
    text: "Capture, qualify, score, and route leads with AI conversations and structured data.",
  },
];

const stats = [
  { value: "15+", label: "premium digital systems" },
  { value: "24/7", label: "AI and WhatsApp automation" },
  { value: "3.7x", label: "faster lead response flow" },
  { value: "7d", label: "lean launch path available" },
];

const processSteps = [
  {
    step: "01",
    title: "Decode The Business",
    text: "We map your customers, daily operations, service flow, and decision points before designing anything.",
  },
  {
    step: "02",
    title: "Architect The System",
    text: "Aeviq converts the brief into a premium app, website, dashboard, bot, or automation blueprint.",
  },
  {
    step: "03",
    title: "Build The Experience",
    text: "We ship clean interfaces, secure data flows, responsive layouts, and automation that feels effortless.",
  },
  {
    step: "04",
    title: "Launch And Refine",
    text: "Your system goes live with testing, handoff, iteration, and a path for future AI upgrades.",
  },
];

const testimonials = [
  {
    quote:
      "Aeviq made our ordering and customer flow feel premium overnight. The WhatsApp automation looks simple from outside, but the business impact is huge.",
    author: "Rhea Malhotra",
    role: "Founder, Urban Table Co.",
  },
  {
    quote:
      "The dashboard finally gave our team one place to see leads, bookings, payments, and follow-ups. It feels like a real SaaS product made for us.",
    author: "Aarav Mehta",
    role: "Director, PrimeCare Studio",
  },
  {
    quote:
      "Our website and AI assistant now feel aligned with the brand we wanted to become. Clean, fast, futuristic, and genuinely useful.",
    author: "Nisha Rao",
    role: "Creative Lead, Vanta Atelier",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "₹4,999",
    summary: "For a focused website, bot, booking flow, or lightweight business system.",
    features: ["Premium landing or mini-system", "Responsive UI", "Basic automation setup", "Launch handoff"],
    cta: "Start Small",
  },
  {
    name: "Growth",
    price: "₹14,999",
    summary: "For businesses that need a complete dashboard, app, or AI-assisted workflow.",
    features: ["Custom business dashboard", "WhatsApp or AI automation", "Admin controls", "Priority build cycle"],
    highlighted: true,
    cta: "Build Growth",
  },
  {
    name: "Enterprise",
    price: "Custom",
    summary: "For advanced platforms, multi-role systems, private workflows, and scaled AI operations.",
    features: ["Custom architecture", "Multiple integrations", "Advanced AI assistants", "Dedicated roadmap"],
    cta: "Plan Enterprise",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

// Reusable section wrapper that applies consistent scroll-triggered reveal motion.
function MotionSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={staggerContainer}
    >
      {children}
    </motion.section>
  );
}

// Brand image component that preserves the full visible logo with responsive padding.
function BrandLogo({
  size = "nav",
  priority = false,
}: {
  size?: "nav" | "hero" | "footer";
  priority?: boolean;
}) {
  const sizeClass =
    size === "hero"
      ? "h-28 w-80 sm:h-32 sm:w-[28rem]"
      : size === "footer"
        ? "h-12 w-44"
        : "h-14 w-48 sm:w-56";

  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-xl ${sizeClass}`} aria-hidden="true">
      <Image
        src="/AeviqLOGO.png"
        alt=""
        fill
        priority={priority}
        sizes={size === "hero" ? "(min-width: 640px) 448px, 320px" : "(min-width: 640px) 224px, 192px"}
        className="object-contain object-center"
      />
    </span>
  );
}

// Shared section heading for editorial rhythm across content blocks.
function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div variants={fadeUp} className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-4 text-xs font-semibold uppercase text-[#2DD4BF]">{eyebrow}</p>
      <h2 className="brand-display text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{text}</p>
    </motion.div>
  );
}

// Primary CTA button with the strongest teal-to-cyan glow treatment.
function PrimaryButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2, boxShadow: "0 0 42px rgba(45, 212, 191, 0.34)" }}
      whileTap={{ scale: 0.98 }}
      className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE] px-6 text-sm font-semibold text-slate-950 shadow-[0_0_38px_rgba(45,212,191,0.22)] transition"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </motion.a>
  );
}

// Secondary CTA button for quieter actions and service exploration.
function SecondaryButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2, borderColor: "rgba(34, 211, 238, 0.46)" }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-slate-100 backdrop-blur-xl transition hover:bg-white/[0.07]"
    >
      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
      {children}
    </motion.a>
  );
}

// Responsive glass navigation with corrected logo sizing and a compact mobile drawer.
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      {/* Navigation shell aligned to the wide Aeviq wordmark. */}
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#020617]/72 px-3 py-2.5 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-4"
        aria-label="Primary"
      >
        <a href="#top" className="flex min-h-14 items-center pr-2" aria-label="Aeviq home">
          <BrandLogo priority />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-2xl px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#pricing"
            className="inline-flex min-h-10 items-center justify-center rounded-2xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-4 text-sm font-semibold text-[#E2E8F0] transition hover:border-[#22D3EE]/60 hover:bg-[#22D3EE]/15"
          >
            Get Quote
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white md:hidden"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 max-w-7xl rounded-2xl border border-white/10 bg-[#020617]/92 p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl md:hidden"
        >
          {navigationItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-12 items-center justify-between rounded-2xl px-4 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06]"
            >
              {item.label}
              <ChevronRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      ) : null}
    </header>
  );
}

// Floating hero dashboard that turns Aeviq's services into a live product-style visual.
function HeroDashboard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        shouldReduceMotion
          ? undefined
          : {
              y: [-10, 10, -10],
              rotateX: [0, 2, 0],
              transition: { duration: 7.5, repeat: Infinity, ease: "easeInOut" as const },
            }
      }
      className="relative mx-auto mt-14 w-full max-w-5xl lg:mt-0 lg:max-w-none"
    >
      {/* Hero dashboard visual built as live responsive UI instead of a static template image. */}
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-[#2DD4BF]/22 via-[#22D3EE]/16 to-white/5 blur-3xl" />
      <div className="glass-panel relative overflow-hidden rounded-2xl p-3 sm:p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_12%,rgba(45,212,191,0.22),transparent_32%),radial-gradient(circle_at_84%_28%,rgba(226,232,240,0.11),transparent_34%)]" />
        <div className="relative rounded-[1.2rem] border border-white/10 bg-[#020617]/74">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-[#2DD4BF]/25 bg-[#2DD4BF]/10 px-3 py-1 text-xs font-medium text-[#99F6E4] sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF] shadow-[0_0_12px_#2DD4BF]" />
              Business systems live
            </div>
          </div>

          <div className="grid gap-3 p-3 sm:grid-cols-[0.82fr_1.18fr] sm:p-4">
            <div className="space-y-3">
              <DashboardTile title="Lead Flow" value="428" icon={Zap}>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "24%" }}
                    whileInView={{ width: "82%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE]"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400">
                  {["WhatsApp", "Website", "CRM"].map((item) => (
                    <span key={item} className="rounded-xl border border-white/8 bg-white/[0.03] py-2">
                      {item}
                    </span>
                  ))}
                </div>
              </DashboardTile>

              <DashboardTile title="Service Stack" value="15" icon={DatabaseZap}>
                <div className="mt-4 space-y-2">
                  {["Billing System", "Inventory App", "AI Assistant"].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12 }}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-xs"
                    >
                      <span className="text-slate-300">{item}</span>
                      <Check className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                    </motion.div>
                  ))}
                </div>
              </DashboardTile>
            </div>

            <div className="grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Orders, Bookings, Leads</p>
                    <p className="mt-1 text-xs text-slate-400">Daily workflow volume by system type</p>
                  </div>
                  <span className="rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3 py-1 text-xs text-[#A5F3FC]">
                    +41%
                  </span>
                </div>
                <div className="flex h-48 items-end gap-2 sm:h-56">
                  {[34, 58, 46, 76, 63, 88, 78, 92, 84, 98].map((height, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 16, opacity: 0.45 }}
                      whileInView={{ height: `${height}%`, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: index * 0.05, ease: "easeOut" }}
                      className="min-w-0 flex-1 rounded-t-xl bg-gradient-to-t from-[#2DD4BF]/20 via-[#2DD4BF]/62 to-[#22D3EE] shadow-[0_0_18px_rgba(34,211,238,0.16)]"
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DashboardTile title="Response SLA" value="38s" icon={MessageCircle} compact />
                <DashboardTile title="Automation" value="24/7" icon={ShieldCheck} compact />
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -12, 0], transition: { duration: 5, repeat: Infinity } }}
        className="glass-panel absolute -left-4 bottom-8 hidden w-56 rounded-2xl p-4 lg:block"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2DD4BF]/10 text-[#2DD4BF]">
            <GitBranch className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Order routed</p>
            <p className="text-xs text-slate-400">WhatsApp to dashboard</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Small reusable dashboard metric tile for the hero visual system.
function DashboardTile({
  title,
  value,
  icon: Icon,
  children,
  compact = false,
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      {/* Compact metric card used throughout the live dashboard visual. */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-400">{title}</p>
          <p className={compact ? "mt-2 text-2xl font-semibold text-white" : "mt-2 text-3xl font-semibold text-white"}>
            {value}
          </p>
        </div>
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-[#22D3EE]/20 bg-[#22D3EE]/10 text-[#22D3EE]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      {children}
    </div>
  );
}

// Fullscreen hero section with the logo identity, cinematic lighting, and conversion actions.
function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8"
    >
      {/* Cinematic animated grid and ambient light field behind the hero. */}
      <div className="grid-mask pointer-events-none absolute inset-0 opacity-70" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.5, 0.86, 0.5], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-[#22D3EE]/20 blur-[100px] sm:h-[32rem] sm:w-[32rem]"
      />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#2DD4BF]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-44 bottom-0 h-96 w-96 rounded-full bg-white/8 blur-[130px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-9rem)] max-w-7xl items-center gap-14 lg:grid-cols-[0.93fr_1.07fr]">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
          <motion.div variants={fadeUp} className="mb-4">
            <BrandLogo size="hero" priority />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/25 bg-[#2DD4BF]/10 px-3 py-1.5 text-xs font-medium text-[#99F6E4] shadow-[0_0_32px_rgba(45,212,191,0.12)] backdrop-blur-xl"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Premium AI, apps, dashboards, websites, and automation
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="brand-display text-balance text-4xl font-bold text-white sm:text-6xl lg:text-7xl"
          >
            Futuristic business systems for brands that want to feel expensive.
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Aeviq builds clean, luxury-grade websites, admin panels, booking systems, WhatsApp automations, and AI
            assistants that make everyday operations feel effortless.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="#pricing">Build Your System</PrimaryButton>
            <SecondaryButton href="#services">Explore Services</SecondaryButton>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {["WhatsApp-first", "AI-ready", "Admin-grade"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.035] px-3 py-3 text-center text-xs text-slate-300 backdrop-blur-xl"
              >
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <HeroDashboard />
      </div>
    </section>
  );
}

// Logo strip with a slow continuous drift for subtle market credibility.
function LogosStrip() {
  const repeatedLogos = useMemo(() => [...logoItems, ...logoItems], []);

  return (
    <section className="border-y border-white/8 bg-white/[0.025] py-8 backdrop-blur-xl">
      {/* Horizontally drifting audience rail with restrained brand-system labels. */}
      <div className="mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-xs font-medium uppercase text-slate-500">
          Built for ambitious businesses upgrading their digital layer
        </p>
        <div className="no-scrollbar relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex min-w-max gap-4"
          >
            {repeatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex h-16 w-44 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-sm font-semibold text-slate-400"
              >
                {logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Swipeable services rail covering the requested Aeviq service catalogue.
function ServicesSection() {
  return (
    <MotionSection id="services" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Horizontal snap grid reveals the service catalogue progressively on swipe or scroll. */}
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Everything a modern business needs to operate, sell, and support customers."
          text="From premium websites to AI assistants and WhatsApp automation, Aeviq builds polished systems that look cinematic and work like serious infrastructure."
        />

        <div className="relative mt-14">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#020617] to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#020617] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute -inset-x-4 top-1/2 h-28 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#22D3EE]/10 to-transparent blur-3xl" />

          <motion.div
            variants={fadeUp}
            className="no-scrollbar relative grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-5 pr-8 touch-pan-x sm:auto-cols-[45%] lg:auto-cols-[31%] xl:auto-cols-[24%]"
            aria-label="Aeviq services"
          >
            {serviceItems.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </motion.div>

          <div className="mx-auto mt-3 h-px max-w-sm bg-gradient-to-r from-transparent via-[#2DD4BF]/40 to-transparent" />
        </div>
      </div>
    </MotionSection>
  );
}

// Reusable service card with icon, concise copy, translucent border, and hover glow.
function ServiceCard({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8, borderColor: "rgba(45, 212, 191, 0.34)", boxShadow: "0 0 48px rgba(45, 212, 191, 0.13)" }}
      className="group relative min-h-64 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition"
    >
      {/* Card glow stays subtle until hover to keep the interface restrained. */}
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/50 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#22D3EE]/0 blur-3xl transition group-hover:bg-[#22D3EE]/14" />
      <div className="relative grid h-11 w-11 place-items-center rounded-2xl border border-[#2DD4BF]/22 bg-[#2DD4BF]/10 text-[#2DD4BF] shadow-[0_0_32px_rgba(45,212,191,0.08)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="relative mt-6 text-base font-semibold text-white">{title}</h3>
      <p className="relative mt-3 text-sm leading-6 text-slate-400">{text}</p>
    </motion.article>
  );
}

// About section explaining Aeviq's luxury AI/SaaS positioning and build model.
function AboutSection() {
  return (
    <MotionSection id="systems" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Split section balancing brand copy with a technical system map. */}
      <div className="pointer-events-none absolute inset-y-20 left-0 h-96 w-96 rounded-full bg-[#2DD4BF]/10 blur-[130px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          align="left"
          eyebrow="About Aeviq"
          title="A clean luxury AI studio for businesses that want more than a template."
          text="Aeviq blends premium interface design, practical software engineering, and AI automation into systems that feel custom, controlled, and ready for real customers."
        />

        <motion.div variants={fadeUp} className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-7">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.16),transparent_34%)]" />
          <div className="relative grid gap-4 sm:grid-cols-2">
            {[
              ["Brand-grade Interface", "Dark cinematic screens, polished motion, and visual systems matched to Aeviq's logo mood."],
              ["Business Logic", "Dashboards, forms, data models, permissions, and workflows shaped around how your team works."],
              ["Automation Layer", "WhatsApp flows, AI assistants, reminders, routing, and lead capture connected to your operations."],
              ["Launch System", "Responsive delivery, QA, documentation, and handoff so the product is ready to use."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-[#020617]/48 p-5">
                <div className="mb-5 h-1.5 w-10 rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE]" />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </MotionSection>
  );
}

// Animated statistics band for concise proof and momentum.
function StatsSection() {
  return (
    <MotionSection className="px-4 py-12 sm:px-6 lg:px-8">
      {/* Animated metric band for quick executive proof points. */}
      <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="rounded-2xl border border-white/8 bg-[#020617]/38 p-6 text-center"
          >
            <p className="brand-display bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE] bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-3 text-sm text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </MotionSection>
  );
}

// Four-step process timeline from business discovery to launch refinement.
function ProcessSection() {
  return (
    <MotionSection id="process" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Timeline switches from stacked mobile cards to a connected desktop path. */}
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Process"
          title="A precise build path for polished systems that do real business work."
          text="Every Aeviq project starts with the business flow and ends with a usable, responsive, premium digital system your team can operate."
        />

        <div className="relative mt-16 grid gap-4 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent lg:block" />
          {processSteps.map((item) => (
            <motion.article
              key={item.step}
              variants={fadeUp}
              className="relative rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
            >
              <div className="brand-display mb-8 grid h-20 w-20 place-items-center rounded-2xl border border-[#22D3EE]/24 bg-[#22D3EE]/10 text-xl font-bold text-[#A5F3FC] shadow-[0_0_38px_rgba(34,211,238,0.12)]">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

// Social proof section with premium business-owner testimonials.
function TestimonialsSection() {
  return (
    <MotionSection className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Testimonials use concise quotes and strong spacing to avoid a generic wall of cards. */}
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Signal"
          title="Built for founders who want their business to feel sharper online."
          text="Aeviq systems are designed to look premium, reduce operational drag, and create cleaner customer experiences across every touchpoint."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.author}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
            >
              <Quote className="h-8 w-8 text-[#2DD4BF]" aria-hidden="true" />
              <p className="mt-6 text-base leading-8 text-slate-200">{testimonial.quote}</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="mt-1 text-sm text-slate-400">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

// Pricing section with INR pricing and a highlighted Growth tier in the center.
function PricingSection() {
  return (
    <MotionSection id="pricing" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Pricing cards keep the Growth tier visually dominant without breaking mobile stacking. */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-64 bg-gradient-to-r from-transparent via-[#2DD4BF]/10 to-transparent blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Premium systems with startup-level polish and practical entry points."
          text="Choose a focused build, a growth-ready system, or a custom platform tailored around your operations, customers, and AI roadmap."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:items-center">
          {pricingPlans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl border p-6 backdrop-blur-xl ${
                plan.highlighted
                  ? "border-[#2DD4BF]/45 bg-[#2DD4BF]/10 shadow-[0_0_70px_rgba(45,212,191,0.16)] lg:min-h-[35rem]"
                  : "border-white/10 bg-white/[0.035] lg:min-h-[31rem]"
              }`}
            >
              {plan.highlighted ? (
                <div className="absolute right-5 top-5 rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 px-3 py-1 text-xs font-medium text-[#99F6E4]">
                  Most selected
                </div>
              ) : null}
              <p className="text-lg font-semibold text-white">{plan.name}</p>
              <div className="mt-7 flex flex-wrap items-end gap-2">
                <span className="brand-display text-4xl font-bold text-white sm:text-5xl">{plan.price}</span>
                {plan.price !== "Custom" ? <span className="pb-2 text-sm text-slate-400">onwards</span> : null}
              </div>
              <p className="mt-5 min-h-16 text-sm leading-7 text-slate-400">{plan.summary}</p>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#top"
                className={`mt-9 inline-flex min-h-12 w-full items-center justify-center rounded-2xl px-5 text-sm font-semibold transition ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE] text-slate-950 shadow-[0_0_34px_rgba(45,212,191,0.2)]"
                    : "border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.07]"
                }`}
              >
                {plan.cta}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

// Final CTA banner that closes the page with a direct build request prompt.
function FinalCtaSection() {
  return (
    <MotionSection className="px-4 py-20 sm:px-6 lg:px-8">
      {/* Final conversion banner with layered light and a direct CTA. */}
      <motion.div
        variants={fadeUp}
        className="glass-panel relative mx-auto max-w-7xl overflow-hidden rounded-2xl px-6 py-14 text-center sm:px-10 lg:py-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.2),transparent_38%),linear-gradient(90deg,rgba(45,212,191,0.08),rgba(226,232,240,0.06),rgba(34,211,238,0.08))]" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase text-[#2DD4BF]">Launch With Aeviq</p>
          <h2 className="brand-display text-balance mt-5 text-3xl font-bold text-white sm:text-5xl">
            Give your business a digital system that looks premium and works all day.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-300 sm:text-lg">
            Start with a focused website, bot, or dashboard, then scale into a complete AI-enabled operating layer.
          </p>
          <div className="mt-9">
            <PrimaryButton href="#pricing">Request A Build</PrimaryButton>
          </div>
        </div>
      </motion.div>
    </MotionSection>
  );
}

// Minimal footer with the real Aeviq logo and lightweight utility links.
function Footer() {
  return (
    <footer className="border-t border-white/8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Minimal footer for brand closure and fast navigation. */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="flex items-center" aria-label="Aeviq home">
          <BrandLogo size="footer" />
        </a>
        <div className="flex flex-wrap gap-5">
          {["Services", "Process", "Pricing", "Contact"].map((item) => (
            <a key={item} href={item === "Contact" ? "#top" : `#${item.toLowerCase()}`} className="transition hover:text-slate-200">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// Page assembly keeps section order easy to edit from one place.
export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#020617]">
      <Navbar />
      <HeroSection />
      <LogosStrip />
      <ServicesSection />
      <AboutSection />
      <StatsSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
