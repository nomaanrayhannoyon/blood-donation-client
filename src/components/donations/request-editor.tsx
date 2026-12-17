"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { DonationForm } from "@/components/donations/donation-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type { DonationRequestDetail } from "@/types/donation";

export function RequestEditor({ id }: { id?: string }) {
  const router = useRouter();
  const [initial, setInitial] = useState<DonationRequestDetail | undefined>();
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    donationService
      .getById(id)
      .then((data) => {
        if (active) setInitial(data);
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

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link href="/dashboard/requests" className="text-sm font-medium text-brand hover:underline">
        ← Back to my requests
      </Link>
      <Card>
        <CardHeader><CardTitle>{id ? "Edit request" : "New donation request"}</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-96 w-full" />
          ) : error ? (
            <p role="alert" className="text-sm text-destructive">{error}</p>
          ) : (
            <DonationForm
              initial={initial}
              onSaved={() => router.push("/dashboard/requests")}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
