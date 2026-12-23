"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { getDashboardPath } from "@/constants/navigation";
import { useAuth } from "@/contexts/auth-context";
import type { UserRole } from "@/types/user";

export function RoleGuard({
  roles,
  children,
}: {
  roles: UserRole[];
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const allowed = !!user && roles.includes(user.role);

  useEffect(() => {
    if (isLoading || allowed) return;
    // Role comes from the authenticated database user, not from the route.
    router.replace(user ? getDashboardPath(user.role) : "/login");
  }, [isLoading, allowed, user, router]);

  if (isLoading || !allowed) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-brand" aria-label="Loading" />
      </div>
    );
  }
  return <>{children}</>;
}
