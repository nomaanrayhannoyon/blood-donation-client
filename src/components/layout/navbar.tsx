"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { mainNav } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <nav
        aria-label="Main navigation"
        className="container-page grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        <BrandLogo />

        <div className="hidden items-center gap-1 rounded-full border border-border/60 bg-surface/60 p-1 shadow-sm backdrop-blur lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand-soft hover:text-brand-dark motion-reduce:transition-none",
                isActive(item.href) && "bg-brand text-brand-foreground shadow-sm hover:bg-brand hover:text-brand-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm" onClick={() => {
                signOut().then(() => {
                  router.push("/login");
                  router.refresh();
                });
              }}>
                Sign Out
              </Button>
              <Button asChild size="sm">
                <Link href="/register">
                  Join as a Donor
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              {user.role === "admin" && (
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/admin">Admin</Link>
                </Button>
              )}
              {user.role === "volunteer" && (
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/volunteer">Volunteer</Link>
                </Button>
              )}
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">
                  Join as a Donor
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex size-10 items-center justify-center justify-self-end rounded-full border border-border/70 bg-surface/60 text-foreground transition-colors hover:border-brand/40 hover:text-brand motion-reduce:transition-none lg:hidden"
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={cn(
          "origin-top border-t border-border/60 bg-background/95 backdrop-blur-xl transition-all duration-200 motion-reduce:transition-none lg:hidden",
          menuOpen ? "block animate-rise" : "hidden"
        )}
      >
        <div className="container-page space-y-4 py-5">
          <div className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-brand-soft hover:text-brand-dark motion-reduce:transition-none",
                  isActive(item.href) && "bg-brand-soft text-brand-dark"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="grid gap-2 border-t border-border/60 pt-4">
            {user ? (
              <Button asChild variant="outline" className="w-full">
                <Link href="/logout" onClick={() => setMenuOpen(false)}>
                  Sign Out
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" className="w-full">
                <Link href="/login">Sign In</Link>
              </Button>
            )}
            {user ? null : (
              <Button asChild className="w-full">
                <Link href="/register">
                  Join as a Donor
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
