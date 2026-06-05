"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  Phone,
  KeyRound,
  ArrowRight,
  Github,
  Chrome,
  Lock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default Login;
function Login() {
  const [mode, setMode] = useState("email");
  const router = useRouter();
  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-background text-foreground">
      {/* Left panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 bg-surface/40 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute left-10 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold/15 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">
            L
          </div>
          <span className="font-display text-lg font-semibold">
            LiveShopping
          </span>
        </Link>
        <div className="relative">
          <div className="rounded-2xl border border-border bg-card/80 p-6 backdrop-blur shadow-elevated max-w-md">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <span className="live-dot" />
              Live now
            </p>
            <p className="mt-3 text-xl font-display font-semibold leading-snug">
              "40ft Container · Branded Electronics"
            </p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Current bid</p>
                <p className="font-display text-2xl font-semibold">
                  ₨ 2,480,000
                </p>
              </div>
              <span className="rounded-md bg-success/15 px-2 py-1 text-xs font-mono text-success">
                142 bids
              </span>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-md">
            Sign in to join 18,000+ live viewers bidding right now.
          </p>
        </div>
        <p className="relative text-xs text-muted-foreground">
          © 2026 LiveShopping Pakistan
        </p>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">
              L
            </div>
            <span className="font-display font-semibold">LiveShopping</span>
          </div>
          <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to continue bidding.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
            {[
              {
                k: "email",
                l: "Email",
                i: Mail,
              },
              {
                k: "phone",
                l: "Phone",
                i: Phone,
              },
              {
                k: "otp",
                l: "OTP",
                i: KeyRound,
              },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setMode(t.k)}
                className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition ${mode === t.k ? "bg-card shadow text-foreground" : "text-muted-foreground"}`}
              >
                <t.i className="h-3.5 w-3.5" />
                {t.l}
              </button>
            ))}
          </div>

          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                {mode === "phone"
                  ? "Phone number"
                  : mode === "otp"
                    ? "Enter 6-digit code"
                    : "Email"}
              </label>
              <input
                type={mode === "email" ? "email" : "text"}
                placeholder={
                  mode === "email"
                    ? "you@company.com"
                    : mode === "phone"
                      ? "+92 300 1234567"
                      : "• • • • • •"
                }
                className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
            {mode === "email" && (
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-muted-foreground">
                    Password
                  </label>
                  <Link
                    href="/login"
                    className="text-[11px] text-gold hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
              </div>
            )}
            <Button
              type="submit"
              variant="gold"
              size="lg"
              className="w-full mt-2"
            >
              Sign in <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-wider text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            or continue with
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="lg">
              <Chrome className="h-4 w-4" />
              Google
            </Button>
            <Button variant="outline" size="lg">
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          </div>

          <button className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-1.5">
            <Sparkles className="h-3 w-3 text-gold" />
            Sign in with magic link
          </button>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link
              href="/signup"
              className="text-gold hover:underline font-medium"
            >
              Create an account
            </Link>
          </p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" />
            Protected by 256-bit encryption
          </p>
        </div>
      </div>
    </div>
  );
}
