"use client";

import { AppShell } from "@/components/app-shell";
import { Bars, Sparkline } from "@/components/data-viz";
import { Activity, Database, Radio, Cpu, AlertTriangle, Zap, Server, GitBranch } from "lucide-react";
import { useEffect, useState } from "react";
export default MonitoringPage;
function useTicker(initial, range = 20) {
  const [v, setV] = useState(initial);
  useEffect(() => {
    const i = setInterval(() => setV(prev => Math.max(1, prev + (Math.random() - 0.5) * range)), 1200);
    return () => clearInterval(i);
  }, [range]);
  return Math.round(v);
}
function MonitoringPage() {
  const ws = useTicker(48230, 800);
  const bids = useTicker(842, 80);
  const latency = useTicker(34, 6);
  const errors = useTicker(3, 2);
  return <AppShell subtitle="DevOps" title="System monitoring" actions={<div className="flex items-center gap-2 text-xs"><span className="live-dot" /><span className="text-success font-mono">All systems operational</span></div>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile icon={<Radio className="h-4 w-4" />} label="WebSocket connections" value={ws.toLocaleString()} sub="active" tone="success" />
        <MetricTile icon={<Zap className="h-4 w-4" />} label="Bid throughput / sec" value={bids.toLocaleString()} sub="↑ 12% peak" tone="gold" />
        <MetricTile icon={<Activity className="h-4 w-4" />} label="API latency p95" value={`${latency}ms`} sub="< 100ms SLO" tone="success" />
        <MetricTile icon={<AlertTriangle className="h-4 w-4" />} label="Errors (5m)" value={String(errors)} sub="↓ 80% vs baseline" tone="warning" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <ServiceCard name="Redis · primary" status="healthy" icon={<Database className="h-4 w-4" />} extra="98 ops/ms" />
        <ServiceCard name="WebSocket · edge" status="healthy" icon={<Radio className="h-4 w-4" />} extra="48k conn" />
        <ServiceCard name="Live stream engine" status="healthy" icon={<Activity className="h-4 w-4" />} extra="247 streams" />
        <ServiceCard name="Payments queue" status="degraded" icon={<Cpu className="h-4 w-4" />} extra="34 jobs lag" />
        <ServiceCard name="Auth service" status="healthy" icon={<Server className="h-4 w-4" />} extra="0 incidents" />
        <ServiceCard name="Fraud detection" status="healthy" icon={<GitBranch className="h-4 w-4" />} extra="284 blocked / 24h" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold">Auction traffic</h3>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">Last 60s</span>
          </div>
          <Bars data={Array.from({
          length: 30
        }).map(() => Math.random() * 100 + 40)} />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold">Server load</h3>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">12 nodes</span>
          </div>
          <div className="space-y-3">
            {["api-1", "api-2", "ws-1", "ws-2", "worker-1", "worker-2"].map((n, i) => <div key={n}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono text-muted-foreground">{n}</span>
                  <span className="font-mono">{30 + i * 8}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div className={`h-full ${i > 4 ? "bg-warning" : "bg-success"}`} style={{
                width: `${30 + i * 8}%`
              }} />
                </div>
              </div>)}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <h3 className="font-display font-semibold mb-4">Event stream</h3>
        <div className="space-y-1.5 font-mono text-xs max-h-72 overflow-y-auto scrollbar-thin">
          {[{
          t: "info",
          m: "[ws] new connection from ip:103.21.x.x · auctioned#1014"
        }, {
          t: "success",
          m: "[bid] accepted user:ahmed_k auction:1014 amount:2480000 latency:34ms"
        }, {
          t: "info",
          m: "[redis] HSET auction:1014:bidders bilal_k 2480000"
        }, {
          t: "warn",
          m: "[fraud] flagged user:noor risk_score:68 reason:rapid_bid_pattern"
        }, {
          t: "success",
          m: "[payment] settled invoice:INV-4821 amount:380000 method:easypaisa"
        }, {
          t: "info",
          m: "[stream] keyframe pushed seller:rawcargo_pk bitrate:4.8Mbps"
        }, {
          t: "error",
          m: "[payment-queue] retry attempt 2/5 job:WD-3340"
        }, {
          t: "success",
          m: "[bid] accepted user:fashion_pk auction:1014 amount:2500000 latency:28ms"
        }].map((l, i) => <div key={i} className="flex gap-3">
              <span className="text-muted-foreground tabular-nums">{new Date().toISOString().slice(11, 19)}</span>
              <span className={l.t === "success" ? "text-success" : l.t === "warn" ? "text-warning" : l.t === "error" ? "text-destructive" : "text-muted-foreground"}>{l.t.toUpperCase().padEnd(7)}</span>
              <span className="flex-1">{l.m}</span>
            </div>)}
        </div>
      </div>
    </AppShell>;
}
function MetricTile({
  icon,
  label,
  value,
  sub,
  tone
}) {
  const toneCls = tone === "success" ? "text-success" : tone === "gold" ? "text-gold" : "text-warning";
  return <div className="rounded-2xl border border-border bg-card p-5 relative overflow-hidden">
      <div className={`flex items-center gap-2 text-xs uppercase tracking-wider ${toneCls}`}>{icon}{label}</div>
      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 text-[11px] text-muted-foreground">{sub}</p>
      <Sparkline data={Array.from({
      length: 12
    }).map(() => Math.random() * 50 + 20)} className="mt-3" />
    </div>;
}
function ServiceCard({
  name,
  status,
  icon,
  extra
}) {
  const tone = status === "healthy" ? "bg-success" : status === "degraded" ? "bg-warning" : "bg-destructive";
  const textTone = status === "healthy" ? "text-success" : status === "degraded" ? "text-warning" : "text-destructive";
  return <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-muted text-foreground">{icon}</div>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-[11px] text-muted-foreground">{extra}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 text-xs ${textTone}`}>
          <span className={`h-2 w-2 rounded-full ${tone} animate-pulse`} />
          <span className="capitalize font-medium">{status}</span>
        </div>
      </div>
    </div>;
}