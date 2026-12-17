import { HeartHandshake, Mail, Phone } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { contactDetails } from "@/constants/navigation";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/70 bg-card">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's save a life together"
            description="Questions about donating, requesting blood, or hosting a drive? Our coordination team is ready to help you take the next step."
          />

          <div className="mt-8 space-y-5">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{detail.label}</p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-0.5 block text-sm text-muted-foreground transition-colors hover:text-brand"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {detail.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border bg-background p-6 shadow-sm lg:p-8">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartHandshake className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">We&apos;re here to help</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Reach out and our team will guide you through your options.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Button asChild className="w-full">
              <a href="mailto:hello@vitaldrop.org">
                <Mail aria-hidden="true" />
                Email the team
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a href="tel:+18005550199">
                <Phone aria-hidden="true" />
                Call us
              </a>
            </Button>
          </div>

          <p className="mt-6 border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
            This is the public preview. Donor registration, blood requests, and
            dashboards will arrive in a later phase.
          </p>
        </div>
      </div>
    </section>
  );
}
