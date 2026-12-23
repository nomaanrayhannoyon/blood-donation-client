"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactDetails } from "@/constants/navigation";
import { ApiRequestError } from "@/lib/api";
import { contactService } from "@/services/contact.service";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [success, setSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: ContactValues) {
    setSuccess(null);
    setServerError(null);
    try {
      const result = await contactService.submit({
        ...values,
        subject: values.subject?.trim() || undefined,
      });
      setSuccess(result.message);
      reset();
    } catch (error) {
      setServerError(
        error instanceof ApiRequestError
          ? error.message
          : "Could not send your message. Please try again."
      );
    }
  }

  return (
    <section id="contact" className="border-t border-border/60 bg-gradient-to-b from-card/70 to-background">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-2 lg:items-start lg:py-28">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's save a life together"
            description="Questions about donating, requesting blood, or hosting a drive? Send us a message and our coordination team will help you take the next step."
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
                      <p className="mt-0.5 text-sm text-muted-foreground">{detail.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel animate-rise rounded-3xl p-7 lg:p-9">
          <h3 className="text-lg font-semibold">Send us a message</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Fill in the form and we&apos;ll get back to you as soon as we can.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Your name</Label>
                <Input id="contact-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
                {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
                {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject (optional)</Label>
              <Input id="contact-subject" aria-invalid={!!errors.subject} {...register("subject")} />
              {errors.subject ? <p className="text-sm text-destructive">{errors.subject.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea id="contact-message" rows={5} aria-invalid={!!errors.message} {...register("message")} />
              {errors.message ? <p className="text-sm text-destructive">{errors.message.message}</p> : null}
            </div>

            {serverError ? (
              <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {serverError}
              </p>
            ) : null}
            {success ? (
              <p role="status" className="rounded-xl border border-brand/30 bg-brand-soft px-3 py-2 text-sm text-orange-hover">
                {success}
              </p>
            ) : null}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              Send message
            </Button>
          </form>

          <div className="mt-6 grid gap-2 border-t border-border pt-5 sm:grid-cols-2">
            <Button asChild variant="outline" className="w-full">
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
        </div>
      </div>
    </section>
  );
}
