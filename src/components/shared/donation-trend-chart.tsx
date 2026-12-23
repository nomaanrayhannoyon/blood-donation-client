"use client";

import { useEffect, useState } from "react";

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
import type { ChartPeriod, DonationChart } from "@/types/admin";

const periods: { value: ChartPeriod; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export function DonationTrendChart({
  title,
  fetcher,
}: {
  title: string;
  fetcher: (period: ChartPeriod) => Promise<DonationChart>;
}) {
  const [period, setPeriod] = useState<ChartPeriod>("daily");
  const [chart, setChart] = useState<DonationChart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetcher(period)
      .then((data) => {
        if (active) setChart(data);
      })
      .catch((cause) => {
        if (active) {
          setChart(null);
          setError(
            cause instanceof ApiRequestError ? cause.message : "Could not load donation chart"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetcher, period]);

  const points = chart?.points ?? [];
  const max = Math.max(1, ...points.map((point) => point.count));

  return (
    <Card className="border-border/70">
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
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
      <CardContent>
        {loading ? (
          <Skeleton className="h-52 w-full rounded-xl" />
        ) : error ? (
          <p role="alert" className="text-sm text-destructive">{error}</p>
        ) : points.length === 0 ? (
          <p className="flex h-52 items-center justify-center text-sm text-muted-foreground">
            No donation requests recorded for this period.
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex h-48 items-end gap-2 border-b border-border pb-2 sm:gap-3">
              {points.map((point) => (
                <div
                  key={point.label}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  title={`${point.label}: ${point.count} request(s)`}
                >
                  <span className="mb-1 text-[11px] font-semibold text-foreground">
                    {point.count}
                  </span>
                  <div
                    className="w-full max-w-3xl rounded-t-md bg-brand transition-all duration-300 hover:bg-orange-hover motion-reduce:transition-none"
                    style={{ height: `${Math.max(6, (point.count / max) * 100)}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 overflow-x-auto sm:gap-3">
              {points.map((point) => (
                <span
                  key={point.label}
                  className="min-w-0 flex-1 truncate text-center text-[10px] text-muted-foreground"
                  title={point.label}
                >
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
