"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { DashboardIdentity } from "@/components/dashboard/dashboard-identity";
import { BrandLogo } from "@/components/shared/brand-logo";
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
      className="flex gap-1 overflow-x-auto border-b border-border/60 bg-sidebar/85 p-2 backdrop-blur-xl md:min-h-screen md:w-64 md:shrink-0 md:flex-col md:border-b-0 md:border-r md:p-5"
    >
      <div className="hidden px-2 pb-6 pt-1 md:block">
        <BrandLogo />
        <p className="eyebrow mt-6">Dashboard</p>
      </div>
      {visible.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive(link.href) ? "page" : undefined}
          className={cn(
            "shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-all hover:bg-brand-soft hover:text-orange-hover motion-reduce:transition-none",
            isActive(link.href) && "bg-brand text-brand-foreground shadow-[0_8px_20px_-10px_var(--brand)] hover:bg-brand hover:text-brand-foreground"
          )}
        >
          {link.label}
        </Link>
      ))}
      <div className="mt-auto hidden border-t border-border/70 pt-4 md:block">
        <DashboardIdentity showEmail />
      </div>
    </nav>
  );
}
