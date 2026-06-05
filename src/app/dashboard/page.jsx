
import { AppShell } from "@/components/app-shell";
import { StatCard, AreaChart, Bars } from "@/components/data-viz";
import { Wallet, Gavel, Trophy, Clock, Coins, TrendingUp, Radio, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default Dashboard;
function Dashboard() {
  return <AppShell subtitle="Overview" title="Welcome back, Ahmed" actions={<>
          <Button variant="outline" size="sm"><Wallet className="h-4 w-4" />Top up</Button>
          <Link href="/auctions"><Button variant="gold" size="sm"><Radio className="h-4 w-4" />Join live</Button></Link>
        </>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Wallet balance" value="₨ 124,500" delta="+12.4%" sub="vs last week" icon={<Wallet className="h-5 w-5" />} />
        <StatCard label="Refundable tokens" value="₨ 50,000" delta="Locked" deltaTone="neutral" icon={<Coins className="h-5 w-5" />} />
        <StatCard label="Won auctions" value="14" delta="+3" sub="this month" icon={<Trophy className="h-5 w-5" />} />
        <StatCard label="Active bids" value="7" delta="2 leading" deltaTone="up" icon={<Gavel className="h-5 w-5" />} />
        <StatCard label="Pending payments" value="₨ 18,400" delta="2 invoices" deltaTone="neutral" icon={<Clock className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Bid activity</p>
              <p className="font-display text-2xl font-semibold mt-1">94,521 <span className="text-sm text-muted-foreground font-sans">bids · last 7 days</span></p>
            </div>
            <span className="rounded-md bg-success/15 px-2 py-1 text-xs font-mono text-success flex items-center gap-1"><TrendingUp className="h-3 w-3" />+28.4%</span>
          </div>
          <AreaChart data={[20, 35, 28, 48, 42, 60, 75, 68, 84, 92, 88, 110]} />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Wallet analytics</p>
          <p className="font-display text-2xl font-semibold mt-1">₨ 482,500</p>
          <p className="text-xs text-muted-foreground">total volume · 30d</p>
          <div className="mt-4">
            <Bars data={[20, 35, 28, 48, 42, 60, 75, 68, 84, 60, 72, 88]} height={120} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="font-display font-semibold">Active bids</h3>
            <Link href="/bids" className="text-xs text-gold hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></Link>
          </div>
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr><th className="text-left p-4">Auction</th><th className="text-left p-4">Your bid</th><th className="text-left p-4">Highest</th><th className="text-left p-4">Status</th><th className="text-left p-4">Ends</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[{
              a: "40ft · Branded Electronics",
              b: 2400000,
              h: 2480000,
              s: "outbid",
              e: "12:34"
            }, {
              a: "Premium Fashion Mix",
              b: 380000,
              h: 380000,
              s: "leading",
              e: "04:21"
            }, {
              a: "Mobile Accessories Lot",
              b: 145000,
              h: 145000,
              s: "leading",
              e: "28:09"
            }, {
              a: "Imported Cosmetics",
              b: 92000,
              h: 98500,
              s: "outbid",
              e: "01:14"
            }].map((r, i) => <tr key={i} className="hover:bg-muted/30">
                  <td className="p-4 font-medium">{r.a}</td>
                  <td className="p-4 font-mono">₨ {r.b.toLocaleString()}</td>
                  <td className="p-4 font-mono">₨ {r.h.toLocaleString()}</td>
                  <td className="p-4">
                    {r.s === "leading" ? <span className="rounded-md bg-success/15 px-2 py-0.5 text-xs font-medium text-success">Leading</span> : <span className="rounded-md bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">Outbid</span>}
                  </td>
                  <td className="p-4 font-mono text-xs">{r.e}</td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-display font-semibold">Recent activity</h3>
          <div className="mt-4 space-y-4">
            {[{
            t: "Won auction · Mobile Accessories",
            time: "2m ago",
            tone: "success"
          }, {
            t: "Bid placed · Fashion Mix",
            time: "8m ago",
            tone: "gold"
          }, {
            t: "Outbid · Container #2480",
            time: "14m ago",
            tone: "destructive"
          }, {
            t: "Wallet credited · ₨ 25,000",
            time: "1h ago",
            tone: "success"
          }, {
            t: "Payment confirmed · INV-4821",
            time: "3h ago",
            tone: "neutral"
          }].map((a, i) => <div key={i} className="flex gap-3">
                <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${a.tone === "success" ? "bg-success" : a.tone === "gold" ? "bg-gold" : a.tone === "destructive" ? "bg-destructive" : "bg-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="text-sm leading-snug">{a.t}</p>
                  <p className="text-[11px] text-muted-foreground">{a.time}</p>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </AppShell>;
}