"use client";
import Link from "next/link";
import { Radio, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
export function MarketingNav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">L</div>
          <span className="font-display text-lg font-semibold">LiveShopping</span>
          <span className="hidden sm:inline ml-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">PK</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#auctions" className="hover:text-foreground transition">Live Auctions</a>
          <a href="#how" className="hover:text-foreground transition">How it works</a>
          <a href="#sellers" className="hover:text-foreground transition">For sellers</a>
          <a href="#security" className="hover:text-foreground transition">Security</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
          <Link href="/signup"><Button variant="gold" size="sm"><Radio className="h-3.5 w-3.5" />Start Bidding</Button></Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
          <a href="#auctions" className="block text-sm">Live Auctions</a>
          <a href="#how" className="block text-sm">How it works</a>
          <a href="#sellers" className="block text-sm">For sellers</a>
          <a href="#security" className="block text-sm">Security</a>
          <a href="#faq" className="block text-sm">FAQ</a>
          <div className="flex gap-2 pt-2">
            <Link href="/login" className="flex-1"><Button variant="outline" size="sm" className="w-full">Sign in</Button></Link>
            <Link href="/signup" className="flex-1"><Button variant="gold" size="sm" className="w-full">Start Bidding</Button></Link>
          </div>
        </div>}
    </header>;
}
export function MarketingFooter() {
  return <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">L</div>
              <span className="font-display text-lg font-semibold">LiveShopping</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">Pakistan's premium live-streaming auction marketplace. Built for speed, secured for scale.</p>
            <div className="mt-4 flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="rounded-md border border-border px-2 py-1">SBP Compliant</span>
              <span className="rounded-md border border-border px-2 py-1">PCI DSS</span>
              <span className="rounded-md border border-border px-2 py-1">ISO 27001</span>
            </div>
          </div>
          {[{
          h: "Platform",
          l: ["Live Auctions", "Become a Seller", "Wallet", "Mobile App"]
        }, {
          h: "Company",
          l: ["About", "Careers", "Press", "Contact"]
        }, {
          h: "Legal",
          l: ["Terms", "Privacy", "Refund Policy", "Compliance"]
        }].map(c => <div key={c.h}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{c.h}</p>
              <ul className="space-y-2 text-sm">
                {c.l.map(i => <li key={i}><a href="#" className="text-muted-foreground hover:text-foreground transition">{i}</a></li>)}
              </ul>
            </div>)}
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© 2026 LiveShopping Pakistan (Pvt.) Ltd. All rights reserved.</p>
          <p className="font-mono">v4.2.0 · status <span className="text-success">● operational</span></p>
        </div>
      </div>
    </footer>;
}