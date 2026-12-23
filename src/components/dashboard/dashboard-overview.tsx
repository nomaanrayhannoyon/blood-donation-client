"use client";

import { ArrowRight, Droplets, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { DonationCard } from "@/components/donations/donation-card";
import { StatusDistributionChart } from "@/components/shared/status-distribution-chart";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationRequest } from "@/types/donation";

export function DashboardOverview() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.role !== "donor") {
      setLoading(false);
      return;
    }
    let active = true;
    donationService
      .listMine({ page: 1, limit: 100 })
      .then((data) => {
        if (active) setRequests(data.items);
      })
      .catch((cause) => {
        if (active) {
          setError(cause instanceof ApiRequestError ? cause.message : "Could not load requests");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.role]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold">Welcome back{user ? `, ${user.name}` : ""}</h1>
        <p className="mt-1 text-muted-foreground">Your donation activity at a glance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/donations" className="rounded-xl border bg-card p-5 transition-colors hover:border-brand/40">
          <Droplets className="size-6 text-brand" aria-hidden="true" />
          <p className="mt-3 font-semibold">Browse requests</p>
          <p className="mt-1 text-sm text-muted-foreground">Find people who need your blood group.</p>
        </Link>
        <Link href="/donors" className="rounded-xl border bg-card p-5 transition-colors hover:border-brand/40">
          <Users className="size-6 text-brand" aria-hidden="true" />
          <p className="mt-3 font-semibold">Find donors</p>
          <p className="mt-1 text-sm text-muted-foreground">Search verified donors near you.</p>
        </Link>
        {user?.role === "donor" ? (
          <Link href="/dashboard/requests/new" className="rounded-xl border bg-card p-5 transition-colors hover:border-brand/40">
            <ArrowRight className="size-6 text-brand" aria-hidden="true" />
            <p className="mt-3 font-semibold">Create a request</p>
            <p className="mt-1 text-sm text-muted-foreground">Ask the community for help.</p>
          </Link>
        ) : null}
      </div>

      {user?.role === "donor" ? (
        <StatusDistributionChart
          title="My requests by status"
          counts={{
            pending: requests.filter((r) => r.status === "pending").length,
            inprogress: requests.filter((r) => r.status === "inprogress").length,
            done: requests.filter((r) => r.status === "done").length,
            canceled: requests.filter((r) => r.status === "canceled").length,
          }}
          total={requests.length}
        />
      ) : null}

      {user?.role === "donor" ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent requests</h2>
            <Link href="/dashboard/requests" className="text-sm font-medium text-brand hover:underline">
              View all
            </Link>
          </div>
          {loading ? (
            <div className="grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((key) => (
                <Skeleton key={key} className="h-48 w-full rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <p role="alert" className="text-sm text-destructive">{error}</p>
          ) : requests.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-card p-8 text-center text-muted-foreground">
              No requests yet. Create your first request to get started.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {requests.slice(0, 3).map((request) => (
                <DonationCard key={request.id} request={request} />
              ))}
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
