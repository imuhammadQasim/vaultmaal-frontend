"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Wallet,
  ShieldCheck,
  CreditCard,
  PartyPopper,
  Phone,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default Signup;
const steps = [
  {
    n: 1,
    label: "Personal",
    icon: User,
  },
  {
    n: 2,
    label: "Verify phone",
    icon: Phone,
  },
  {
    n: 3,
    label: "Profile",
    icon: ShieldCheck,
  },
  {
    n: 4,
    label: "Wallet",
    icon: Wallet,
  },
  {
    n: 5,
    label: "Deposit",
    icon: CreditCard,
  },
  {
    n: 6,
    label: "Done",
    icon: PartyPopper,
  },
];
function Signup() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const next = () => setStep((s) => Math.min(6, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));
  const progress = ((step - 1) / (steps.length - 1)) * 100;
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-gold-foreground font-display font-bold">
              L
            </div>
            <span className="font-display font-semibold">LiveShopping</span>
          </Link>
          <Link
            href="/login"
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Already have an account?
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-6 py-10 flex-1">
        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Step {step} of {steps.length}
            </p>
            <p className="text-xs font-mono text-muted-foreground">
              {Math.round(progress)}%
            </p>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-gradient-to-r from-gold to-orange-400 transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
          <div className="mt-6 hidden md:flex items-center justify-between">
            {steps.map((s) => {
              const done = step > s.n;
              const active = step === s.n;
              return (
                <div
                  key={s.n}
                  className="flex flex-col items-center gap-2 flex-1"
                >
                  <div
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-full border transition",
                      done
                        ? "bg-success border-success text-success-foreground"
                        : active
                          ? "bg-gold border-gold text-gold-foreground shadow-glow-gold"
                          : "border-border bg-card text-muted-foreground",
                    )}
                  >
                    {done ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <s.icon className="h-4 w-4" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-[11px]",
                      active
                        ? "text-foreground font-medium"
                        : "text-muted-foreground",
                    )}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card */}
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card shadow-elevated p-7 md:p-9">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Tell us about you
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  We'll never share your information.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="First name" placeholder="Ahmed" />
                <Field label="Last name" placeholder="Khan" />
              </div>
              <Field label="Email" placeholder="you@company.com" type="email" />
              <Field
                label="Create password"
                placeholder="••••••••"
                type="password"
              />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Verify your phone
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  We sent a 6-digit code to +92 300 ••• 4567.
                </p>
              </div>
              <div className="flex justify-between gap-2">
                {Array.from({
                  length: 6,
                }).map((_, i) => (
                  <input
                    key={i}
                    maxLength={1}
                    className="h-14 w-12 rounded-lg border border-border bg-surface text-center font-display text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-gold/40"
                  />
                ))}
              </div>
              <button className="text-xs text-gold hover:underline">
                Resend code (00:42)
              </button>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold">
                Build your profile
              </h2>
              <Field label="Display name" placeholder="ahmed_k" />
              <Field label="CNIC (for KYC)" placeholder="42101-1234567-8" />
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  Account type
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {["Buyer", "Seller / Importer"].map((t) => (
                    <button
                      key={t}
                      className="rounded-lg border border-border bg-surface px-4 py-3 text-sm hover:border-gold transition"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold">
                Create your wallet
              </h2>
              <p className="text-sm text-muted-foreground">
                Your secure escrow wallet for bidding. Refundable anytime.
              </p>
              <div className="rounded-xl border border-border bg-gradient-to-br from-gold/10 to-transparent p-5">
                <div className="flex items-center justify-between">
                  <Wallet className="h-5 w-5 text-gold" />
                  <span className="rounded-md bg-success/15 px-2 py-0.5 text-[10px] font-mono text-success">
                    SECURED
                  </span>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">Wallet ID</p>
                <p className="font-mono text-sm">LS-2026-A8X4-N9K2</p>
                <p className="mt-3 text-xs text-muted-foreground">Balance</p>
                <p className="font-display text-2xl font-semibold">₨ 0</p>
              </div>
            </div>
          )}
          {step === 5 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold">
                Deposit bidding tokens
              </h2>
              <p className="text-sm text-muted-foreground">
                Fully refundable. Lets you participate in any auction instantly.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[5000, 10000, 25000].map((v, i) => (
                  <button
                    key={v}
                    className={cn(
                      "rounded-lg border p-4 text-left transition hover:border-gold",
                      i === 1
                        ? "border-gold bg-gold/5"
                        : "border-border bg-surface",
                    )}
                  >
                    <p className="text-xs text-muted-foreground">Deposit</p>
                    <p className="font-display text-lg font-semibold">
                      ₨ {v.toLocaleString()}
                    </p>
                  </button>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  Payment method
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {["Easypaisa", "JazzCash", "Bank"].map((m) => (
                    <button
                      key={m}
                      className="rounded-lg border border-border bg-surface px-3 py-3 text-sm hover:border-gold transition"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 6 && (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/15 text-success">
                <Check className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl font-semibold">
                You're in!
              </h2>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Your wallet is funded and your account is ready. Jump into a
                live auction now.
              </p>
              <Button
                variant="gold"
                size="lg"
                className="mt-4"
                onClick={() => router.push("/dashboard")}
              >
                Go to dashboard <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {step < 6 && (
            <div className="mt-8 flex items-center justify-between">
              <Button variant="ghost" onClick={back} disabled={step === 1}>
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button variant="gold" onClick={next}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        {...props}
        className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
      />
    </div>
  );
}
