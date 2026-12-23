"use client";

import { DollarSign, FileHeart, UserCog, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { DonationTrendChart } from "@/components/shared/donation-trend-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { adminService } from "@/services/admin.service";
import type { AdminStats, ChartPeriod } from "@/types/admin";

const loadCharts = (period: ChartPeriod) => adminService.charts(period);

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminService
      .stats()
      .then((data) => {
        setStats(data);
        setError(null);
      })
      .catch((cause) =>
        setError(cause instanceof ApiRequestError ? cause.message : "Could not load statistics")
      );
  }, []);

  if (error) return <p role="alert" className="text-sm text-destructive">{error}</p>;
  if (!stats) return <Skeleton className="h-64 w-full rounded-2xl" />;

  return (
    <div className="space-y-6 animate-rise">
      <div>
        <p className="eyebrow">Platform overview</p>
        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight">Admin overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time statistics across users, donations and funding.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border/70">
          <CardHeader className="flex-row items-center gap-3 pb-2">
            <Users className="size-5 text-brand" aria-hidden="true" />
            <CardTitle className="text-sm text-muted-foreground">Total users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{stats.users.total}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats.users.donors} donors · {stats.users.volunteers} volunteers · {stats.users.blocked} blocked
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70">
          <CardHeader className="flex-row items-center gap-3 pb-2">
            <FileHeart className="size-5 text-brand" aria-hidden="true" />
            <CardTitle className="text-sm text-muted-foreground">Donation requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{stats.requests.total}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats.requests.pending} pending · {stats.requests.inprogress} in progress · {stats.requests.done} done
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70">
          <CardHeader className="flex-row items-center gap-3 pb-2">
            <DollarSign className="size-5 text-brand" aria-hidden="true" />
            <CardTitle className="text-sm text-muted-foreground">Total funding</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-brand">
              {stats.funding.totalAmount.toLocaleString()} {stats.funding.currency}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats.funding.completedDonations} completed donations
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border/70">
          <CardHeader><CardTitle className="text-base font-semibold">Requests by status</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {(["pending", "inprogress", "done", "canceled"] as const).map((status) => {
              const count = stats.requests[status];
              const pct = stats.requests.total > 0 ? Math.round((count / stats.requests.total) * 100) : 0;
              return (
                <div key={status} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium capitalize text-foreground">{status}</span>
                    <span className="text-muted-foreground">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-elevated">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
        <DonationTrendChart title="Donation request trend" fetcher={loadCharts} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/dashboard/admin/users"
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:bg-brand-soft"
        >
          <UserCog className="size-4 text-brand" aria-hidden="true" />
          Manage users
        </Link>
        <Link
          href="/dashboard/admin/requests"
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:bg-brand-soft"
        >
          <FileHeart className="size-4 text-brand" aria-hidden="true" />
          Manage requests
        </Link>
      </div>
    </div>
  );
}
