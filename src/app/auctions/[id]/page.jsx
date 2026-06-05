"use client";

import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Heart, Share2, Users, Gavel, Send, Maximize2, Volume2, ShieldCheck, Trophy, TrendingUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
export default AuctionLive;
function AuctionLive() {
  const {
    id
  } = Route.useParams();
  const [price, setPrice] = useState(2480000);
  const [time, setTime] = useState(754);
  const [bids, setBids] = useState([{
    user: "bilal_k",
    amount: 2480000,
    time: "now"
  }, {
    user: "fashion_pk",
    amount: 2460000,
    time: "2s"
  }, {
    user: "ahmed_k",
    amount: 2440000,
    time: "5s",
    you: true
  }, {
    user: "sana_m",
    amount: 2420000,
    time: "9s"
  }, {
    user: "imran_r",
    amount: 2400000,
    time: "14s"
  }]);
  const [comments, setComments] = useState([{
    user: "noor",
    text: "is this brand new stock? 👀"
  }, {
    user: "wholesale_lhr",
    text: "how many units total?"
  }, {
    user: "kashif",
    text: "FREE shipping to KHI?"
  }]);
  const [bidAmount, setBidAmount] = useState(2500000);
  const [flash, setFlash] = useState(false);
  const tickerRef = useRef(null);

  // Simulate live bids
  useEffect(() => {
    const i = setInterval(() => {
      const users = ["bilal_k", "fashion_pk", "sana_m", "noor", "wholesale_lhr"];
      const bump = Math.random() > 0.7 ? 40000 : 20000;
      setPrice(p => {
        const np = p + bump;
        setBids(b => [{
          user: users[Math.floor(Math.random() * users.length)],
          amount: np,
          time: "now"
        }, ...b.slice(0, 30)]);
        setBidAmount(np + 20000);
        setFlash(true);
        setTimeout(() => setFlash(false), 400);
        return np;
      });
    }, 4500);
    return () => clearInterval(i);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setTime(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");
  return <AppShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] pb-32 lg:pb-24">
        {/* Stream + info */}
        <div className="space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-gold/20 backdrop-blur animate-pulse">
                  <Sparkles className="h-7 w-7 text-gold" />
                </div>
                <p className="mt-3 font-display text-white/90">Live stream · 1080p</p>
                <p className="text-xs text-white/50">Multi-camera · auto-bitrate</p>
              </div>
            </div>
            {/* Stream overlay */}
            <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-black/60 px-2 py-1 backdrop-blur">
              <span className="live-dot" />
              <span className="text-[10px] font-bold uppercase text-white">Live</span>
              <span className="text-[10px] text-white/70 font-mono">· 1,842 watching</span>
            </div>
            <div className="absolute right-3 top-3 flex gap-1">
              <Button variant="glass" size="icon" className="h-8 w-8"><Volume2 className="h-3.5 w-3.5" /></Button>
              <Button variant="glass" size="icon" className="h-8 w-8"><Maximize2 className="h-3.5 w-3.5" /></Button>
            </div>
            <div className="absolute left-3 bottom-3 flex items-center gap-2 rounded-md bg-black/60 px-2 py-1 backdrop-blur">
              <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-gold to-orange-400 text-[10px] font-bold text-gold-foreground">RC</div>
              <span className="text-xs text-white font-medium">RawCargo PK</span>
              <ShieldCheck className="h-3 w-3 text-gold" />
            </div>
          </div>

          {/* Product info */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Auction #{id}</p>
                <h1 className="mt-1 font-display text-2xl font-semibold">40ft Container · Branded Electronics</h1>
                <p className="mt-2 text-sm text-muted-foreground">Mixed lot · ~480 units · Samsung, LG, Sony. Verified inventory.</p>
              </div>
              <div className="flex gap-1.5">
                <Button variant="outline" size="icon"><Heart className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              <Metric label="Current bid" value={`₨ ${price.toLocaleString()}`} highlight={flash} />
              <Metric label="Time left" value={<span className="font-mono">{mm}:{ss}</span>} pulse />
              <Metric label="Inventory" value="≈ 480 units" />
              <Metric label="Top bidder" value="@bilal_k" />
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {Array.from({
              length: 4
            }).map((_, i) => <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-muted to-surface border border-border" />)}
            </div>
          </div>
        </div>

        {/* Right column: bid feed + comments */}
        <div className="space-y-4">
          {/* Leaderboard */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold flex items-center gap-2"><Trophy className="h-4 w-4 text-gold" />Top bidders</h3>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Live</span>
            </div>
            <div className="space-y-2">
              {[{
              u: "bilal_k",
              a: 2480000,
              p: 1
            }, {
              u: "fashion_pk",
              a: 2460000,
              p: 2
            }, {
              u: "ahmed_k",
              a: 2440000,
              p: 3,
              you: true
            }].map(l => <div key={l.u} className={cn("flex items-center justify-between rounded-lg px-3 py-2", l.you ? "bg-gold/10 border border-gold/30" : "bg-muted/40")}>
                  <div className="flex items-center gap-2">
                    <span className={cn("grid h-6 w-6 place-items-center rounded-md text-[11px] font-bold", l.p === 1 ? "bg-gold text-gold-foreground" : "bg-card border border-border")}>{l.p}</span>
                    <span className="text-sm font-medium">@{l.u}{l.you && <span className="ml-1 text-[10px] text-gold">(you)</span>}</span>
                  </div>
                  <span className="font-mono text-sm">₨ {l.a.toLocaleString()}</span>
                </div>)}
            </div>
          </div>

          {/* Bid feed */}
          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-display font-semibold flex items-center gap-2"><Gavel className="h-4 w-4 text-gold" />Live bids</h3>
              <span className="rounded-md bg-success/15 px-2 py-0.5 text-[10px] font-mono text-success flex items-center gap-1"><TrendingUp className="h-3 w-3" />+{bids.length}</span>
            </div>
            <div ref={tickerRef} className="max-h-72 overflow-y-auto scrollbar-thin p-3 space-y-1.5">
              {bids.map((b, i) => <div key={i} className={cn("flex items-center justify-between rounded-md px-3 py-2 text-sm transition", i === 0 && "bg-gold/10 animate-fade-up")}>
                  <span className={cn("font-medium", b.you && "text-gold")}>@{b.user}{b.you && " (you)"}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono tabular-nums">₨ {b.amount.toLocaleString()}</span>
                    <span className="text-[10px] text-muted-foreground w-8 text-right">{b.time}</span>
                  </div>
                </div>)}
            </div>
          </div>

          {/* Comments */}
          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-display font-semibold flex items-center gap-2"><Users className="h-4 w-4 text-gold" />Live chat</h3>
            </div>
            <div className="max-h-48 overflow-y-auto scrollbar-thin p-3 space-y-2">
              {comments.map((c, i) => <div key={i} className="text-sm"><span className="font-semibold text-gold">@{c.user}</span> <span className="text-muted-foreground">{c.text}</span></div>)}
            </div>
            <form onSubmit={e => {
            e.preventDefault();
            const f = e.currentTarget;
            const t = f.elements.namedItem("c").value;
            if (t) {
              setComments([...comments, {
                user: "you",
                text: t
              }]);
              f.reset();
            }
          }} className="flex gap-2 border-t border-border p-3">
              <input name="c" placeholder="Send a message…" className="flex-1 h-9 rounded-md border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
              <Button type="submit" variant="gold" size="icon"><Send className="h-4 w-4" /></Button>
            </form>
          </div>
        </div>
      </div>

      {/* Sticky bid bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl lg:left-64">
        <div className="mx-auto max-w-5xl px-4 lg:px-8 py-3 flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex items-center gap-5 text-xs">
            <div><p className="text-muted-foreground">Wallet</p><p className="font-mono font-semibold">₨ 124,500</p></div>
            <div><p className="text-muted-foreground">Required deposit</p><p className="font-mono font-semibold">₨ 50,000</p></div>
            <div><p className="text-muted-foreground">Min increment</p><p className="font-mono font-semibold">+ ₨ 20,000</p></div>
          </div>
          <div className="flex flex-1 items-center gap-2 md:justify-end">
            <input type="number" value={bidAmount} onChange={e => setBidAmount(Number(e.target.value))} className="h-12 w-40 rounded-lg border border-border bg-surface px-3 font-mono text-base focus:outline-none focus:ring-2 focus:ring-gold/40" />
            <Button variant="gold" size="xl" className="flex-1 md:flex-none animate-pulse-glow" onClick={() => {
            setPrice(bidAmount);
            setBids(b => [{
              user: "ahmed_k",
              amount: bidAmount,
              time: "now",
              you: true
            }, ...b]);
            setBidAmount(bidAmount + 20000);
            setFlash(true);
            setTimeout(() => setFlash(false), 400);
          }}>
              <Gavel className="h-5 w-5" /> Place bid · ₨ {bidAmount.toLocaleString()}
            </Button>
          </div>
        </div>
      </div>
    </AppShell>;
}
function Metric({
  label,
  value,
  highlight,
  pulse
}) {
  return <div className={cn("rounded-xl border p-3 transition", highlight ? "border-gold bg-gold/10 shadow-glow-gold" : "border-border bg-muted/30", pulse && "animate-pulse-glow")}>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-lg font-semibold tabular-nums">{value}</p>
    </div>;
}