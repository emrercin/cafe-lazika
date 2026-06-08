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
import { useLocale } from "@/lib/locale-context";
import {
  franchiseSchema,
  investmentRanges,
  locationStatusValues,
  type FranchisePayload,
} from "@/lib/validation/franchise";
import { cn } from "@/lib/utils";

const defaultValues: FranchisePayload = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  cityOfInterest: "",
  investmentRange: investmentRanges[0],
  hasLocation: locationStatusValues[1],
  businessExperience: "",
  message: "",
  consent: false,
  turnstileToken: "",
};

type ApiReply = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const selectClass =
  "flex min-h-10 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50";

export function FranchiseApplicationForm({ id = "franchise-application" }: { id?: string }) {
  const [serverMessage, setServerMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const trackedStart = useRef(false);
  const { locale, t } = useLocale();

  const form = useForm<FranchisePayload>({
    resolver: zodResolver(franchiseSchema),
    defaultValues,
  });

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const submitLabel = useMemo(
    () => (form.formState.isSubmitting ? t.forms.submitting : t.forms.submitApplication),
    [form.formState.isSubmitting, t.forms.submitApplication, t.forms.submitting],
  );

  const handleStart = () => {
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
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as ApiReply;

    if (!response.ok || !payload.ok) {
      setServerMessage(locale === "tr" ? "Lütfen formu kontrol edip tekrar deneyin." : payload.message || "Please try again.");
      trackFranchiseEvent("franchise_form_error");
      if (payload.errors) {
        Object.entries(payload.errors).forEach(([field, messages]) => {
          if (messages?.length) {
            form.setError(field as keyof FranchisePayload, { message: messages[0] });
          }
        });
      }
      return;
    }

    setIsSuccess(true);
    setServerMessage(locale === "tr" ? "Teşekkürler. Franchise ekibimiz kısa süre içinde sizinle iletişime geçecek." : payload.message);
    form.reset(defaultValues);
    trackFranchiseEvent("franchise_form_success");
  });

  if (isSuccess) {
    return (
      <div
        id={id}
        className="scroll-mt-36 rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10"
        role="status"
        aria-live="polite"
      >
        <h2 className="font-heading text-2xl font-semibold text-foreground">{t.forms.applicationReceived}</h2>
        <p className="mt-3 text-muted-foreground">{serverMessage}</p>
        <Button type="button" variant="outline" className="mt-6 rounded-full" onClick={() => setIsSuccess(false)}>
          {t.forms.submitAnother}
        </Button>
      </div>
    );
  }

  return (
    <div id={id} className="scroll-mt-36 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
      <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">{t.forms.franchiseTitle}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t.forms.franchiseHelp}</p>

      <form className={cn("mt-8 space-y-5")} onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fr-fullName">{t.forms.fullName}</Label>
            <Input
              id="fr-fullName"
              autoComplete="name"
              {...form.register("fullName")}
              onFocus={handleStart}
              className="min-h-10"
            />
            <p className="text-sm text-destructive">{form.formState.errors.fullName?.message}</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="fr-email">{t.forms.email}</Label>
            <Input
              id="fr-email"
              type="email"
              autoComplete="email"
              {...form.register("email")}
              onFocus={handleStart}
              className="min-h-10"
            />
            <p className="text-sm text-destructive">{form.formState.errors.email?.message}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fr-phone">{t.forms.phone}</Label>
            <Input
              id="fr-phone"
              type="tel"
              autoComplete="tel"
              {...form.register("phone")}
              onFocus={handleStart}
              className="min-h-10"
            />
            <p className="text-sm text-destructive">{form.formState.errors.phone?.message}</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="fr-country">{t.forms.country}</Label>
            <Input id="fr-country" {...form.register("country")} onFocus={handleStart} className="min-h-10" />
            <p className="text-sm text-destructive">{form.formState.errors.country?.message}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fr-city">{t.forms.city}</Label>
            <Input
              id="fr-city"
              {...form.register("cityOfInterest")}
              onFocus={handleStart}
              className="min-h-10"
            />
            <p className="text-sm text-destructive">{form.formState.errors.cityOfInterest?.message}</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="fr-investment">{t.forms.investment}</Label>
            <select
              id="fr-investment"
              className={selectClass}
              {...form.register("investmentRange")}
              onFocus={handleStart}
            >
              {investmentRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <p className="text-sm text-destructive">{form.formState.errors.investmentRange?.message}</p>
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">{t.forms.hasLocation}</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {([
              { value: "yes", label: t.forms.locationOptions[0] },
              { value: "no", label: t.forms.locationOptions[1] },
              { value: "searching", label: t.forms.locationOptions[2] },
            ] as const).map((opt) => (
              <label
                key={opt.value}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-transparent px-1 py-1 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
              >
                <input
                  type="radio"
                  value={opt.value}
                  className="size-4 accent-accent"
                  {...form.register("hasLocation")}
                  onFocus={handleStart}
                />
                <span className="text-sm">{opt.label}</span>
              </label>
            ))}
          </div>
          <p className="text-sm text-destructive">{form.formState.errors.hasLocation?.message}</p>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="fr-exp">{t.forms.experience}</Label>
          <Textarea
            id="fr-exp"
            rows={4}
            {...form.register("businessExperience")}
            onFocus={handleStart}
            placeholder={t.forms.experiencePlaceholder}
          />
          <p className="text-sm text-destructive">{form.formState.errors.businessExperience?.message}</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fr-message">{t.forms.message}</Label>
          <Textarea
            id="fr-message"
            rows={4}
            {...form.register("message")}
            onFocus={handleStart}
            placeholder={t.forms.messagePlaceholder}
          />
          <p className="text-sm text-destructive">{form.formState.errors.message?.message}</p>
        </div>

        {turnstileSiteKey ? (
          <Turnstile
            sitekey={turnstileSiteKey}
            onVerify={(token) => form.setValue("turnstileToken", token, { shouldValidate: true })}
            onExpire={() => form.setValue("turnstileToken", "", { shouldValidate: true })}
          />
        ) : null}
        <p className="text-sm text-destructive">{form.formState.errors.turnstileToken?.message}</p>

        <label className="flex items-start gap-3 text-sm leading-snug">
          <input
            type="checkbox"
            className="mt-1 size-5 shrink-0 rounded border border-input accent-accent"
            {...form.register("consent", { required: true })}
            onFocus={handleStart}
          />
          <span>
            {t.forms.franchiseConsentPrefix}{" "}
            <a href="/privacy" className="font-medium underline underline-offset-4">
              {t.forms.privacyTerms}
            </a>
            . *
          </span>
        </label>
        <p className="text-sm text-destructive">{form.formState.errors.consent?.message}</p>

        <Button type="submit" size="lg" className="h-12 w-full rounded-full sm:w-auto sm:min-w-[200px]">
          {submitLabel}
        </Button>

        {serverMessage && !isSuccess ? (
          <p className="text-sm text-destructive" role="alert">
            {serverMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}
