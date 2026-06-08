import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  GitBranch,
  Layers,
  Bot,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Users,
  BarChart3,
  Play,
  Shield,
  Workflow,
  Star,
} from "lucide-react";
import flowcraftLogo from "@assets/liftapp_1777076529345.png";

function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <img src={flowcraftLogo} alt="FlowCraft" className={`${h} w-auto select-none`} />
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center">
          <Logo size="md" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <a href="#features" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            Features
          </a>
          <a href="#how-it-works" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            How it works
          </a>
          <a href="#pricing" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/sign-in"
            className="hidden rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            to="/sign-up"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition-all hover:bg-zinc-100"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}


function Hero() {
  return (
    <section className="relative overflow-hidden pb-32 pt-24">
      {/* Background mesh gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute left-[20%] top-[300px] h-[400px] w-[400px] rounded-full bg-fuchsia-600/15 blur-[120px]" />
        <div className="absolute right-[15%] top-[200px] h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[120px]" />
      </div>
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm">
          <span className="flex h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_2px_rgba(167,139,250,0.6)]" />
          <span className="text-xs font-medium text-zinc-300">
            Visual prompt builder · Reusable templates · Local projects
          </span>
          <ArrowRight className="h-3 w-3 text-zinc-500" />
        </div>

        <h1 className="mb-7 text-balance font-extrabold leading-[0.95] tracking-tight text-white text-[clamp(2.5rem,7vw,5.25rem)]">
          Design AI workflows
          <br />
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              visually.
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M2 9C50 4 150 2 298 7"
                stroke="url(#underline)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="underline" x1="0" y1="0" x2="300" y2="0">
                  <stop stopColor="#a78bfa" />
                  <stop offset="1" stopColor="#f0abfc" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-400">
          Drag, drop and connect prompt blocks on a beautiful canvas. Compose structured prompts for
          your favorite AI tool — without writing a single line of glue code.
        </p>

        <div className="mb-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/sign-up"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-b from-violet-500 to-violet-700 px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-violet-600/30 ring-1 ring-inset ring-white/20 transition-all hover:shadow-xl hover:shadow-violet-600/40"
          >
            <span className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <Sparkles className="relative h-4 w-4" />
            <span className="relative">Start building free</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#video"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3.5 text-[15px] font-semibold text-zinc-200 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.05]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch demo
            <span className="text-xs text-zinc-500">· 60s</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80" />
            No credit card required
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80" />
            Free forever plan
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80" />
            Setup in 60 seconds
          </div>
        </div>

        {/* Hero product preview placeholder card */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-violet-600/30 via-fuchsia-600/30 to-blue-600/30 opacity-50 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-white/5 bg-zinc-950/50 px-4 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <div className="ml-3 flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-medium text-zinc-400">flowcraft.app/editor</span>
              </div>
            </div>
            <div id="video" className="relative aspect-video w-full bg-gradient-to-br from-zinc-900 via-violet-950/40 to-zinc-900 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-3 p-8 w-full max-w-3xl opacity-90">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-xl border border-white/10 bg-zinc-900/80 p-4 backdrop-blur shadow-lg">
                    <div className="h-2 w-12 rounded-full bg-violet-500/60 mb-3" />
                    <div className="h-1.5 w-full rounded-full bg-white/10 mb-2" />
                    <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: "60s", label: "Average build time" },
    { value: "12+", label: "Node categories" },
    { value: "Any LLM", label: "Works with" },
    { value: "∞", label: "Projects you can build" },
  ];
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="text-center md:text-left">
              <div className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm text-zinc-500">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: GitBranch,
    title: "Visual node editor",
    description:
      "Drag, drop and connect prompt blocks on an infinite canvas. Build multi-step pipelines as easily as drawing a flowchart.",
    accent: "from-violet-500/20 to-violet-500/0",
    iconColor: "text-violet-300",
    iconBg: "bg-violet-500/15 ring-violet-400/20",
    badge: null,
  },
  {
    icon: Bot,
    title: "LLM-agnostic prompts",
    description:
      "FlowCraft compiles a clean, structured prompt you can paste into ChatGPT, Claude, Cursor or any other AI tool of your choice.",
    accent: "from-fuchsia-500/20 to-fuchsia-500/0",
    iconColor: "text-fuchsia-300",
    iconBg: "bg-fuchsia-500/15 ring-fuchsia-400/20",
    badge: null,
  },
  {
    icon: Layers,
    title: "Reusable templates",
    description:
      "Start from battle-tested templates for landing pages, content pipelines, code review and data extraction workflows.",
    accent: "from-blue-500/20 to-blue-500/0",
    iconColor: "text-blue-300",
    iconBg: "bg-blue-500/15 ring-blue-400/20",
    badge: null,
  },
  {
    icon: Zap,
    title: "Guided auto-run",
    description:
      "Auto-run mode walks you through every node, prompts you for the missing details, then assembles the final prompt for you.",
    accent: "from-amber-500/20 to-amber-500/0",
    iconColor: "text-amber-300",
    iconBg: "bg-amber-500/15 ring-amber-400/20",
    badge: null,
  },
  {
    icon: BarChart3,
    title: "Project dashboard",
    description:
      "Keep every workflow at your fingertips. See the projects you've built, when you last touched them, and jump back in with one click.",
    accent: "from-emerald-500/20 to-emerald-500/0",
    iconColor: "text-emerald-300",
    iconBg: "bg-emerald-500/15 ring-emerald-400/20",
    badge: null,
  },
  {
    icon: Users,
    title: "Team collaboration",
    description:
      "Share workflows and collaborate in real time on the same canvas with role-based access control.",
    accent: "from-rose-500/20 to-rose-500/0",
    iconColor: "text-rose-300",
    iconBg: "bg-rose-500/15 ring-rose-400/20",
    badge: "Coming soon",
  },
];

function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
              Features
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-5xl">
            Everything you need to ship with AI
          </h2>
          <p className="mt-5 text-pretty text-lg text-zinc-400">
            A complete toolkit for designing, testing and deploying AI-powered workflows — without
            touching the underlying APIs.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all hover:border-white/10 hover:from-white/[0.06]"
            >
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${f.accent} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`}
              />
              <div className="relative mb-5 flex items-center gap-3">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${f.iconBg}`}
                >
                  <f.icon className={`h-5 w-5 ${f.iconColor}`} />
                </div>
                {f.badge && (
                  <span className="rounded-full bg-zinc-800 border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                    {f.badge}
                  </span>
                )}
              </div>
              <h3 className="relative mb-2 text-[17px] font-semibold tracking-tight text-white">
                {f.title}
              </h3>
              <p className="relative text-[14.5px] leading-relaxed text-zinc-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    n: "01",
    icon: Workflow,
    title: "Design your flow",
    description:
      "Drag nodes onto the canvas — project type, audience, design style, features and tech stack — then connect them.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "Generate the prompt",
    description:
      "FlowCraft compiles your nodes into a structured, optimized prompt you can preview, copy and version.",
  },
  {
    n: "03",
    icon: Bot,
    title: "Copy & ship",
    description:
      "Copy the generated prompt and paste it into your favorite AI tool — ChatGPT, Claude, Cursor, Replit Agent or anything else.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-y border-white/[0.06] bg-white/[0.015] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-fuchsia-300">
              How it works
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-5xl">
            From idea to a polished prompt in three steps
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent md:block" />
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 p-7 backdrop-blur"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 ring-1 ring-violet-400/20">
                  <s.icon className="h-5 w-5 text-violet-300" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-wider text-zinc-600">
                  {s.n}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-white">{s.title}</h3>
              <p className="text-[14.5px] leading-relaxed text-zinc-400">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mb-6 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <blockquote className="text-balance text-2xl font-medium leading-snug tracking-tight text-zinc-100 md:text-3xl">
          "FlowCraft replaced three internal tools and a wall of prompts in our Notion. The visual
          editor finally makes our AI pipelines feel maintainable."
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 text-sm font-semibold text-white">
            MK
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white">Maya Kapoor</div>
            <div className="text-xs text-zinc-500">Head of Product, Lumen AI</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for individuals exploring AI workflow automation.",
    features: [
      "3 active workflows",
      "100 runs / month",
      "5 node types",
      "Community templates",
      "Email support",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For power users who need more runs, nodes and integrations.",
    features: [
      "Unlimited workflows",
      "5,000 runs / month",
      "All node types",
      "Priority templates",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Pro trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "per month",
    description: "Collaborate with your team and share workflows at scale.",
    features: [
      "Everything in Pro",
      "Unlimited runs",
      "Up to 10 team members",
      "Shared workflow library",
      "Role-based access",
      "Dedicated support",
    ],
    cta: "Coming soon",
    highlighted: false,
    comingSoon: true,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-white/[0.06] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
              Pricing
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-5 text-pretty text-lg text-zinc-400">
            Start for free and upgrade as your needs grow. No hidden fees.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? "border border-violet-500/40 bg-gradient-to-b from-violet-600/10 to-violet-900/[0.04] shadow-2xl shadow-violet-900/30"
                  : "border border-white/[0.08] bg-white/[0.02]"
              }`}
            >
              {plan.highlighted && (
                <>
                  <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/40 to-transparent opacity-50 blur-sm" />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg shadow-violet-600/40">
                      Most popular
                    </span>
                  </div>
                </>
              )}
              <div className="relative mb-6">
                <h3 className="mb-1.5 text-xl font-bold tracking-tight text-white">{plan.name}</h3>
                <p className="mb-5 text-sm text-zinc-400">{plan.description}</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold tracking-tight text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm text-zinc-500">/ {plan.period}</span>
                </div>
              </div>
              <ul className="relative mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                        plan.highlighted ? "text-violet-300" : "text-emerald-400/80"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              {(plan as { comingSoon?: boolean }).comingSoon ? (
                <div className="relative block rounded-xl py-3 text-center text-sm font-semibold border border-white/[0.06] bg-white/[0.01] text-zinc-600 cursor-not-allowed">
                  Coming soon
                </div>
              ) : (
                <Link
                  to="/sign-up"
                  className={`relative block rounded-xl py-3 text-center text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-lg shadow-violet-600/30 ring-1 ring-inset ring-white/20 hover:shadow-xl hover:shadow-violet-600/40"
                      : "border border-white/10 bg-white/[0.02] text-zinc-200 hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  {plan.cta}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-fuchsia-600/15 to-blue-600/20 p-12 text-center md:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 50%, rgb(167 139 250 / 0.4), transparent 50%), radial-gradient(circle at 70% 50%, rgb(244 114 182 / 0.3), transparent 50%)",
            }}
          />
          <div className="relative">
            <Shield className="mx-auto mb-5 h-8 w-8 text-violet-300" />
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to ship your first AI workflow?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-zinc-300">
              Join builders shipping production AI faster than ever. No setup, no credit card.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/sign-up"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 shadow-lg transition-all hover:bg-zinc-100"
              >
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                Explore features
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-zinc-950 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-4">
              <Logo size="md" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              The visual workspace for building AI-powered workflows and prompt pipelines.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Product
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li>
                <a href="#features" className="transition-colors hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-white">
                  How it works
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-white">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Account
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li>
                <Link to="/sign-in" className="transition-colors hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/sign-up" className="transition-colors hover:text-white">
                  Sign up
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-white">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Company
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 sm:flex-row">
          <div className="text-xs text-zinc-600">
            © {new Date().getFullYear()} FlowCraft. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Testimonial />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
