"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/user";

interface LinkItem {
  href: string;
  label: string;
  roles?: UserRole[];
}

const links: LinkItem[] = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/requests", label: "My Requests", roles: ["donor"] },
  { href: "/donations", label: "All Requests" },
  { href: "/donors", label: "Find Donors" },
  { href: "/dashboard/funding", label: "Funding" },
  { href: "/dashboard/volunteer", label: "Volunteer", roles: ["admin", "volunteer"] },
  { href: "/dashboard/admin", label: "Admin", roles: ["admin"] },
  { href: "/dashboard/profile", label: "Profile" },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const visible = links.filter(
    (link) => !link.roles || (user && link.roles.includes(user.role))
  );
  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Dashboard navigation"
      className="flex gap-1 overflow-x-auto border-b border-border bg-card p-2 md:min-h-screen md:w-56 md:shrink-0 md:flex-col md:border-b-0 md:border-r md:p-4"
    >
      <p className="hidden px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground md:block">
        Dashboard
      </p>
      {visible.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive(link.href) ? "page" : undefined}
          className={cn(
            "shrink-0 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand-soft hover:text-brand motion-reduce:transition-none",
            isActive(link.href) && "bg-brand-soft text-brand"
          )}
        >
          {link.label}
        </Link>
      ))}
      <div className="mt-auto pt-4 md:border-t md:border-border">
        <LogoutButton />
      </div>
    </nav>
  );
}
