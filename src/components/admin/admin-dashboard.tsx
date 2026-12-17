"use client";

import { DollarSign, FileHeart, UserCog, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { adminService } from "@/services/admin.service";
import type { AdminStats } from "@/types/admin";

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
  if (!stats) return <Skeleton className="h-96 w-full rounded-xl" />;

  const requestData = Object.entries(stats.requests)
    .filter(([key]) => key !== "total")
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Admin overview</h1>
        <p className="text-sm text-muted-foreground">Platform-wide statistics.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardHeader className="flex-row items-center gap-3 pb-2"><Users className="size-5 text-brand" /><CardTitle className="text-sm">{stats.users.total} users</CardTitle></CardHeader><CardContent className="text-xs text-muted-foreground">{stats.users.donors} donors · {stats.users.volunteers} volunteers · {stats.users.blocked} blocked</CardContent></Card>
        <Card><CardHeader className="flex-row items-center gap-3 pb-2"><FileHeart className="size-5 text-brand" /><CardTitle className="text-sm">{stats.requests.total} requests</CardTitle></CardHeader><CardContent className="text-xs text-muted-foreground">{stats.requests.pending} pending · {stats.requests.inprogress} in progress</CardContent></Card>
        <Card><CardHeader className="flex-row items-center gap-3 pb-2"><DollarSign className="size-5 text-brand" /><CardTitle className="text-sm">{stats.funding.totalAmount} {stats.funding.currency}</CardTitle></CardHeader><CardContent className="text-xs text-muted-foreground">{stats.funding.completedDonations} completed donations</CardContent></Card>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/admin/users" className="inline-flex items-center gap-2 rounded-md border bg-card px-4 py-2 text-sm font-medium hover:border-brand/40"><UserCog className="size-4 text-brand" />Manage users</Link>
        <Link href="/dashboard/admin/requests" className="inline-flex items-center gap-2 rounded-md border bg-card px-4 py-2 text-sm font-medium hover:border-brand/40"><FileHeart className="size-4 text-brand" />Manage requests</Link>
      </div>
      <Card>
        <CardHeader><CardTitle>Donation requests by status</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={requestData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="var(--brand)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
