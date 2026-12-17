"use client";

import { DollarSign, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import type { FundingMethod, FundingRecord, FundingStats } from "@/types/funding";

export function FundingPanel() {
  const [stats, setStats] = useState<FundingStats | null>(null);
  const [records, setRecords] = useState<FundingRecord[]>([]);
  const [page, setPage] = useState(1);
  const [amount, setAmount] = useState("10");
  const [method, setMethod] = useState<FundingMethod>("stripe");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fundingService.stats().then(setStats).catch(() => undefined);
  }, []);

  useEffect(() => {
    fundingService
      .history({ page, limit: 10 })
      .then((data) => setRecords(data.items))
      .catch((cause) =>
        setError(cause instanceof ApiRequestError ? cause.message : "Could not load funding history")
      );
  }, [page]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("status") !== "success") return;
    const transactionId = params.get("transaction_id");
    const reference = params.get("session_id") ?? params.get("val_id");
    if (!transactionId || !reference) return;
    const methodFromUrl: FundingMethod = params.get("session_id") ? "stripe" : "sslcommerz";
    setBusy(true);
    fundingService
      .verify({ method: methodFromUrl, reference, transactionId })
      .then(() => setNotice("Payment verified. Thank you for your support!"))
      .catch((cause) => setError(cause instanceof ApiRequestError ? cause.message : "Could not verify payment"))
      .finally(() => setBusy(false));
  }, []);

  async function give() {
    setBusy(true);
    setError(null);
    try {
      const value = Number(amount);
      const result = await fundingService.checkout({ amount: value, method });
      window.location.assign(result.url);
    } catch (cause) {
      setError(cause instanceof ApiRequestError ? cause.message : "Could not start checkout");
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Funding</h1>
        <p className="text-sm text-muted-foreground">Support the mission and review contribution history.</p>
      </div>

      {stats ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total funding</CardTitle></CardHeader><CardContent className="text-2xl font-bold text-brand">{stats.totalAmount} {stats.currency}</CardContent></Card>
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Completed donations</CardTitle></CardHeader><CardContent className="text-2xl font-bold">{stats.completedDonations}</CardContent></Card>
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm">All contributions</CardTitle></CardHeader><CardContent className="text-2xl font-bold">{stats.totalDonations}</CardContent></Card>
        </div>
      ) : null}

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><DollarSign className="size-5 text-brand" />Give funds</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input id="amount" type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Payment method</Label>
            <Select value={method} onValueChange={(value) => setMethod(value as FundingMethod)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="stripe">Stripe (card)</SelectItem><SelectItem value="sslcommerz">SSLCommerz</SelectItem></SelectContent>
            </Select>
          </div>
          <Button onClick={give} disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            Continue to payment
          </Button>
        </CardContent>
      </Card>

      {error ? <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p> : null}
      {notice ? <p role="status" className="rounded-md bg-emerald-500/10 p-3 text-sm text-emerald-700">{notice}</p> : null}

      <Card>
        <CardHeader><CardTitle>Funding history</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Donor</TableHead><TableHead>Amount</TableHead><TableHead>Method</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.donorName}</TableCell>
                    <TableCell>{record.amount} {record.currency}</TableCell>
                    <TableCell>{record.method}</TableCell>
                    <TableCell>{new Date(record.createdAt).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {records.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No contributions recorded yet.</p> : null}
          <div className="mt-4 flex justify-center gap-3">
            <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <Button variant="outline" onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
