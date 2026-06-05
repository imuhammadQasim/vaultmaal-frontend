"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Radio,
  Wallet,
  Gavel,
  Package,
  Heart,
  Bell,
  Settings,
  Store,
  ShieldCheck,
  Activity,
  Search,
  Sun,
  Moon,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
const nav = [
  {
    group: "Personal",
    items: [
      {
        to: "/dashboard",
        icon: LayoutDashboard,
        label: "Dashboard",
      },
      {
        to: "/auctions",
        icon: Radio,
        label: "Live Auctions",
        badge: "24",
      },
      {
        to: "/wallet",
        icon: Wallet,
        label: "Wallet",
      },
      {
        to: "/bids",
        icon: Gavel,
        label: "My Bids",
      },
      {
        to: "/orders",
        icon: Package,
        label: "Orders",
      },
      {
        to: "/saved",
        icon: Heart,
        label: "Saved Items",
      },
      {
        to: "/notifications",
        icon: Bell,
        label: "Notifications",
        badge: "3",
      },
    ],
  },
  {
    group: "Business",
    items: [
      {
        to: "/seller",
        icon: Store,
        label: "Seller Console",
      },
      {
        to: "/admin",
        icon: ShieldCheck,
        label: "Admin Panel",
      },
      {
        to: "/monitoring",
        icon: Activity,
        label: "System Monitor",
      },
    ],
  },
  {
    group: "Account",
    items: [
      {
        to: "/settings",
        icon: Settings,
        label: "Settings",
      },
    ],
  },
];
export function AppShell({ children, title, subtitle, actions }) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
        <Link
          href="/"
          className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border"
        >
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">
            L
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-semibold text-[15px]">
              LiveShopping
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Auction Cloud
            </span>
          </div>
        </Link>
        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          {nav.map((g) => (
            <div key={g.group} className="mb-6">
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {g.group}
              </p>
              <ul className="space-y-0.5">
                {g.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.to ||
                    (item.to !== "/dashboard" && pathname.startsWith(item.to));
                  return (
                    <li key={item.to}>
                      <Link
                        href={item.to}
                        className={cn(
                          "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                            : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                        )}
                      >
                        <Icon
                          className={cn("h-4 w-4", active && "text-gold")}
                        />
                        <span className="flex-1">{item.label}</span>
                        {"badge" in item && item.badge && (
                          <span className="rounded-md bg-gold/15 px-1.5 py-0.5 text-[10px] font-mono font-medium text-gold">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="m-3 rounded-xl border border-sidebar-border bg-gradient-to-br from-gold/10 via-transparent to-transparent p-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold" />
            <span className="text-xs font-semibold">Upgrade to Pro</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
            Higher bid limits, priority access to premium containers.
          </p>
          <Button size="sm" variant="gold" className="mt-3 w-full">
            Upgrade
          </Button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 lg:px-8 backdrop-blur-xl">
          <div className="hidden md:flex relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search auctions, sellers, SKUs…"
              className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-16 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
              ⌘K
            </kbd>
          </div>
          <div className="flex-1 md:hidden font-display font-semibold">
            LiveShopping
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5">
              <Wallet className="h-3.5 w-3.5 text-gold" />
              <span className="text-xs text-muted-foreground">Balance</span>
              <span className="font-mono text-sm font-semibold">₨ 124,500</span>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggle}
              aria-label="toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button size="icon" variant="ghost" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" />
            </Button>
            <div className="ml-1 flex items-center gap-2 rounded-lg border border-border bg-surface p-1 pr-3">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-gold to-orange-400 text-[11px] font-bold text-gold-foreground">
                AK
              </div>
              <div className="hidden md:flex flex-col leading-tight">
                <span className="text-xs font-semibold">Ahmed Khan</span>
                <span className="text-[10px] text-muted-foreground">
                  Verified · L3
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page header */}
        {(title || actions) && (
          <div className="flex flex-wrap items-end justify-between gap-4 px-4 lg:px-8 pt-8 pb-2">
            <div>
              {subtitle && (
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1.5 flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" />
                  {subtitle}
                </p>
              )}
              {title && (
                <h1 className="font-display text-2xl md:text-3xl font-semibold">
                  {title}
                </h1>
              )}
            </div>
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </div>
        )}

        <main className="flex-1 px-4 lg:px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
