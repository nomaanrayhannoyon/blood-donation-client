"use client";

import { CalendarDays, Clock3, Droplet, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { DonateDialog } from "@/components/donations/donate-dialog";
import { RequestPdfButton } from "@/components/donations/request-pdf-button";
import { StatusBadge } from "@/components/donations/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationRequestDetail } from "@/types/donation";

export function DonationDetail({ id }: { id: string }) {
  const { user } = useAuth();
  const [request, setRequest] = useState<DonationRequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    donationService
      .getById(id)
      .then((data) => {
        if (active) setRequest(data);
      })
      .catch((cause) => {
        if (active) setError(cause instanceof ApiRequestError ? cause.message : "Could not load request");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function setStatus(status: "done" | "canceled") {
    if (!request) return;
    setBusy(true);
    setActionError(null);
    try {
      const updated = await donationService.updateMine(request.id, { status });
      setRequest(updated);
    } catch (cause) {
      setActionError(cause instanceof ApiRequestError ? cause.message : "Could not update status");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!request) return;
    setBusy(true);
    setActionError(null);
    try {
      await donationService.deleteMine(request.id);
      window.location.href = "/dashboard/requests";
    } catch (cause) {
      setActionError(cause instanceof ApiRequestError ? cause.message : "Could not delete request");
      setBusy(false);
    }
  }

  if (loading) return <Skeleton className="mx-auto h-96 w-full max-w-3xl rounded-xl" />;
  if (error || !request) {
    return (
      <div className="container-page py-16">
        <p role="alert" className="text-sm text-destructive">{error ?? "Request not found"}</p>
        <Button asChild className="mt-4" variant="outline"><Link href="/donations">Back to requests</Link></Button>
      </div>
    );
  }

  const isOwner = user?.email === request.requester.email;

  return (
    <div className="container-page py-12">
      <Card className="mx-auto max-w-3xl">
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-2xl">{request.recipientName}</CardTitle>
              <CardDescription>Requested by {request.requester.name}</CardDescription>
            </div>
            <StatusBadge status={request.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <p className="flex items-center gap-2"><Droplet className="size-4 text-brand" />{request.bloodGroup}</p>
            <p className="flex items-center gap-2"><MapPin className="size-4 text-brand" />{request.district}, {request.upazila}</p>
            <p className="flex items-center gap-2"><CalendarDays className="size-4 text-brand" />{new Date(request.donationDate).toLocaleDateString()}</p>
            <p className="flex items-center gap-2"><Clock3 className="size-4 text-brand" />{request.donationTime}</p>
            <p className="sm:col-span-2"><strong>Hospital:</strong> {request.hospital}</p>
            <p className="sm:col-span-2"><strong>Address:</strong> {request.address}</p>
            {request.message ? <p className="sm:col-span-2"><strong>Message:</strong> {request.message}</p> : null}
            <p className="flex items-center gap-2"><Mail className="size-4 text-brand" />{request.requester.email}</p>
            {request.requester.phone ? (
              <p className="flex items-center gap-2"><Phone className="size-4 text-brand" />{request.requester.phone}</p>
            ) : null}
          </div>

          {actionError ? (
            <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{actionError}</p>
          ) : null}

          <div className="flex flex-wrap gap-3 border-t pt-5">
            {request.status === "pending" && user?.role === "donor" && !isOwner ? (
              <DonateDialog request={request} onDonated={() => window.location.reload()} />
            ) : null}
            {isOwner && request.status === "pending" ? (
              <>
                <Button asChild variant="outline"><Link href={`/dashboard/requests/${request.id}/edit`}>Edit</Link></Button>
                <Button variant="destructive" onClick={remove} disabled={busy}>Delete</Button>
              </>
            ) : null}
            {isOwner && request.status === "inprogress" ? (
              <>
                <Button onClick={() => setStatus("done")} disabled={busy}>Mark as done</Button>
                <Button variant="outline" onClick={() => setStatus("canceled")} disabled={busy}>Cancel request</Button>
              </>
            ) : null}
            <RequestPdfButton request={request} />
            <Button asChild variant="ghost"><Link href="/donations">Back</Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
