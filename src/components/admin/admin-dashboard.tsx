"use client";

import { DollarSign, FileHeart, UserCog, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { adminService } from "@/services/admin.service";
import type { AdminStats, ChartPeriod, DonationChart } from "@/types/admin";

const periods: { value: ChartPeriod; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<ChartPeriod>("daily");
  const [chart, setChart] = useState<DonationChart | null>(null);
  const [chartLoading, setChartLoading] = useState(true);
  const [chartError, setChartError] = useState<string | null>(null);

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

  useEffect(() => {
    let active = true;
    setChartLoading(true);
    setChartError(null);
    adminService
      .charts(period)
      .then((data) => {
        if (active) setChart(data);
      })
      .catch((cause) => {
        if (active) {
          setChart(null);
          setChartError(
            cause instanceof ApiRequestError ? cause.message : "Could not load donation chart"
          );
        }
      })
      .finally(() => {
        if (active) setChartLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period]);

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
      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Donation request trends</CardTitle>
          <Select value={period} onValueChange={(value) => setPeriod(value as ChartPeriod)}>
            <SelectTrigger className="w-36" aria-label="Chart period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periods.map((item) => (
                <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent className="h-72">
          {chartLoading ? (
            <Skeleton className="h-full w-full rounded-xl" />
          ) : chartError ? (
            <p role="alert" className="text-sm text-destructive">{chartError}</p>
          ) : !chart || chart.points.length === 0 ? (
            <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No donation requests recorded yet.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart.points}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="var(--brand)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
