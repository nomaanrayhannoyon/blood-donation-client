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
      className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-brand-soft/70 via-background to-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 size-[32rem] rounded-full bg-brand/10 blur-3xl"
      />

      <div className="container-page relative grid gap-14 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm">
            <span className="size-2 rounded-full bg-brand animate-pulse" aria-hidden="true" />
            Every two seconds, someone needs blood
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Give the gift of life.{" "}
            <span className="text-brand">One drop at a time.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            VitalDrop connects willing donors, patients in need, and local blood
            banks in one simple network — so the right help reaches the right
            person, right when it matters.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#contact">
                Become a donor
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how-it-works">See how it works</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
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

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-brand/20 blur-3xl"
          />
          <div className="relative aspect-square w-full rounded-[2rem] border border-border bg-card/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <div className="flex size-full items-center justify-center rounded-full border-[10px] border-brand-soft bg-gradient-to-br from-brand to-brand-dark text-primary-foreground shadow-inner">
              <div className="flex flex-col items-center text-center">
                <Droplets className="size-20 sm:size-24" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] opacity-85">
                  Life in every drop
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -left-1 top-1/4 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg sm:left-0">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <HeartPulse className="size-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold">Safe &amp; simple</span>
          </div>

          <div className="absolute -right-1 bottom-8 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg sm:right-0">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-primary-foreground">
              <Droplets className="size-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold">Always needed</span>
          </div>
        </div>
      </div>

      <div className="container-page relative pb-14 lg:pb-18">
        <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((stat) => (
            <div key={stat.label} className="bg-card px-6 py-6 text-center">
              <p className="font-heading text-3xl font-bold text-brand">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
