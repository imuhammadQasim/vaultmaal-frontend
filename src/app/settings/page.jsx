
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { User, Shield, Bell, CreditCard, Globe2 } from "lucide-react";
export default SettingsPage;
const sections = [{
  i: User,
  h: "Profile",
  d: "Name, display picture, bio"
}, {
  i: Shield,
  h: "Security",
  d: "Password, 2FA, sessions"
}, {
  i: Bell,
  h: "Notifications",
  d: "Email, SMS, push"
}, {
  i: CreditCard,
  h: "Payment methods",
  d: "Easypaisa, JazzCash, Bank"
}, {
  i: Globe2,
  h: "Preferences",
  d: "Language, timezone, theme"
}];
function SettingsPage() {
  return <AppShell subtitle="Account" title="Settings">
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-border bg-card p-2">
          {sections.map((s, i) => <button key={s.h} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-left ${i === 0 ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"}`}>
              <s.i className="h-4 w-4" />{s.h}
            </button>)}
        </aside>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
          <div>
            <h3 className="font-display text-lg font-semibold">Profile</h3>
            <p className="text-sm text-muted-foreground">Manage your public information.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-gold to-orange-400 text-xl font-bold text-gold-foreground">AK</div>
            <Button variant="outline" size="sm">Upload new</Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" defaultValue="Ahmed Khan" />
            <Field label="Display name" defaultValue="ahmed_k" />
            <Field label="Email" defaultValue="ahmed@company.pk" />
            <Field label="Phone" defaultValue="+92 300 1234567" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Bio</label>
            <textarea defaultValue="Importer based in Karachi. Bidding since 2024." className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" rows={3} />
          </div>
          <div className="flex justify-end gap-2 border-t border-border pt-5">
            <Button variant="ghost">Cancel</Button>
            <Button variant="gold">Save changes</Button>
          </div>
        </div>
      </div>
    </AppShell>;
}
function Field({
  label,
  ...props
}) {
  return <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input {...props} className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
    </div>;
}