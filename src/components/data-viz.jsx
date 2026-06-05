import { cn } from "@/lib/utils";
export function StatCard({
  label,
  value,
  delta,
  deltaTone = "up",
  icon,
  sub,
  className
}) {
  return <div className={cn("group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-elevated transition hover:border-gold/40", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
        </div>
        {icon && <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">{icon}</div>}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs">
        {delta && <span className={cn("rounded-md px-1.5 py-0.5 font-mono font-medium", deltaTone === "up" && "bg-success/15 text-success", deltaTone === "down" && "bg-destructive/15 text-destructive", deltaTone === "neutral" && "bg-muted text-muted-foreground")}>{delta}</span>}
        {sub && <span className="text-muted-foreground">{sub}</span>}
      </div>
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/5 blur-2xl transition group-hover:bg-gold/10" />
    </div>;
}
export function Sparkline({
  data,
  color = "var(--gold)",
  className
}) {
  const w = 100,
    h = 30;
  const max = Math.max(...data),
    min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${i / (data.length - 1) * w},${h - (v - min) / range * h}`).join(" ");
  return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("h-8 w-full", className)}>
      <defs>
        <linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke={color} strokeWidth="1.5" points={pts} />
      <polygon fill="url(#sparkfill)" points={`0,${h} ${pts} ${w},${h}`} />
    </svg>;
}
export function AreaChart({
  data,
  height = 200
}) {
  const w = 600;
  const max = Math.max(...data),
    min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${i / (data.length - 1) * w},${height - (v - min) / range * (height - 20) - 10}`).join(" ");
  return <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="w-full" style={{
    height
  }}>
      <defs>
        <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map(p => <line key={p} x1="0" x2={w} y1={height * p} y2={height * p} stroke="var(--border)" strokeDasharray="2 4" />)}
      <polyline fill="none" stroke="var(--gold)" strokeWidth="2" points={pts} />
      <polygon fill="url(#area)" points={`0,${height} ${pts} ${w},${height}`} />
    </svg>;
}
export function Bars({
  data,
  height = 160
}) {
  const max = Math.max(...data);
  return <div className="flex items-end gap-1.5" style={{
    height
  }}>
      {data.map((v, i) => <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-gold/30 to-gold transition hover:from-gold/50" style={{
      height: `${v / max * 100}%`
    }} />)}
    </div>;
}