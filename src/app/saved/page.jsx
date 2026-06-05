
import { AppShell } from "@/components/app-shell";
import { Heart, Bell } from "lucide-react";
export default SavedPage;
function SavedPage() {
  return <AppShell subtitle="Wishlist" title="Saved items">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({
        length: 6
      }).map((_, i) => <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden group">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-muted to-surface">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <button className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gold text-gold-foreground"><Heart className="h-4 w-4 fill-current" /></button>
            </div>
            <div className="p-4">
              <p className="font-medium">Saved auction #{1000 + i}</p>
              <p className="text-xs text-muted-foreground mt-1">Notify me when bidding starts</p>
              <button className="mt-3 flex items-center gap-1.5 text-xs text-gold"><Bell className="h-3 w-3" />Notifications on</button>
            </div>
          </div>)}
      </div>
    </AppShell>;
}