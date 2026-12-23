"use client";

import { CheckCircle2, DollarSign, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ApiRequestError } from "@/lib/api";
import { fundingService } from "@/services/funding.service";
import type { FundingRecord, FundingStats } from "@/types/funding";

const PAGE_SIZE = 10;

const STATUS_MESSAGES: Record<string, string> = {
  failed: "Payment failed. No funds were deducted, or the gateway declined the transaction.",
  cancelled: "Payment was cancelled. You can try again whenever you are ready.",
  canceled: "Payment was cancelled. You can try again whenever you are ready.",
  error: "Payment could not be verified. Please check your funding history before retrying.",
};

function errorMessage(cause: unknown, fallback: string): string {
  return cause instanceof ApiRequestError ? cause.message : fallback;
}

export function FundingPanel() {
  const router = useRouter();
  const [stats, setStats] = useState<FundingStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [records, setRecords] = useState<FundingRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [amount, setAmount] = useState("10");
  const [amountError, setAmountError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      setStats(await fundingService.stats());
    } catch (cause) {
      setStatsError(errorMessage(cause, "Could not load funding statistics"));
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadHistory = useCallback(async (targetPage: number) => {
    setHistoryLoading(true);
    setHistoryError(null);
    try {
      const data = await fundingService.history({ page: targetPage, limit: PAGE_SIZE });
      setRecords(data.items);
      setTotal(data.total);
    } catch (cause) {
      setHistoryError(errorMessage(cause, "Could not load funding history"));
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  useEffect(() => {
    void loadHistory(page);
  }, [loadHistory, page]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    if (!status) return;

    const clearParams = () => router.replace("/dashboard/funding");

    if (status !== "success") {
      setError(STATUS_MESSAGES[status] ?? STATUS_MESSAGES.error);
      clearParams();
      return;
    }

    const valId = params.get("val_id");
    const tranId = params.get("tran_id") ?? params.get("transaction_id");
    if (!valId || !tranId) {
      setError("Payment return is missing verification details.");
      clearParams();
      return;
    }

    setBusy(true);
    fundingService
      .verify({ val_id: valId, tran_id: tranId })
      .then(async () => {
        setNotice("Payment verified. Thank you for supporting VitalDrop.");
        setError(null);
        setPage(1);
        await Promise.all([loadStats(), loadHistory(1)]);
      })
      .catch((cause) =>
        setError(errorMessage(cause, "Could not verify your payment"))
      )
      .finally(() => {
        setBusy(false);
        clearParams();
      });
  }, [loadHistory, loadStats, router]);

  async function give() {
    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric < 1 || numeric > 1_000_000) {
      setAmountError("Enter an amount between 1 and 1,000,000 BDT.");
      return;
    }
    setAmountError(null);
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const result = await fundingService.checkout({
        amount: numeric,
        method: "sslcommerz",
      });
      window.location.assign(result.url);
    } catch (cause) {
      setError(errorMessage(cause, "Could not start checkout"));
      setBusy(false);
    }
  }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Community support</p>
        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight">Funding</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Support the mission and review verified contribution history.
        </p>
      </div>

      {statsLoading ? (
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((key) => <Skeleton key={key} className="h-28 rounded-xl" />)}
        </div>
      ) : statsError ? (
        <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
          {statsError}
        </p>
      ) : stats ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total funding</CardTitle></CardHeader>
            <CardContent className="text-2xl font-bold text-brand">
              {stats.totalAmount.toLocaleString()} {stats.currency}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Completed donations</CardTitle></CardHeader>
            <CardContent className="text-2xl font-bold">{stats.completedDonations}</CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">All contributions</CardTitle></CardHeader>
            <CardContent className="text-2xl font-bold">{stats.totalDonations}</CardContent>
          </Card>
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="size-5 text-brand" aria-hidden="true" />
            Give funds
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (BDT)</Label>
            <Input
              id="amount"
              type="number"
              min="1"
              max="1000000"
              step="0.01"
              value={amount}
              aria-invalid={!!amountError}
              onChange={(event) => {
                setAmount(event.target.value);
                setAmountError(null);
              }}
            />
            {amountError ? <p className="text-sm text-destructive">{amountError}</p> : null}
          </div>
          <p className="text-sm text-muted-foreground sm:col-span-1">
            Payments are processed securely by SSLCommerz.
          </p>
          <Button onClick={give} disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            Continue to payment
          </Button>
        </CardContent>
      </Card>

      {error ? (
        <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p role="status" className="flex items-center gap-2 rounded-xl border border-border bg-brand-soft p-4 text-sm font-medium text-foreground">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      ) : null}

      <Card>
        <CardHeader><CardTitle>Funding history</CardTitle></CardHeader>
        <CardContent>
          {historyLoading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((key) => <Skeleton key={key} className="h-12 w-full rounded-lg" />)}
            </div>
          ) : historyError ? (
            <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
              {historyError}
            </p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Donor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.donorName}</TableCell>
                        <TableCell>{record.amount.toLocaleString()} {record.currency}</TableCell>
                        <TableCell>{record.method}</TableCell>
                        <TableCell>{new Date(record.createdAt).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {records.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No contributions recorded yet.</p>
              ) : null}
              {pages > 1 ? (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">Page {page} of {pages}</span>
                  <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>
                    Next
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
