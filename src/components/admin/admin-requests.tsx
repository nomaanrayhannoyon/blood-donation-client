"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { DonationFilters } from "@/components/donations/donation-filters";
import { StatusBadge } from "@/components/donations/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { adminService } from "@/services/admin.service";
import type { DonationListQuery, DonationRequest, DonationStatus } from "@/types/donation";

const statuses: DonationStatus[] = ["pending", "inprogress", "done", "canceled"];

export function AdminRequests() {
  const [query, setQuery] = useState<DonationListQuery>({ page: 1, limit: 10 });
  const [items, setItems] = useState<DonationRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);

  function load() {
    adminService
      .allRequests(query)
      .then((data) => {
        setItems(data.items);
        setTotal(data.total);
        setError(null);
      })
      .catch((cause) =>
        setError(cause instanceof ApiRequestError ? cause.message : "Could not load requests")
      );
  }

  useEffect(load, [query]);

  async function changeStatus(id: string, status: DonationStatus) {
    try {
      await adminService.setRequestStatus(id, status);
      load();
    } catch (cause) {
      setError(cause instanceof ApiRequestError ? cause.message : "Could not update status");
    }
  }

  const pages = Math.max(1, Math.ceil(total / (query.limit ?? 10)));

  return (
    <Card>
      <CardHeader><CardTitle>All donation requests ({total})</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <DonationFilters onApply={(filters) => setQuery({ ...filters, page: 1, limit: 10 })} />
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Recipient</TableHead><TableHead>Blood</TableHead><TableHead>Location</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead>Manage</TableHead></TableRow></TableHeader>
            <TableBody>
              {items.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium"><Link href={`/donations/${request.id}`} className="hover:text-brand">{request.recipientName}</Link></TableCell>
                  <TableCell>{request.bloodGroup}</TableCell>
                  <TableCell>{request.district}, {request.upazila}</TableCell>
                  <TableCell>{new Date(request.donationDate).toLocaleDateString()}</TableCell>
                  <TableCell><StatusBadge status={request.status} /></TableCell>
                  <TableCell>
                    <Select value={request.status} onValueChange={(value) => changeStatus(request.id, value as DonationStatus)}>
                      <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                      <SelectContent>{statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}</SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {items.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No requests found.</p> : null}
        {pages > 1 ? (
          <div className="flex justify-center gap-3">
            <Button variant="outline" disabled={(query.page ?? 1) <= 1} onClick={() => setQuery({ ...query, page: (query.page ?? 1) - 1 })}>Previous</Button>
            <span className="py-2 text-sm text-muted-foreground">Page {query.page ?? 1} of {pages}</span>
            <Button variant="outline" disabled={(query.page ?? 1) >= pages} onClick={() => setQuery({ ...query, page: (query.page ?? 1) + 1 })}>Next</Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
