"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function DashboardIdentity({
  className,
  showEmail = false,
}: {
  className?: string;
  showEmail?: boolean;
}) {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <Avatar className="size-9 shrink-0">
        <AvatarImage src={user.image ?? undefined} alt={user.name} />
        <AvatarFallback className="bg-brand-soft text-xs font-bold text-brand-text">
          {initials(user.name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-text">
            {user.role}
          </span>
          {showEmail ? (
            <span className="truncate text-[11px] text-muted-foreground">{user.email}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
