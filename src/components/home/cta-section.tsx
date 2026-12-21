import Link from "next/link";
import { ArrowRight, Droplets } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="donate" className="container-page py-20 lg:py-28">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-brand-dark to-ink px-6 py-16 text-center text-brand-foreground shadow-2xl sm:px-12 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-24 size-80 rounded-full border-[40px] border-white/10 animate-float" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-16 size-80 rounded-full border-[28px] border-white/10 animate-float [animation-delay:1.5s]" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-2xl animate-rise">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
            <Droplets className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-7 font-heading text-3xl font-bold tracking-[-0.035em] text-balance sm:text-5xl">
            Ready to give someone another tomorrow?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/85">
            Join thousands of donors turning a small act of kindness into a
            second chance for a patient nearby.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-brand-dark hover:bg-white/90 hover:text-brand">
              <Link href="/register">
                Become a donor
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:border-white/70 hover:bg-white/20 hover:text-white"
            >
              <Link href="/#how-it-works">Learn the process</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
