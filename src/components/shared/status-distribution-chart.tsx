import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DonationStatus } from "@/types/donation";

const statuses: DonationStatus[] = ["pending", "inprogress", "done", "canceled"];

export function StatusDistributionChart({
  title,
  counts,
  total,
}: {
  title: string;
  counts: Record<DonationStatus, number>;
  total: number;
}) {
  return (
    <Card className="border-border/70">
      <CardHeader>
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {statuses.map((status) => {
          const count = counts[status];
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div key={status} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium capitalize text-foreground">{status}</span>
                <span className="text-muted-foreground">{count} ({pct}%)</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-elevated">
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
