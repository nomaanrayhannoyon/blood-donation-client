"use client";

import { DollarSign, FileHeart, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { DonationTrendChart } from "@/components/shared/donation-trend-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { volunteerService } from "@/services/volunteer.service";
import type { ChartPeriod, VolunteerStats as VolunteerStatsData } from "@/types/admin";

const loadCharts = (period: ChartPeriod) => volunteerService.charts(period);

export function VolunteerStats() {
  const [stats, setStats] = useState<VolunteerStatsData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    volunteerService
      .stats()
      .then((data) => {
        setStats(data);
        setError(null);
      })
      .catch((cause) =>
        setError(cause instanceof ApiRequestError ? cause.message : "Could not load statistics")
      );
  }, []);

  if (error) {
    return <p role="alert" className="text-sm text-destructive">{error}</p>;
  }
  if (!stats) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <Skeleton key={key} className="h-28 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
    <div className="grid gap-4 sm:grid-cols-3">
      <Card>
        <CardHeader className="flex-row items-center gap-3 pb-2">
          <Users className="size-5 text-brand" />
          <CardTitle className="text-sm">Registered donors</CardTitle>
        </CardHeader>
        <CardContent className="text-2xl font-bold">{stats.donors}</CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-center gap-3 pb-2">
          <FileHeart className="size-5 text-brand" />
          <CardTitle className="text-sm">Donation requests</CardTitle>
        </CardHeader>
        <CardContent className="text-2xl font-bold">{stats.requests}</CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-center gap-3 pb-2">
          <DollarSign className="size-5 text-brand" />
          <CardTitle className="text-sm">Total funding</CardTitle>
        </CardHeader>
        <CardContent className="text-2xl font-bold text-brand">
          {stats.funding} {stats.currency}
        </CardContent>
      </Card>
    </div>
    <DonationTrendChart title="Donation request trend" fetcher={loadCharts} />
    </div>
  );
}
