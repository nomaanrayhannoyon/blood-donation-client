import Link from "next/link";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Separator } from "@/components/ui/separator";
import { contactDetails, footerNav, siteTagline } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-page py-14 lg:py-18">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <BrandLogo inverse />
            <p className="mt-5 max-w-xs text-sm leading-6 text-background/65">
              A community network that makes giving blood simple, visible, and
              life-changing for the people who need it most.
            </p>
          </div>

          {footerNav.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-background/65 transition-colors hover:text-background"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold">Stay in touch</h3>
            <ul className="mt-4 space-y-3">
              {contactDetails.slice(0, 2).map((detail) => (
                <li key={detail.label}>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="text-sm text-background/65 transition-colors hover:text-background"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-sm text-background/65">
                      {detail.value}
                    </span>
                  )}
                </li>
              ))}
              <li className="text-sm text-background/65">{siteTagline}</li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-background/15" />

        <div className="flex flex-col gap-2 text-sm text-background/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VitalDrop. Every drop counts.</p>
          <p>Built with care for donors, recipients, and blood banks.</p>
        </div>
      </div>
    </footer>
  );
}
