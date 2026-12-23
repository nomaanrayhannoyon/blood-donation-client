import Link from "next/link";
import { Droplet } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteName, siteTagline } from "@/constants/navigation";

interface BrandLogoProps {
  className?: string;
  inverse?: boolean;
}

export function BrandLogo({ className, inverse = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteName} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-brand-foreground shadow-[0_8px_20px_-10px_var(--brand)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none">
        <Droplet className="size-5 fill-current" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-bold tracking-tight",
            inverse ? "text-foreground" : "text-foreground"
          )}
        >
          {siteName}
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium uppercase tracking-[0.18em]",
            inverse ? "text-muted-foreground" : "text-muted-foreground"
          )}
        >
          {siteTagline}
        </span>
      </span>
    </Link>
  );
}
