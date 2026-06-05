
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Package, CheckCircle2, Truck, ClipboardCheck, RotateCcw, Download } from "lucide-react";
export default OrdersPage;
const timeline = [{
  i: ClipboardCheck,
  l: "Order placed",
  t: "May 23, 14:21",
  done: true
}, {
  i: CheckCircle2,
  l: "Payment confirmed",
  t: "May 23, 14:25",
  done: true
}, {
  i: Package,
  l: "Packed at warehouse",
  t: "May 24, 09:11",
  done: true
}, {
  i: Truck,
  l: "Out for delivery",
  t: "May 25, 08:42",
  done: true,
  active: true
}, {
  i: CheckCircle2,
  l: "Delivered",
  t: "ETA today, 6PM",
  done: false
}];
function OrdersPage() {
  return <AppShell subtitle="Fulfillment" title="Orders" actions={<Button variant="outline" size="sm"><Download className="h-4 w-4" />Invoices</Button>}>
      <div className="grid gap-4 lg:grid-cols-[1fr_400px]">
        <div className="rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Order · INV-4821</p>
              <p className="font-display text-xl font-semibold mt-1">Premium Fashion Mix · Tier A</p>
            </div>
            <span className="rounded-md bg-gold/15 px-2 py-1 text-xs font-medium text-gold">In transit</span>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[{
              l: "Total",
              v: "₨ 380,000"
            }, {
              l: "Units",
              v: "240"
            }, {
              l: "Tracking",
              v: "TCS-9X8K"
            }].map(x => <div key={x.l} className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{x.l}</p>
                  <p className="mt-0.5 font-mono font-semibold text-sm">{x.v}</p>
                </div>)}
            </div>

            <ol className="relative space-y-5 pl-6 border-l border-border">
              {timeline.map((t, i) => <li key={i} className="relative">
                  <div className={`absolute -left-[1.65rem] grid h-7 w-7 place-items-center rounded-full border ${t.done ? "bg-success border-success text-success-foreground" : "bg-card border-border text-muted-foreground"} ${t.active ? "animate-pulse-glow" : ""}`}>
                    <t.i className="h-3.5 w-3.5" />
                  </div>
                  <p className={`text-sm ${t.done ? "font-medium" : "text-muted-foreground"}`}>{t.l}</p>
                  <p className="text-xs text-muted-foreground">{t.t}</p>
                </li>)}
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display font-semibold mb-3">Recent orders</h3>
            <div className="space-y-2">
              {[{
              i: "INV-4821",
              t: "Fashion Mix Tier A",
              s: "shipped"
            }, {
              i: "INV-4805",
              t: "Mobile Accessories",
              s: "delivered"
            }, {
              i: "INV-4798",
              t: "Home Appliances",
              s: "delivered"
            }, {
              i: "INV-4762",
              t: "Imported Cosmetics",
              s: "refunded"
            }].map(o => <div key={o.i} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-sm font-medium">{o.t}</p>
                    <p className="text-[11px] font-mono text-muted-foreground">{o.i}</p>
                  </div>
                  <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] capitalize">{o.s}</span>
                </div>)}
            </div>
          </div>
          <Button variant="outline" className="w-full"><RotateCcw className="h-4 w-4" />Request refund</Button>
        </div>
      </div>
    </AppShell>;
}