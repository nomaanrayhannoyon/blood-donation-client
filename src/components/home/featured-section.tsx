"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { DonationCard } from "@/components/donations/donation-card";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { urgentBloodTypes } from "@/constants/home";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationRequest } from "@/types/donation";

export function FeaturedSection() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    donationService
      .listPublic({ page: 1, limit: 3 })
      .then((data) => {
        if (active) {
          setRequests(data.items);
          setError(null);
        }
      })
      .catch((cause) => {
        if (active) {
          setRequests([]);
          setError(
            cause instanceof ApiRequestError ? cause.message : "Could not load requests"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="about" className="relative isolate overflow-hidden py-20 lg:py-28 bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 size-[25rem] rounded-full bg-brand/10 blur-3xl animate-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 size-[25rem] rounded-full bg-primary/10 blur-3xl animate-glow [animation-delay:2s]"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Featured requests"
          title="People who need your help right now"
          description="These are real, open requests from the VitalDrop community. Find a match and give when you can."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {loading ? (
            [0, 1, 2].map((key) => (
              <Skeleton key={key} className="h-56 rounded-xl bg-surface/50" />
            ))
          ) : error ? (
            <p
              role="alert"
              className="md:col-span-3 text-sm text-destructive bg-surface/80 border border-destructive/20 rounded-lg p-4"
            >
              {error}
            </p>
          ) : requests.length === 0 ? (
            <div className="md:col-span-3">
              <EmptyState
                title="No open requests"
                description="Check back soon — new requests are posted every day."
                action={
                  <Button asChild>
                    <Link href="/donations">Browse all requests</Link>
                  </Button>
                }
              />
            </div>
          ) : requests.map((request, index) => (
            <div
              key={request.id}
              className="h-full animate-rise"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <DonationCard request={request}>
                <Link
                  href={`/donations/${request.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2 hover:text-orange-hover motion-reduce:transition-none"
                >
                  View request <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </DonationCard>
            </div>
          ))}
        </div>

        <div className="glass-panel mt-12 flex flex-col gap-7 rounded-3xl border-brand/25 bg-gradient-to-br from-brand-soft/70 via-surface to-background p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9">
          <div>
            <p className="eyebrow">Commonly needed</p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
              Every blood type is needed regularly
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              If one of these matches you, your next donation could make all the difference.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:max-w-xs sm:justify-end">
            {urgentBloodTypes.map((type, index) => (
              <Badge
                key={type}
                variant={index === 0 ? "default" : "outline"}
                className={index === 0 ? "px-3 py-1 text-sm" : "border-brand/30 bg-brand-soft/60 px-3 py-1 text-sm text-orange-hover"}
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}