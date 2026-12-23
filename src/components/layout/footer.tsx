import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Separator } from "@/components/ui/separator";
import { contactDetails, footerNav, siteTagline } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-[#080808] text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-[26rem] rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-orange-hover/5 blur-3xl" />

      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <BrandLogo inverse />
            <p className="mt-6 max-w-xs text-sm leading-7 text-muted-foreground">
              A community network that makes giving blood simple, visible, and
              life-changing for the people who need it most.
            </p>
          </div>

          {footerNav.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/85">
                {section.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-orange-hover"
                    >
                      {item.label}
                      <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/85">
              Stay in touch
            </h3>
            <ul className="mt-5 space-y-3">
              {contactDetails.slice(0, 2).map((detail) => (
                <li key={detail.label}>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-orange-hover"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">{detail.value}</span>
                  )}
                </li>
              ))}
              <li className="text-sm text-muted-foreground">{siteTagline}</li>
            </ul>
          </div>
        </div>

        <Separator className="my-12 bg-border" />

        <div className="flex flex-col gap-3 text-sm text-muted-foreground/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VitalDrop. Every drop counts.</p>
          <p>Built with care for donors, recipients, and blood banks.</p>
        </div>
      </div>
    </footer>
  );
}
