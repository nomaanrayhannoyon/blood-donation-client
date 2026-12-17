"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { DonationCard } from "@/components/donations/donation-card";
import { DonationFilters } from "@/components/donations/donation-filters";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationListQuery, DonationRequest } from "@/types/donation";

export function PublicDonations() {
  const [query, setQuery] = useState<DonationListQuery>({ page: 1, limit: 9 });
  const [items, setItems] = useState<DonationRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    donationService
      .listPublic(query)
      .then((data) => {
        if (!active) return;
        setItems(data.items);
        setTotal(data.total);
        setError(null);
      })
      .catch((cause) => {
        if (active) setError(cause instanceof ApiRequestError ? cause.message : "Could not load requests");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query]);

  const pages = Math.max(1, Math.ceil(total / (query.limit ?? 9)));

  return (
    <div className="container-page space-y-8 py-12">
      <div>
        <h1 className="font-heading text-3xl font-bold">Donation requests</h1>
        <p className="mt-2 text-muted-foreground">
          Browse open requests and help someone in your community.
        </p>
      </div>
      <DonationFilters
        onApply={(filters) =>
          setQuery({ ...filters, status: undefined, page: 1, limit: 9 })
        }
      />
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <Skeleton key={key} className="h-52 rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <p role="alert" className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">{error}</p>
      ) : items.length === 0 ? (
        <EmptyState
          title="No open requests"
          description="Try different filters or check back soon."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((request) => (
            <DonationCard key={request.id} request={request}>
              <Link href={`/donations/${request.id}`} className="text-sm font-semibold text-brand hover:underline">
                View details →
              </Link>
            </DonationCard>
          ))}
        </div>
      )}
      {pages > 1 ? (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            disabled={(query.page ?? 1) <= 1}
            onClick={() => setQuery({ ...query, page: (query.page ?? 1) - 1 })}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {query.page ?? 1} of {pages}
          </span>
          <Button
            variant="outline"
            disabled={(query.page ?? 1) >= pages}
            onClick={() => setQuery({ ...query, page: (query.page ?? 1) + 1 })}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
