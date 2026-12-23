import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Droplets,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-border/80 bg-gradient-to-b from-brand-soft/40 via-background to-background"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 size-[36rem] rounded-full bg-brand/15 blur-3xl animate-glow" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 size-[30rem] rounded-full bg-orange-hover/10 blur-3xl animate-glow [animation-delay:2s]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />

      <div className="container-page relative grid gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:py-28">
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-surface/80 px-4 py-2 text-xs font-semibold text-orange-hover shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-brand animate-pulse" aria-hidden="true" />
            Every two seconds, someone needs blood
          </div>

          <h1 className="mt-7 font-heading text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
            Give the gift of life.{" "}
            <span className="gradient-text">One drop at a time.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            VitalDrop connects willing donors, patients in need, and local blood
            banks in one simple network — so the right help reaches the right
            person, right when it matters.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/register">
                Become a donor
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how-it-works">See how it works</Link>
            </Button>
          </div>

          <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-brand" aria-hidden="true" />
              Verified donors
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="size-4 text-brand" aria-hidden="true" />
              Round-the-clock requests
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-brand" aria-hidden="true" />
              Secure by design
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms] lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-6 rounded-full bg-brand/20 blur-3xl animate-glow" />
          <div className="glass-panel relative aspect-square w-full rounded-[2.5rem] p-6 sm:p-9">
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-full border-[10px] border-brand/30 bg-gradient-to-br from-brand via-brand-dark to-[#241206] text-brand-foreground shadow-inner">
              <div aria-hidden="true" className="absolute -right-10 -top-10 size-52 rounded-full bg-white/15 blur-2xl" />
              <div className="relative flex flex-col items-center text-center">
                <Droplets className="size-20 animate-float sm:size-28" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.28em]">
                  Life in every drop
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel absolute -left-2 top-1/4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg animate-float sm:left-0">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-orange-hover">
              <HeartPulse className="size-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold">Safe &amp; simple</span>
          </div>

          <div className="glass-panel absolute -right-2 bottom-8 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg animate-float [animation-delay:1.4s] sm:right-0">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-brand-foreground">
              <Droplets className="size-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold">Always needed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
