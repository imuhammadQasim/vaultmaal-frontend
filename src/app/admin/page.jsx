
import { AppShell } from "@/components/app-shell";
import { StatCard, AreaChart } from "@/components/data-viz";
import { Button } from "@/components/ui/button";
import { Users, AlertTriangle, ShieldCheck, DollarSign, Search, MoreVertical, Check, X } from "lucide-react";
export default AdminPage;
function AdminPage() {
  return <AppShell subtitle="Enterprise" title="Admin panel" actions={<Button variant="gold" size="sm">Export report</Button>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value="48,290" delta="+1,284" icon={<Users className="h-5 w-5" />} />
        <StatCard label="GMV (30d)" value="₨ 184M" delta="+38.2%" icon={<DollarSign className="h-5 w-5" />} />
        <StatCard label="Open disputes" value="14" delta="3 escalated" deltaTone="down" icon={<AlertTriangle className="h-5 w-5" />} />
        <StatCard label="Fraud blocked" value="284" delta="last 24h" deltaTone="neutral" icon={<ShieldCheck className="h-5 w-5" />} />
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold">Platform GMV</h3>
          <div className="flex gap-1 text-xs">
            {["7d", "30d", "90d", "1y"].map((p, i) => <button key={p} className={`px-2 py-1 rounded ${i === 1 ? "bg-muted" : "text-muted-foreground"}`}>{p}</button>)}
          </div>
        </div>
        <AreaChart data={[30, 45, 38, 58, 52, 70, 85, 78, 94, 102, 98, 120, 134, 142, 138, 152]} height={220} />
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h3 className="font-display font-semibold">Wallet approvals</h3>
            <p className="text-xs text-muted-foreground">12 pending withdrawals</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input placeholder="Search users…" className="h-8 w-56 rounded-md border border-border bg-surface pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-gold/40" />
            </div>
            <Button size="sm" variant="outline">Bulk approve</Button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="p-4 text-left"><input type="checkbox" /></th>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Amount</th>
              <th className="p-4 text-left">Method</th>
              <th className="p-4 text-left">KYC</th>
              <th className="p-4 text-left">Risk score</th>
              <th className="p-4 text-left">Submitted</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[{
            u: "bilal_k",
            a: "₨ 480,000",
            m: "Bank",
            k: "verified",
            r: 12
          }, {
            u: "fashion_pk",
            a: "₨ 124,000",
            m: "Easypaisa",
            k: "verified",
            r: 8
          }, {
            u: "noor",
            a: "₨ 92,000",
            m: "JazzCash",
            k: "pending",
            r: 68
          }, {
            u: "wholesale_lhr",
            a: "₨ 1,820,000",
            m: "Bank",
            k: "verified",
            r: 24
          }, {
            u: "imran_r",
            a: "₨ 42,000",
            m: "Easypaisa",
            k: "verified",
            r: 4
          }].map((r, i) => <tr key={i} className="hover:bg-muted/30">
                <td className="p-4"><input type="checkbox" /></td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-muted text-[10px] font-bold">{r.u.slice(0, 2).toUpperCase()}</div>
                    <span className="font-medium">@{r.u}</span>
                  </div>
                </td>
                <td className="p-4 font-mono">{r.a}</td>
                <td className="p-4 text-muted-foreground">{r.m}</td>
                <td className="p-4"><span className={`rounded-md px-2 py-0.5 text-xs ${r.k === "verified" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"}`}>{r.k}</span></td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full ${r.r > 50 ? "bg-destructive" : r.r > 20 ? "bg-warning" : "bg-success"}`} style={{
                    width: `${r.r}%`
                  }} />
                    </div>
                    <span className="text-xs font-mono">{r.r}</span>
                  </div>
                </td>
                <td className="p-4 text-xs text-muted-foreground font-mono">2h ago</td>
                <td className="p-4">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" className="h-7 w-7 text-success"><Check className="h-3.5 w-3.5" /></Button>
                    <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive"><X className="h-3.5 w-3.5" /></Button>
                    <Button size="icon" variant="ghost" className="h-7 w-7"><MoreVertical className="h-3.5 w-3.5" /></Button>
                  </div>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </AppShell>;
}