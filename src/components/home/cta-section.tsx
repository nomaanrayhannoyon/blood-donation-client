import Link from "next/link";
import { ArrowRight, Droplets } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="donate" className="container-page py-16 lg:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand to-brand-dark px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12 lg:py-18">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 size-64 rounded-full border-[32px] border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-12 size-64 rounded-full border-[24px] border-white/10"
        />

        <div className="relative mx-auto max-w-2xl">
          <Droplets className="mx-auto size-10" aria-hidden="true" />
          <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ready to give someone another tomorrow?
          </h2>
          <p className="mt-4 text-base leading-7 text-white/85">
            Join thousands of donors turning a small act of kindness into a
            second chance for a patient nearby.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="bg-white text-brand hover:bg-white/90">
              <Link href="/#contact">
                Become a donor
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/#how-it-works">Learn the process</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
