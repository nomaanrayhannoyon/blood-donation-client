"use client";

import { Droplet, Loader2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationRequestDetail } from "@/types/donation";

export function DonateDialog({
  request,
  onDonated,
}: {
  request: DonationRequestDetail;
  onDonated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      await donationService.donate(request.id);
      setOpen(false);
      onDonated();
    } catch (cause) {
      setError(cause instanceof ApiRequestError ? cause.message : "Could not confirm donation");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <Droplet aria-hidden="true" />
          Donate now
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm your donation</DialogTitle>
          <DialogDescription>
            You are committing to donate {request.bloodGroup} for {request.recipientName} at{" "}
            {request.hospital} on {new Date(request.donationDate).toLocaleDateString()} at{" "}
            {request.donationTime}. The request will move to inprogress.
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={confirm} disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            Confirm donation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
