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

export function MyRequests() {
  const [query, setQuery] = useState<DonationListQuery>({ page: 1, limit: 6 });
  const [items, setItems] = useState<DonationRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    donationService
      .listMine(query)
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

  async function remove(id: string) {
    if (!window.confirm("Delete this request?")) return;
    setActionError(null);
    try {
      await donationService.deleteMine(id);
      setQuery({ ...query });
    } catch (cause) {
      setActionError(cause instanceof ApiRequestError ? cause.message : "Could not delete request");
    }
  }

  const pages = Math.max(1, Math.ceil(total / (query.limit ?? 6)));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold">My requests</h1>
          <p className="text-sm text-muted-foreground">{total} request(s) found</p>
        </div>
        <Button asChild><Link href="/dashboard/requests/new">New request</Link></Button>
      </div>

      <DonationFilters onApply={(filters) => setQuery({ ...filters, page: 1, limit: 6 })} />
      {actionError ? <p role="alert" className="text-sm text-destructive">{actionError}</p> : null}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1, 2, 3].map((key) => <Skeleton key={key} className="h-48 rounded-xl" />)}
        </div>
      ) : error ? (
        <p role="alert" className="text-sm text-destructive">{error}</p>
      ) : items.length === 0 ? (
        <EmptyState
          title="No requests yet"
          description="Create your first request to ask the community for help."
          action={<Button asChild><Link href="/dashboard/requests/new">New request</Link></Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((request) => (
            <DonationCard key={request.id} request={request}>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline"><Link href={`/donations/${request.id}`}>Details</Link></Button>
                {request.status === "pending" ? (
                  <>
                    <Button asChild size="sm" variant="outline"><Link href={`/dashboard/requests/${request.id}/edit`}>Edit</Link></Button>
                    <Button size="sm" variant="destructive" onClick={() => remove(request.id)}>Delete</Button>
                  </>
                ) : null}
              </div>
            </DonationCard>
          ))}
        </div>
      )}

      {pages > 1 ? (
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" disabled={(query.page ?? 1) <= 1} onClick={() => setQuery({ ...query, page: (query.page ?? 1) - 1 })}>Previous</Button>
          <span className="text-sm text-muted-foreground">Page {query.page ?? 1} of {pages}</span>
          <Button variant="outline" disabled={(query.page ?? 1) >= pages} onClick={() => setQuery({ ...query, page: (query.page ?? 1) + 1 })}>Next</Button>
        </div>
      ) : null}
    </div>
  );
}
