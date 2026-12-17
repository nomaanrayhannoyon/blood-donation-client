import { Badge } from "@/components/ui/badge";
import type { DonationStatus } from "@/types/donation";

const styles: Record<DonationStatus, string> = {
  pending: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  inprogress: "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  done: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  canceled: "border-muted-foreground/30 bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: DonationStatus }) {
  return (
    <Badge variant="outline" className={styles[status]}>
      {status}
    </Badge>
  );
}
