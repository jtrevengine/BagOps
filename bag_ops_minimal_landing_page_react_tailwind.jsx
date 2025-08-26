import React from "react";
import { ArrowRight, CheckCircle2, Zap, Shield, Layers, LineChart, Clock, Sparkles, PlayCircle, Calendar, ChevronRight } from "lucide-react";

// NOTE: This file is a single-file React landing page.
// Styling uses Tailwind classes (no extra setup shown here).
// Replace the FORM action placeholders with your actual links (e.g., GHL form URL or Calendly link).
// You can also embed a GHL form/Calendly iframe in the <section id="apply"> block.

const accent = "#00F37A"; // money green

const Feature = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="group rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/7 transition-colors">
    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: "#0B1F16" }}>
      <Icon className="h-5 w-5" color={accent} />
    </div>
    <h3 className="text-white text-base font-semibold tracking-tight">{title}</h3>
    <p className="text-white/70 text-sm leading-relaxed mt-1">{desc}</p>
  </div>
);

const Step = ({ n, title, desc }: { n: string; title: string; desc: string }) => (
  <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
    <div className="flex items-center gap-3 mb-2">
      <div className="h-8 w-8 rounded-full flex items-center justify-center text-black font-bold" style={{ backgroundColor: accent }}>
        {n}
      </div>
      <h4 className="text-white font-semibold tracking-tight">{title}</h4>
    </div>
    <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Check = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 className="mt-0.5 h-5 w-5" color={accent} />
    <span className="text-white/80 leading-relaxed">{children}</span>
  </li>
);

export default function BagOpsLanding() {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg" style={{ background: accent }} />
            <span className="font-semibold tracking-tight">BagOps</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a href="#offer" className="hover:text-white">Offer</a>
            <a href="#how" className="hover:text-white">How it Works</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#apply" className="hover:text-white">Apply</a>
          </nav>
          <a href="#apply" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
            Get Started <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          background: `radial-gradient(800px 400px at 50% -10%, ${accent}, transparent 60%)`
        }} />
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 md:pt-24 md:pb-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              Make your ads <span style={{ color: accent }}>self‑fund</span> your growth.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/70 max-w-2xl">
              We install your <strong className="text-white">Revenue OS</strong>: a modern CRM + automation stack and a money model that de‑risks ad spend by turning low‑ticket front‑ends into high‑ticket clients.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#apply" className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-black" style={{ background: accent }}>
                Build My Revenue OS <ChevronRight className="h-4 w-4" />
              </a>
              <a href="#how" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium hover:bg-white/10">
                See How It Works <PlayCircle className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-6 text-xs text-white/50">
              For online fitness & wellness coaches with programs, paid communities, and audiences.
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section id="offer" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-4">
          <Feature icon={Zap} title="Speed‑to‑Lead" desc="Instant SMS/email on capture. Book more calls in minutes, not days." />
          <Feature icon={Layers} title="Adaptive Nurture" desc="Cold → warm → hot journeys that adjust based on behavior and intent." />
          <Feature icon={Shield} title="De‑Risked Ad Spend" desc="Front‑end offers offset CAC while automations lift close rates." />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">How the Money Model + CRM stack works</h2>
          <p className="text-white/70 mt-2">A simple, non‑linear system that meets buyers where they are and routes them to the next best step.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Step n="1" title="Capture & Tag" desc="Forms, chat, DM, or checkout → every lead is auto‑tagged by source and routed into your pipeline." />
          <Step n="2" title="Speed‑to‑Lead" desc="Immediate SMS/email with booking link. If no action, trigger a short 2–3 day follow‑up." />
          <Step n="3" title="Self‑Liquidate" desc="Low‑ticket front‑end (challenge/workshop) offsets ad spend and segments buyers by intent." />
          <Step n="4" title="Ascend & Close" desc="Automations push qualified buyers to high‑ticket calls; show‑up reminders and post‑call follow‑up lift close rates." />
          <Step n="5" title="Onboard, Review, Refer" desc="Won deals kick off onboarding; review + referral flow compounds growth without extra spend." />
          <Step n="6" title="Measure & Optimize" desc="Dashboards track source → revenue, stage velocity, and CPA recovery. Iterate weekly." />
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold tracking-tight">What you get</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <Check>CRM pipeline + source tagging installed</Check>
              <Check>Speed‑to‑lead SMS/email in under 60 seconds</Check>
              <Check>Adaptive nurture (cold/warm/dormant paths)</Check>
              <Check>Calendar + show‑up maximizer (24h & 2h reminders)</Check>
              <Check>Low‑ticket front‑end funnel (challenge/workshop)</Check>
              <Check>Post‑call follow‑up and reactivation sequences</Check>
              <Check>Review + referral engine</Check>
              <Check>KPI dashboard: CAC, LTV, pipeline velocity</Check>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6">
            <h3 className="text-xl font-semibold tracking-tight">Why it works</h3>
            <p className="text-white/70 text-sm mt-3">
              Most coaches run linear funnels that assume every buyer behaves the same. We install a non‑linear Revenue OS that de‑risks paid media, captures every lead, and adapts their journey automatically.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="text-2xl font-semibold" style={{ color: accent }}>+38%</div>
                <div className="text-white/60">Contact rate</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="text-2xl font-semibold" style={{ color: accent }}>-27%</div>
                <div className="text-white/60">No‑shows</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="text-2xl font-semibold" style={{ color: accent }}>+19%</div>
                <div className="text-white/60">Close rate</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="text-2xl font-semibold" style={{ color: accent }}>≤30d</div>
                <div className="text-white/60">Payback window</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Simple pricing</h2>
          <p className="text-white/70 mt-2">Start with the setup, add ongoing optimization when you’re ready.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col">
            <h3 className="font-semibold">Starter</h3>
            <div className="mt-1 text-sm text-white/60">Core CRM + automations</div>
            <div className="mt-4 text-3xl font-semibold">$2,500</div>
            <ul className="mt-4 space-y-2 text-sm flex-1">
              <Check>Pipeline + tagging</Check>
              <Check>Speed‑to‑lead + reminders</Check>
              <Check>Basic nurture paths</Check>
              <Check>Review engine</Check>
            </ul>
            <a href="#apply" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium text-black" style={{ background: accent }}>
              Get Starter <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 flex flex-col ring-2" style={{ ringColor: accent }}>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-black font-semibold px-2 py-1 rounded-md self-start" style={{ background: accent }}>Most Popular</div>
            <h3 className="mt-3 font-semibold">Core</h3>
            <div className="mt-1 text-sm text-white/60">Everything in Starter + optimization</div>
            <div className="mt-4 text-3xl font-semibold">$2,500</div>
            <div className="text-sm text-white/60">+ $500 / mo</div>
            <ul className="mt-4 space-y-2 text-sm flex-1">
              <Check>All Starter features</Check>
              <Check>KPI dashboard & weekly iteration</Check>
              <Check>Quarterly funnel tune‑ups</Check>
            </ul>
            <a href="#apply" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium text-black" style={{ background: accent }}>
              Get Core <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col">
            <h3 className="font-semibold">Pro</h3>
            <div className="mt-1 text-sm text-white/60">Adds monthly custom automations</div>
            <div className="mt-4 text-3xl font-semibold">$2,500</div>
            <div className="text-sm text-white/60">+ $1,500 / mo</div>
            <ul className="mt-4 space-y-2 text-sm flex-1">
              <Check>Everything in Core</Check>
              <Check>2 custom automations / month</Check>
              <Check>Priority support</Check>
            </ul>
            <a href="#apply" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium text-black" style={{ background: accent }}>
              Get Pro <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* APPLY / FORM */}
      <section id="apply" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold tracking-tight">Quick fit check</h3>
            <p className="text-white/70 text-sm mt-2">Answer a few questions and we’ll send you a 2‑minute walkthrough tailored to your setup. If it makes sense, you’ll get a link to book a strategy session.</p>
            <form className="mt-6 grid grid-cols-1 gap-3" action="#" onSubmit={(e) => e.preventDefault()}>
              <input className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Name" />
              <input className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Email" type="email" />
              <input className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Instagram handle" />
              <select className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30">
                <option>Audience size</option>
                <option>Under 10k</option>
                <option>10k–40k</option>
                <option>40k–100k</option>
                <option>100k+</option>
              </select>
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-black" style={{ background: accent }}>
                Send My Walkthrough <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-white/50">Prefer a call? <a href="#" className="underline" style={{ color: accent }}>Grab a time</a>.</p>
            </form>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold tracking-tight">FAQ</h3>
            <div className="mt-4 space-y-4 text-sm">
              <details className="group rounded-xl border border-white/10 bg-black/30 p-4">
                <summary className="cursor-pointer list-none font-medium flex items-center justify-between">What platforms do you use?<ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
                <p className="mt-2 text-white/70">We build on GoHighLevel, Zapier/n8n, and your current stack. Everything is documented and portable.</p>
              </details>
              <details className="group rounded-xl border border-white/10 bg-black/30 p-4">
                <summary className="cursor-pointer list-none font-medium flex items-center justify-between">How fast is setup?<ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
                <p className="mt-2 text-white/70">Base install is typically 7–14 days. You’ll have speed‑to‑lead + core nurture live early in the process.</p>
              </details>
              <details className="group rounded-xl border border-white/10 bg-black/30 p-4">
                <summary className="cursor-pointer list-none font-medium flex items-center justify-between">What’s the guarantee?<ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
                <p className="mt-2 text-white/70">If the system doesn’t pay for itself within 30 days of full activation, we work for free until it does.</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-white/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md" style={{ background: accent }} />
            <span>© {new Date().getFullYear()} BagOps</span>
          </div>
          <div className="flex items-center gap-6">
            <a className="hover:text-white" href="#">Privacy</a>
            <a className="hover:text-white" href="#">Terms</a>
            <a className="hover:text-white" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
