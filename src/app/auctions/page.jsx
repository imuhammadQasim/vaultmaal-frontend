import { AppShell } from "@/components/app-shell";
import { Sparkline } from "@/components/data-viz";
import { Gavel, Users, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default Auctions;
const items = Array.from({
  length: 12,
}).map((_, i) => ({
  id: String(1000 + i),
  title: [
    "40ft Container · Branded Electronics",
    "Premium Fashion Mix · Tier A",
    "Mobile Accessories · Wholesale",
    "Imported Cosmetics Lot",
    "Branded Footwear · Mixed Sizes",
    "Home Appliances · Container",
  ][i % 6],
  price: 100000 + i * 87000,
  bids: 40 + i * 12,
  viewers: 200 + i * 47,
  ends: `${String(Math.floor(Math.random() * 30)).padStart(2, "0")}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
  spark: Array.from({
    length: 10,
  }).map((_, j) => 10 + Math.sin(i + j) * 20 + j * 3),
  hot: i % 3 === 0,
}));
function Auctions() {
  return (
    <AppShell
      subtitle="Marketplace"
      title="Live auctions"
      actions={
        <>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="gold" size="sm">
            Sort: Ending soon
          </Button>
        </>
      }
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          "All",
          "Containers",
          "Fashion",
          "Electronics",
          "Beauty",
          "Home",
          "Ending < 5m",
        ].map((c, i) => (
          <button
            key={c}
            className={`rounded-full border px-3 py-1.5 text-xs ${i === 0 ? "border-gold bg-gold/10 text-gold" : "border-border hover:border-foreground/40"}`}
          >
            {c}
          </button>
        ))}
        <div className="ml-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            placeholder="Search auctions…"
            className="h-8 w-64 rounded-full border border-border bg-surface pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((a) => (
          <Link
            key={a.id}
            href="/auctions/$id"
            params={{
              id: a.id,
            }}
            className="group rounded-2xl border border-border bg-card overflow-hidden hover:-translate-y-1 hover:border-gold/40 transition shadow-elevated"
          >
            <div className="relative aspect-[4/3] bg-gradient-to-br from-muted to-surface">
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-background/90 px-2 py-1 backdrop-blur">
                <span className="live-dot" />
                <span className="text-[10px] font-semibold uppercase">
                  Live
                </span>
              </div>
              {a.hot && (
                <div className="absolute right-3 top-3 rounded-md bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-gold-foreground">
                  🔥 Hot
                </div>
              )}
              <div className="absolute bottom-3 right-3 rounded-md bg-background/90 px-2 py-1 text-[11px] font-mono backdrop-blur">
                Ends {a.ends}
              </div>
            </div>
            <div className="p-4">
              <p className="font-medium leading-snug truncate">{a.title}</p>
              <div className="mt-2 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Current
                  </p>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    ₨ {a.price.toLocaleString()}
                  </p>
                </div>
                <Sparkline data={a.spark} className="w-20" />
              </div>
              <div className="mt-3 flex justify-between text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Gavel className="h-3 w-3" />
                  {a.bids}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {a.viewers}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
