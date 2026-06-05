
import { AppShell } from "@/components/app-shell";
import { StatCard, AreaChart } from "@/components/data-viz";
import { Button } from "@/components/ui/button";
import { Plus, Radio, Package, DollarSign, ShoppingBag, Eye } from "lucide-react";
export default SellerPage;
function SellerPage() {
  return <AppShell subtitle="Business" title="Seller console" actions={<>
        <Button variant="outline" size="sm"><Plus className="h-4 w-4" />Add product</Button>
        <Button variant="gold" size="sm"><Radio className="h-4 w-4" />Go live</Button>
      </>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Revenue (30d)" value="₨ 4.82M" delta="+28.4%" icon={<DollarSign className="h-5 w-5" />} />
        <StatCard label="Orders" value="342" delta="+12" icon={<ShoppingBag className="h-5 w-5" />} />
        <StatCard label="Inventory units" value="14,820" delta="-340" deltaTone="down" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Live viewers" value="1,842" delta="now" deltaTone="neutral" icon={<Eye className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-semibold">Revenue analytics</h3>
            <select className="text-xs bg-transparent border border-border rounded-md px-2 py-1"><option>Last 30 days</option></select>
          </div>
          <AreaChart data={[20, 35, 28, 48, 42, 60, 75, 68, 84, 92, 88, 110, 124, 132]} />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-display font-semibold">Top products</h3>
          <div className="mt-4 space-y-3">
            {[{
            n: "Branded Electronics Mix",
            v: "₨ 1.8M"
          }, {
            n: "Premium Fashion Tier A",
            v: "₨ 924K"
          }, {
            n: "Imported Cosmetics",
            v: "₨ 612K"
          }, {
            n: "Mobile Accessories",
            v: "₨ 480K"
          }].map(p => <div key={p.n} className="flex items-center justify-between text-sm">
                <span className="truncate">{p.n}</span>
                <span className="font-mono text-muted-foreground">{p.v}</span>
              </div>)}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="font-display font-semibold">Active streams</h3>
            <Button size="sm" variant="ghost">Manage</Button>
          </div>
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4 text-left">Stream</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Viewers</th><th className="p-4 text-left">Bids</th><th className="p-4 text-left">Revenue</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[{
              n: "Electronics Container Reveal",
              s: "live",
              v: "1,842",
              b: "284",
              r: "₨ 2.4M"
            }, {
              n: "Friday Fashion Drop",
              s: "scheduled",
              v: "—",
              b: "—",
              r: "—"
            }, {
              n: "Wholesale Mobiles",
              s: "ended",
              v: "942",
              b: "146",
              r: "₨ 480K"
            }].map(r => <tr key={r.n} className="hover:bg-muted/30">
                  <td className="p-4 font-medium">{r.n}</td>
                  <td className="p-4"><span className={`rounded-md px-2 py-0.5 text-xs ${r.s === "live" ? "bg-destructive/15 text-destructive" : r.s === "scheduled" ? "bg-gold/15 text-gold" : "bg-muted text-muted-foreground"}`}>{r.s}</span></td>
                  <td className="p-4 font-mono">{r.v}</td>
                  <td className="p-4 font-mono">{r.b}</td>
                  <td className="p-4 font-mono">{r.r}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-display font-semibold">Payouts</h3>
          <p className="text-xs text-muted-foreground">Next payout in 2 days</p>
          <p className="mt-3 font-display text-2xl font-semibold">₨ 1,284,500</p>
          <div className="mt-4 space-y-2">
            {[{
            d: "May 22",
            a: "₨ 924,000"
          }, {
            d: "May 15",
            a: "₨ 1,120,000"
          }, {
            d: "May 8",
            a: "₨ 880,400"
          }].map(p => <div key={p.d} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{p.d}</span>
                <span className="font-mono">{p.a}</span>
              </div>)}
          </div>
          <Button variant="outline" size="sm" className="mt-4 w-full">View all payouts</Button>
        </div>
      </div>
    </AppShell>;
}