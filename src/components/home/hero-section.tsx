"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Droplets,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { siteService } from "@/services/site.service";
import type { PublicStats } from "@/types/site";

export function HeroSection() {
  const [stats, setStats] = useState<PublicStats | null>(null);

  useEffect(() => {
    siteService.publicStats().then(setStats).catch(() => undefined);
  }, []);

  const values = [
    { value: stats ? String(stats.donors) : "—", label: "Active donors" },
    { value: stats ? String(stats.pendingRequests) : "—", label: "Open requests" },
    {
      value: stats ? `${stats.totalFunding} ${stats.currency}` : "—",
      label: "Funds raised",
    },
    { value: stats ? String(stats.totalRequests) : "—", label: "Total requests" },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-border/60 bg-gradient-to-b from-brand-soft/60 via-background to-background"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-mint/10 blur-3xl animate-glow" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 size-[38rem] rounded-full bg-brand/15 blur-3xl animate-glow [animation-delay:2s]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

      <div className="container-page relative grid gap-16 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:py-28">
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/70 px-4 py-2 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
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
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-full border-[10px] border-brand-soft/70 bg-gradient-to-br from-brand via-brand-dark to-ink text-primary-foreground shadow-inner">
              <div aria-hidden="true" className="absolute -right-10 -top-10 size-52 rounded-full bg-white/10 blur-2xl" />
              <div className="relative flex flex-col items-center text-center">
                <Droplets className="size-20 animate-float sm:size-28" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.28em] opacity-90">
                  Life in every drop
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel absolute -left-2 top-1/4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg animate-float sm:left-0">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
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

      <div className="container-page relative pb-16 lg:pb-20">
        <div className="glass-panel grid gap-px overflow-hidden rounded-2xl bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((stat) => (
            <div key={stat.label} className="bg-card/85 px-6 py-7 text-center backdrop-blur-sm">
              <p className="font-heading text-3xl font-bold tracking-tight text-brand">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
