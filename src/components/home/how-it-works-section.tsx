import { SectionHeading } from "@/components/shared/section-heading";
import { steps } from "@/constants/home";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-border/60 bg-muted/40 py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 size-[26rem] -translate-x-1/2 rounded-full bg-brand/5 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="How it works"
          title="From willing to life-saving in three steps"
          description="A clear, human process built to get help where it is needed without unnecessary friction."
          align="center"
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block"
          />
          <ol className="relative grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.title}
                  className="glass-panel flex flex-col items-center rounded-3xl px-6 py-9 text-center animate-rise"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  <div className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-brand-foreground shadow-lg">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="eyebrow mt-6">Step {index + 1}</span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
