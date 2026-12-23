import { Badge } from "@/components/ui/badge";
import type { DonationStatus } from "@/types/donation";

const styles: Record<DonationStatus, string> = {
  pending: "border-brand/40 bg-brand-soft text-orange-hover",
  inprogress: "border-orange-hover/50 bg-elevated text-foreground",
  done: "border-brand/60 bg-brand/20 text-orange-hover",
  canceled: "border-border bg-elevated text-muted-foreground",
};

export function StatusBadge({ status }: { status: DonationStatus }) {
  return (
    <Badge variant="outline" className={styles[status]}>
      {status}
    </Badge>
  );
}
