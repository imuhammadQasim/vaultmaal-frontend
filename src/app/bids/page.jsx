
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
export default BidsPage;
function BidsPage() {
  return <AppShell subtitle="Activity" title="My bids" actions={<Button variant="gold" size="sm">Export CSV</Button>}>
      <div className="flex gap-2 mb-4">
        {["All", "Leading", "Outbid", "Won", "Lost"].map((t, i) => <button key={t} className={`rounded-full border px-3 py-1.5 text-xs ${i === 0 ? "border-gold bg-gold/10 text-gold" : "border-border"}`}>{t}</button>)}
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-wider text-muted-foreground bg-muted/30">
            <tr><th className="p-4 text-left">Auction</th><th className="p-4 text-left">Your bid</th><th className="p-4 text-left">Current</th><th className="p-4 text-left">Position</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Ends</th><th className="p-4"></th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[{
            a: "40ft · Branded Electronics",
            b: 2400000,
            h: 2480000,
            p: "#3",
            s: "outbid",
            e: "12:34"
          }, {
            a: "Premium Fashion Mix",
            b: 380000,
            h: 380000,
            p: "#1",
            s: "leading",
            e: "04:21"
          }, {
            a: "Mobile Accessories Lot",
            b: 145000,
            h: 145000,
            p: "#1",
            s: "leading",
            e: "28:09"
          }, {
            a: "Imported Cosmetics",
            b: 92000,
            h: 98500,
            p: "#5",
            s: "outbid",
            e: "01:14"
          }, {
            a: "Home Appliances",
            b: 880000,
            h: 880000,
            p: "#1",
            s: "won",
            e: "ended"
          }, {
            a: "Branded Footwear",
            b: 240000,
            h: 280000,
            p: "#4",
            s: "lost",
            e: "ended"
          }].map((r, i) => <tr key={i} className="hover:bg-muted/30">
                <td className="p-4 font-medium">{r.a}</td>
                <td className="p-4 font-mono">₨ {r.b.toLocaleString()}</td>
                <td className="p-4 font-mono">₨ {r.h.toLocaleString()}</td>
                <td className="p-4 font-mono text-xs">{r.p}</td>
                <td className="p-4"><StatusChip s={r.s} /></td>
                <td className="p-4 font-mono text-xs">{r.e}</td>
                <td className="p-4 text-right"><Button size="sm" variant="ghost">Open</Button></td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </AppShell>;
}
function StatusChip({
  s
}) {
  const cls = {
    leading: "bg-success/15 text-success",
    won: "bg-gold/15 text-gold",
    outbid: "bg-destructive/15 text-destructive",
    lost: "bg-muted text-muted-foreground"
  }[s] || "bg-muted text-muted-foreground";
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium capitalize ${cls}`}>{s}</span>;
}