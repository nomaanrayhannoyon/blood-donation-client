import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { features, urgentBloodTypes } from "@/constants/home";

export function FeaturedSection() {
  return (
    <section id="about" className="container-page py-16 lg:py-24">
      <SectionHeading
        eyebrow="Ways to help"
        title="Choose how you want to make an impact"
        description="Whether you give blood, ask for help, or bring your community together, there is a place for you here."
        align="center"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Card
              key={feature.title}
              className="group gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-6" aria-hidden="true" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
                <Link
                  href={feature.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                >
                  Learn more
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-brand/20 bg-brand-soft/60 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
            Currently needed
          </p>
          <h3 className="mt-2 text-xl font-semibold">
            Help keep every blood type in stock
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Demand never stops. If one of these matches you, your next donation
            could make all the difference.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:max-w-xs sm:justify-end">
          {urgentBloodTypes.map((type, index) => (
            <Badge
              key={type}
              variant={index === 0 ? "default" : "outline"}
              className="px-3 py-1 text-sm"
            >
              {type}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
