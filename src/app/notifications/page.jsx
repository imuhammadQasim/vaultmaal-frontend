"use client";

import { AppShell } from "@/components/app-shell";
import { Trophy, Gavel, Wallet, CheckCircle2, Radio, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";
export default NotificationsPage;
const all = [{
  i: Trophy,
  t: "You won the auction!",
  d: "Mobile Accessories Lot · ₨ 145,000",
  time: "2m ago",
  unread: true,
  type: "won"
}, {
  i: Gavel,
  t: "Outbid alert",
  d: "Container #2480 · @bilal_k bid ₨ 2,500,000",
  time: "8m ago",
  unread: true,
  type: "outbid"
}, {
  i: Wallet,
  t: "Wallet credited",
  d: "+ ₨ 25,000 via Easypaisa",
  time: "14m ago",
  unread: true,
  type: "wallet"
}, {
  i: CheckCircle2,
  t: "Payment confirmed",
  d: "INV-4821 · ₨ 380,000",
  time: "1h ago",
  unread: false,
  type: "payment"
}, {
  i: Radio,
  t: "Live auction started",
  d: "RawCargo PK is live now",
  time: "3h ago",
  unread: false,
  type: "live"
}, {
  i: RotateCcw,
  t: "Refund processed",
  d: "₨ 80,000 returned to wallet",
  time: "1d ago",
  unread: false,
  type: "refund"
}];
function NotificationsPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? all : filter === "unread" ? all.filter(n => n.unread) : all.filter(n => n.type === filter);
  return <AppShell subtitle="Inbox" title="Notifications" actions={<Button variant="outline" size="sm">Mark all read</Button>}>
      <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-none">
        {[{
        k: "all",
        l: "All"
      }, {
        k: "unread",
        l: "Unread"
      }, {
        k: "won",
        l: "Auctions won"
      }, {
        k: "outbid",
        l: "Outbid"
      }, {
        k: "wallet",
        l: "Wallet"
      }, {
        k: "payment",
        l: "Payments"
      }].map(f => <button key={f.k} onClick={() => setFilter(f.k)} className={cn("rounded-full border px-3 py-1.5 text-xs whitespace-nowrap", filter === f.k ? "border-gold bg-gold/10 text-gold" : "border-border")}>
            {f.l}
          </button>)}
      </div>
      <div className="rounded-2xl border border-border bg-card divide-y divide-border">
        {filtered.map((n, i) => <div key={i} className={cn("flex gap-4 p-4 hover:bg-muted/30 transition", n.unread && "bg-gold/[0.03]")}>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-gold shrink-0"><n.i className="h-4 w-4" /></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{n.t}</p>
                {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{n.d}</p>
            </div>
            <span className="text-[11px] text-muted-foreground shrink-0">{n.time}</span>
          </div>)}
      </div>
    </AppShell>;
}