import { SectionHeading } from "@/components/shared/section-heading";
import { steps } from "@/constants/home";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border/70 bg-muted/40"
    >
      <div className="container-page py-16 lg:py-24">
        <SectionHeading
          eyebrow="How it works"
          title="From willing to life-saving in three steps"
          description="A clear, human process built to get help where it is needed without unnecessary friction."
          align="center"
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.title}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative z-10 flex size-12 items-center justify-center rounded-full border-4 border-muted bg-primary text-primary-foreground shadow-sm">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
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
