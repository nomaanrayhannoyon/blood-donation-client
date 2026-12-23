import Link from "next/link";
import { ArrowRight, Droplets } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="donate" className="container-page py-20 lg:py-28">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-brand/30 bg-gradient-to-br from-surface via-[#1a120b] to-background px-6 py-16 text-center shadow-2xl sm:px-12 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-24 size-80 rounded-full border-[36px] border-brand/15 animate-float" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-16 size-80 rounded-full border-[24px] border-orange-hover/10 animate-float [animation-delay:1.5s]" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl" />

        <div className="relative mx-auto max-w-2xl animate-rise">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-lg">
            <Droplets className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-7 font-heading text-3xl font-bold tracking-[-0.035em] text-balance sm:text-5xl">
            Ready to give someone another tomorrow?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-muted-foreground">
            Join donors across the community turning a small act of kindness into
            a second chance for a patient nearby.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/register">
                Become a donor
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how-it-works">Learn the process</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
