import { CalendarDays, Clock3, Droplet, MapPin } from "lucide-react";

import { StatusBadge } from "@/components/donations/status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { DonationRequest } from "@/types/donation";

export function DonationCard({
  request,
  children,
}: {
  request: DonationRequest;
  children?: React.ReactNode;
}) {
  return (
    <Card className="h-full border-border/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <CardHeader className="gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg">{request.recipientName}</CardTitle>
            <CardDescription>Requested by {request.requester.name}</CardDescription>
          </div>
          <StatusBadge status={request.status} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1">
            <Droplet className="size-3" aria-hidden="true" />
            {request.bloodGroup}
          </Badge>
          <Badge variant="outline">{request.district}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <MapPin className="size-4 text-brand" aria-hidden="true" />
          {request.hospital}, {request.address}
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays className="size-4 text-brand" aria-hidden="true" />
          {new Date(request.donationDate).toLocaleDateString()}
          <Clock3 className="ml-2 size-4 text-brand" aria-hidden="true" />
          {request.donationTime}
        </p>
        {request.message ? <p className="line-clamp-2">{request.message}</p> : null}
        {children ? <div className="pt-2">{children}</div> : null}
      </CardContent>
    </Card>
  );
}
