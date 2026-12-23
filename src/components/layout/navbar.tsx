"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserProfileMenu } from "@/components/shared/user-profile-menu";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/constants/navigation";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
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
                "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand/10 hover:text-brand-text motion-reduce:transition-none",
                isActive(item.href) && "bg-brand/20 text-brand-text"
              )}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          <ThemeToggle />
          {user ? (
            <UserProfileMenu />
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
          className="inline-flex size-10 items-center justify-center justify-self-end rounded-full border border-border/70 bg-surface/60 text-foreground transition-colors hover:border-brand/50 hover:text-brand-text motion-reduce:transition-none lg:hidden"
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
                  "rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-brand/10 hover:text-brand-text motion-reduce:transition-none",
                  isActive(item.href) && "bg-brand/20 text-brand-text"
                )}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-4">
            <ThemeToggle />
            {user ? (
              <UserProfileMenu className="flex-1 justify-center" />
            ) : (
              <div className="flex flex-1 gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/login" onClick={() => setMenuOpen(false)}>
                    Sign In
                  </Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/register" onClick={() => setMenuOpen(false)}>
                    Join as a Donor
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
