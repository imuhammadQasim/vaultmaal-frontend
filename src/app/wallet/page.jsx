
import { AppShell } from "@/components/app-shell";
import { AreaChart } from "@/components/data-viz";
import { Wallet, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, CheckCircle2, Clock, XCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
export default WalletPage;
function WalletPage() {
  return <AppShell subtitle="Finance" title="Wallet" actions={<>
        <Button variant="outline" size="sm"><ArrowUpFromLine className="h-4 w-4" />Withdraw</Button>
        <Button variant="gold" size="sm"><ArrowDownToLine className="h-4 w-4" />Deposit</Button>
      </>}>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-gradient-to-br from-card via-card to-gold/5 p-6 shadow-elevated relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative flex justify-between items-start">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><Wallet className="h-3.5 w-3.5" />Wallet ID · LS-2026-A8X4</p>
              <p className="mt-3 font-display text-4xl md:text-5xl font-semibold">₨ 124,500.00</p>
              <p className="mt-1 text-xs text-muted-foreground">Available · refundable</p>
            </div>
            <span className="rounded-md bg-success/15 px-2 py-1 text-xs font-mono text-success flex items-center gap-1"><ShieldCheck className="h-3 w-3" />SECURED</span>
          </div>
          <div className="relative mt-8 grid grid-cols-3 gap-3">
            {[{
            l: "Reserved (active bids)",
            v: "₨ 50,000"
          }, {
            l: "Refundable tokens",
            v: "₨ 50,000"
          }, {
            l: "Pending payouts",
            v: "₨ 18,400"
          }].map(x => <div key={x.l} className="rounded-lg border border-border bg-background/50 p-3 backdrop-blur">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{x.l}</p>
                <p className="mt-1 font-mono font-semibold">{x.v}</p>
              </div>)}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Cash flow · 30d</p>
          <p className="font-display text-2xl font-semibold mt-1">+₨ 84,200</p>
          <AreaChart data={[10, 18, 14, 24, 28, 22, 36, 42, 38, 50, 56, 62]} height={120} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[{
        l: "Easypaisa",
        desc: "Instant · no fee",
        icon: "🅴"
      }, {
        l: "JazzCash",
        desc: "Instant · 0.5% fee",
        icon: "🅹"
      }, {
        l: "Bank transfer",
        desc: "2–4 hours · IBAN",
        icon: "🏦"
      }].map(m => <div key={m.l} className="rounded-2xl border border-border bg-card p-5 hover:border-gold/40 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-muted text-lg">{m.icon}</div>
              <div><p className="font-semibold">{m.l}</p><p className="text-xs text-muted-foreground">{m.desc}</p></div>
            </div>
          </div>)}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-semibold">Transaction history</h3>
          <Button variant="ghost" size="sm"><RefreshCw className="h-3.5 w-3.5" />Refresh</Button>
        </div>
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr><th className="p-4 text-left">Date</th><th className="p-4 text-left">Type</th><th className="p-4 text-left">Method</th><th className="p-4 text-left">Amount</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Reference</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[{
            d: "May 25, 14:32",
            t: "Deposit",
            m: "Easypaisa",
            a: "+ ₨ 25,000",
            s: "success",
            r: "TXN-9821"
          }, {
            d: "May 25, 11:08",
            t: "Bid hold",
            m: "Wallet",
            a: "− ₨ 50,000",
            s: "processing",
            r: "BID-4421"
          }, {
            d: "May 24, 22:14",
            t: "Refund",
            m: "Wallet",
            a: "+ ₨ 80,000",
            s: "success",
            r: "REF-1182"
          }, {
            d: "May 24, 18:42",
            t: "Withdrawal",
            m: "Bank",
            a: "− ₨ 100,000",
            s: "pending",
            r: "WD-3340"
          }, {
            d: "May 23, 19:11",
            t: "Bid hold",
            m: "Wallet",
            a: "− ₨ 20,000",
            s: "failed",
            r: "BID-4112"
          }].map((r, i) => <tr key={i} className="hover:bg-muted/30">
                <td className="p-4 font-mono text-xs text-muted-foreground">{r.d}</td>
                <td className="p-4">{r.t}</td>
                <td className="p-4 text-muted-foreground">{r.m}</td>
                <td className={`p-4 font-mono font-medium ${r.a.startsWith("+") ? "text-success" : ""}`}>{r.a}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${r.s === "success" ? "bg-success/15 text-success" : r.s === "processing" ? "bg-gold/15 text-gold" : r.s === "pending" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive"}`}>
                    {r.s === "success" ? <CheckCircle2 className="h-3 w-3" /> : r.s === "failed" ? <XCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {r.s}
                  </span>
                </td>
                <td className="p-4 font-mono text-xs text-muted-foreground">{r.r}</td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </AppShell>;
}