"use client";

import { useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Turnstile from "react-turnstile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackFranchiseEvent } from "@/lib/analytics";
import {
  franchiseSchema,
  investmentRanges,
  type FranchisePayload,
} from "@/lib/validation/franchise";
import { SectionReveal } from "@/components/sections/section-reveal";
import { cn } from "@/lib/utils";

type ContactSectionProps = {
  sectionId?: string;
  className?: string;
  applicationHeading: string;
  applicationBody: string;
  applicationFooter: string;
  contactPhoneDisplay: string;
  contactPhoneHref: string;
  contactEmails: string[];
  title: string;
  subtitle: string;
  consentLabel: string;
  privacyHref: string;
  labels: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    investmentRange: string;
    message: string;
    submit: string;
    submitting: string;
    privacy: string;
  };
  placeholders: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    message: string;
  };
  investmentOptions: [string, string, string, string];
};

type ApiReply = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const defaultValues: FranchisePayload = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  investmentRange: investmentRanges[0],
  message: "",
  consent: false,
  turnstileToken: "",
};

export function ContactSection({
  sectionId = "basvuru",
  className,
  applicationHeading,
  applicationBody,
  applicationFooter,
  contactPhoneDisplay,
  contactPhoneHref,
  contactEmails,
  title,
  subtitle,
  consentLabel,
  privacyHref,
  labels,
  placeholders,
  investmentOptions,
}: ContactSectionProps) {
  const [serverMessage, setServerMessage] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const trackedStart = useRef(false);

  const form = useForm<FranchisePayload>({
    resolver: zodResolver(franchiseSchema),
    defaultValues,
  });

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const submitLabel = useMemo(
    () => (form.formState.isSubmitting ? labels.submitting : labels.submit),
    [form.formState.isSubmitting, labels.submitting, labels.submit],
  );

  const handleStartTracking = () => {
    if (trackedStart.current) return;
    trackedStart.current = true;
    trackFranchiseEvent("franchise_form_started");
  };

  const onSubmit = form.handleSubmit(async (values) => {
    setServerMessage("");
    setIsSuccess(false);
    trackFranchiseEvent("franchise_form_submitted");

    const response = await fetch("/api/franchise", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as ApiReply;

    if (!response.ok || !payload.ok) {
      setServerMessage(payload.message || "Lutfen tekrar deneyin.");
      trackFranchiseEvent("franchise_form_error");

      if (payload.errors) {
        Object.entries(payload.errors).forEach(([field, messages]) => {
          if (messages?.length) {
            form.setError(field as keyof FranchisePayload, {
              message: messages[0],
            });
          }
        });
      }

      return;
    }

    setIsSuccess(true);
    setServerMessage(payload.message);
    form.reset(defaultValues);
    trackFranchiseEvent("franchise_form_success");
  });

  return (
    <section
      id={sectionId}
      className={cn("scroll-mt-32 md:scroll-mt-36 px-6 pt-20 pb-28 md:px-10", className)}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 rounded-3xl border border-border/70 bg-card p-8 shadow-sm md:grid-cols-[0.9fr_1.1fr] md:p-10">
        <SectionReveal>
          <h2 className="font-heading text-3xl leading-tight text-foreground md:text-4xl">
            {applicationHeading}
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">{applicationBody}</p>
          <p className="mt-5 text-muted-foreground leading-relaxed">{applicationFooter}</p>
          <div className="mt-8 space-y-3 border-t border-border/60 pt-8 text-sm text-foreground">
            <p>
              <span className="font-semibold text-foreground">{labels.phone}: </span>
              <a href={contactPhoneHref} className="underline underline-offset-4 hover:opacity-80">
                {contactPhoneDisplay}
              </a>
            </p>
            <div>
              <p className="font-semibold">{labels.email}</p>
              <ul className="mt-1 space-y-1">
                {contactEmails.map((addr) => (
                  <li key={addr}>
                    <a href={`mailto:${addr}`} className="underline underline-offset-4 hover:opacity-80">
                      {addr}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className="mt-10 font-heading text-2xl text-foreground md:text-3xl">{title}</h3>
          <p className="mt-3 text-muted-foreground">{subtitle}</p>
        </SectionReveal>

        <SectionReveal delay={0.07}>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">{labels.fullName}</Label>
                <Input
                  id="fullName"
                  {...form.register("fullName")}
                  onFocus={handleStartTracking}
                  placeholder={placeholders.fullName}
                />
                <p className="text-sm text-destructive">{form.formState.errors.fullName?.message}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{labels.email}</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  onFocus={handleStartTracking}
                  placeholder={placeholders.email}
                />
                <p className="text-sm text-destructive">{form.formState.errors.email?.message}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">{labels.phone}</Label>
                <Input
                  id="phone"
                  {...form.register("phone")}
                  onFocus={handleStartTracking}
                  placeholder={placeholders.phone}
                />
                <p className="text-sm text-destructive">{form.formState.errors.phone?.message}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">{labels.location}</Label>
                <Input
                  id="location"
                  {...form.register("location")}
                  onFocus={handleStartTracking}
                  placeholder={placeholders.location}
                />
                <p className="text-sm text-destructive">{form.formState.errors.location?.message}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentRange">{labels.investmentRange}</Label>
              <select
                id="investmentRange"
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                {...form.register("investmentRange")}
                onFocus={handleStartTracking}
              >
                {investmentRanges.map((range, index) => (
                  <option key={range} value={range} className="text-black">
                    {investmentOptions[index] ?? range}
                  </option>
                ))}
              </select>
              <p className="text-sm text-destructive">{form.formState.errors.investmentRange?.message}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">{labels.message}</Label>
              <Textarea
                id="message"
                rows={5}
                {...form.register("message")}
                onFocus={handleStartTracking}
                placeholder={placeholders.message}
              />
              <p className="text-sm text-destructive">{form.formState.errors.message?.message}</p>
            </div>

            {turnstileSiteKey ? (
              <Turnstile
                sitekey={turnstileSiteKey}
                onVerify={(token) => {
                  form.setValue("turnstileToken", token, { shouldValidate: true });
                }}
                onExpire={() => {
                  form.setValue("turnstileToken", "", { shouldValidate: true });
                }}
              />
            ) : (
              <p className="text-xs text-muted-foreground">
                Captcha key not configured. In development, submissions still work.
              </p>
            )}
            <p className="text-sm text-destructive">{form.formState.errors.turnstileToken?.message}</p>

            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-primary"
                {...form.register("consent")}
                onFocus={handleStartTracking}
              />
              <span>
                {consentLabel}{" "}
                <a href={privacyHref} className="underline underline-offset-4">
                  {labels.privacy}
                </a>
              </span>
            </label>
            <p className="text-sm text-destructive">{form.formState.errors.consent?.message}</p>

            <Button type="submit" size="lg" className="w-full rounded-full sm:w-auto">
              {submitLabel}
            </Button>

            {serverMessage && (
              <p className={isSuccess ? "text-sm text-green-600" : "text-sm text-destructive"}>
                {serverMessage}
              </p>
            )}
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}
