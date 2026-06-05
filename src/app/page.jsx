"use client";

import { useEffect, useState } from "react";
import {
  Radio,
  Play,
  Shield,
  Zap,
  Wallet,
  Gavel,
  Sparkles,
  ArrowRight,
  Users,
  Lock,
  CheckCircle2,
  ChevronDown,
  Star,
  Quote,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingNav, MarketingFooter } from "@/components/marketing-chrome";
import { Sparkline } from "@/components/data-viz";
import Link from "next/link";
export default Landing;
function useCounter(target, ms = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      setV(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}
function LiveMetric({ label, value, suffix = "", prefix = "" }) {
  const v = useCounter(value);
  return (
    <div className="rounded-2xl border border-border bg-card/50 p-4 backdrop-blur">
      <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
        {label}
      </p>
      <p className="mt-2 font-display text-2xl md:text-3xl font-semibold tabular-nums">
        {prefix}
        {v.toLocaleString()}
        {suffix}
      </p>
    </div>
  );
}
const brands = [
  "Nestlé",
  "Unilever",
  "P&G",
  "Samsung",
  "LG",
  "Adidas",
  "Nike",
  "Daraz",
  "Telenor",
  "HBL",
];
function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MarketingNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[1100px] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs backdrop-blur">
              <span className="live-dot" />
              <span className="text-muted-foreground">
                Live now — 24 containers under auction
              </span>
              <ArrowRight className="h-3 w-3" />
            </div>
            <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
              Pakistan's Premium <br />
              <span className="text-gradient-gold">Live Auction</span> Commerce
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Bid on imported containers, branded leftovers, and exclusive
              inventory in real time. Fintech-grade wallet, sub-second bid
              throughput, instant payouts.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/signup">
                <Button variant="gold" size="xl">
                  <Gavel className="h-4 w-4" />
                  Start Bidding
                </Button>
              </Link>
              <a href="#auctions">
                <Button variant="glass" size="xl">
                  <Play className="h-4 w-4" />
                  Watch Live Auctions
                </Button>
              </a>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              No credit card · 5-minute KYC · ₨ 0 platform fee for first 30 days
            </p>
          </div>

          {/* Live metrics */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-3">
            <LiveMetric label="Active auctions" value={247} />
            <LiveMetric label="Live viewers" value={18432} />
            <LiveMetric label="Bids today" value={94521} />
            <LiveMetric label="Revenue (24h)" value={42800000} prefix="₨" />
            <LiveMetric label="Active sellers" value={1284} />
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-border bg-surface/30 py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
            Trusted by importers, brands & resellers across Pakistan
          </p>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex gap-12 animate-marquee w-max">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={i}
                  className="font-display text-xl text-muted-foreground/70 whitespace-nowrap"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE AUCTIONS PREVIEW */}
      <section id="auctions" className="py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Live now
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">
                Featured auctions
              </h2>
            </div>
            <Link href="/auctions">
              <Button variant="ghost">
                View all <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "40ft Container · Branded Electronics",
                price: 2480000,
                bids: 142,
                viewers: 1842,
                ends: "12:34",
                hot: true,
                sparkline: [12, 18, 15, 24, 30, 28, 42, 56, 68, 75],
              },
              {
                title: "Fashion Leftovers · Premium Mix",
                price: 380000,
                bids: 89,
                viewers: 642,
                ends: "04:21",
                hot: true,
                sparkline: [10, 12, 18, 22, 20, 28, 34, 40, 38, 52],
              },
              {
                title: "Mobile Accessories · Wholesale Lot",
                price: 145000,
                bids: 56,
                viewers: 318,
                ends: "28:09",
                sparkline: [8, 10, 9, 14, 18, 16, 22, 28, 26, 34],
              },
            ].map((a, i) => (
              <article
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated transition hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-muted to-surface">
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-background/90 px-2 py-1 backdrop-blur">
                    <span className="live-dot" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                  {a.hot && (
                    <div className="absolute right-3 top-3 rounded-md bg-gold px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
                      🔥 Hot
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 rounded-md bg-background/90 px-2 py-1 text-[11px] font-mono backdrop-blur">
                    <span className="text-muted-foreground">Ends in </span>
                    <span className="font-semibold">{a.ends}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold leading-snug">
                    {a.title}
                  </h3>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Current bid
                      </p>
                      <p className="font-display text-xl font-semibold tabular-nums">
                        ₨ {a.price.toLocaleString()}
                      </p>
                    </div>
                    <Sparkline data={a.sparkline} className="w-24" />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Gavel className="h-3 w-3" />
                        {a.bids}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {a.viewers.toLocaleString()}
                      </span>
                    </div>
                    <Button size="sm" variant="gold">
                      Bid now
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-y border-border bg-surface/30 py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              How it works
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Bid, win, deliver — in minutes
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                icon: Wallet,
                h: "01. Fund wallet",
                p: "Deposit refundable bidding tokens via Easypaisa, JazzCash, or bank.",
              },
              {
                icon: Radio,
                h: "02. Join live",
                p: "Tune into live container reveals with real-time multi-camera streams.",
              },
              {
                icon: Gavel,
                h: "03. Place bids",
                p: "Sub-100ms bid throughput. See your position update instantly.",
              },
              {
                icon: CheckCircle2,
                h: "04. Win & ship",
                p: "Auto-invoicing, escrow release, nationwide delivery in 48–72h.",
              },
            ].map((s) => (
              <div
                key={s.h}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold mb-4">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{s.h}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {s.p}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section id="sellers" className="py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              For sellers
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              A Shopify-grade console for live commerce
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Stream from your warehouse, manage inventory, run timed auctions,
              and watch the revenue ticker move in real time. Built for
              importers and brands operating at scale.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Multi-camera live stream engine",
                "Real-time inventory & bid analytics",
                "Same-day payouts to local bank accounts",
                "Fraud detection & dispute resolution",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-success" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link href="/seller">
                <Button variant="hero" size="lg">
                  Open seller console <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-gold/20 to-transparent blur-3xl rounded-3xl" />
            <div className="relative rounded-2xl border border-border bg-card shadow-elevated p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Today's revenue
                  </p>
                  <p className="font-display text-3xl font-semibold tabular-nums">
                    ₨ 4,820,500
                  </p>
                </div>
                <span className="rounded-md bg-success/15 px-2 py-1 text-xs font-mono font-medium text-success">
                  +28.4%
                </span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 h-32">
                {Array.from({
                  length: 24,
                }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-t bg-gradient-to-t from-gold/20 to-gold"
                    style={{
                      height: `${30 + Math.sin(i / 2).toFixed(2) * 30 + i * 2}%`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  {
                    l: "Orders",
                    v: "342",
                  },
                  {
                    l: "AOV",
                    v: "₨ 14k",
                  },
                  {
                    l: "Conv.",
                    v: "12.4%",
                  },
                ].map((x) => (
                  <div
                    key={x.l}
                    className="rounded-lg border border-border p-3"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {x.l}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">
                      {x.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section
        id="security"
        className="border-y border-border bg-surface/30 py-24"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Security & trust
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Fintech-grade security at every layer
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                i: Lock,
                h: "End-to-end encryption",
                p: "TLS 1.3, AES-256 at rest.",
              },
              {
                i: Shield,
                h: "Anti-fraud engine",
                p: "Real-time bid pattern analysis.",
              },
              {
                i: Zap,
                h: "Bid throttling",
                p: "Per-user rate limits & WebSocket auth.",
              },
              {
                i: Globe2,
                h: "99.99% uptime",
                p: "Multi-region failover.",
              },
            ].map((s) => (
              <div
                key={s.h}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <s.i className="h-5 w-5 text-gold" />
                <h3 className="mt-3 font-semibold">{s.h}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-12">
            Loved by Pakistan's resellers
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "Bilal A.",
                r: "Importer · Karachi",
                q: "Sold three 40ft containers in one livestream. The bid throughput is unreal — zero lag, zero disputes.",
              },
              {
                n: "Sana M.",
                r: "Boutique owner · Lahore",
                q: "Won my first branded mixed lot at 40% below wholesale. Payouts hit my bank within hours.",
              },
              {
                n: "Hassan R.",
                r: "Reseller · Faisalabad",
                q: "Wallet refunds are instant. Customer support actually replies. This is what we needed for years.",
              },
            ].map((t) => (
              <div
                key={t.n}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <Quote className="h-5 w-5 text-gold" />
                <p className="mt-3 text-sm leading-relaxed">{t.q}</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold to-orange-400 text-xs font-bold text-gold-foreground">
                    {t.n[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.n}</p>
                    <p className="text-xs text-muted-foreground">{t.r}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-border bg-surface/30 py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-12">
            Frequently asked
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "What is a bidding token?",
                a: "A refundable deposit that secures your bids. Unused balance is refundable anytime — typically within 24 hours.",
              },
              {
                q: "How is payment processed?",
                a: "We support Easypaisa, JazzCash, and direct bank transfer. All funds are held in escrow until delivery.",
              },
              {
                q: "What happens if I'm outbid?",
                a: "Your reserved funds are immediately released back to your wallet. No fees, no delays.",
              },
              {
                q: "Do you ship nationwide?",
                a: "Yes — same-day dispatch from Karachi, Lahore, Islamabad. Delivery in 48–72 hours across Pakistan.",
              },
              {
                q: "Is this compliant with SBP regulations?",
                a: "Yes. We operate under State Bank of Pakistan's PSO/PSP framework with full KYC and AML controls.",
              },
            ].map((f, i) => (
              <details
                key={i}
                className="group rounded-xl border border-border bg-card px-5 py-4"
              >
                <summary className="flex cursor-pointer items-center justify-between font-medium list-none">
                  {f.q}
                  <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-gold/5 p-10 md:p-14 text-center shadow-elevated">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-[600px] rounded-full bg-gold/20 blur-3xl" />
            <Sparkles className="relative mx-auto h-6 w-6 text-gold" />
            <h2 className="relative mt-4 font-display text-3xl md:text-5xl font-semibold">
              Ready to win your first auction?
            </h2>
            <p className="relative mt-3 text-muted-foreground max-w-xl mx-auto">
              Create an account in under 2 minutes. Bid live tonight at 9PM PKT.
            </p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/signup">
                <Button variant="gold" size="xl">
                  Create account
                </Button>
              </Link>
              <Link href="/auctions">
                <Button variant="glass" size="xl">
                  Browse auctions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
