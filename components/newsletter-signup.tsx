"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocale } from "@/lib/locale-context";
import { newsletterSchema, type NewsletterPayload } from "@/lib/validation/newsletter";

export function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const { locale } = useLocale();

  const form = useForm<NewsletterPayload>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus("idle");
    setMsg("");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = (await res.json()) as { ok: boolean; message?: string };
    if (!res.ok || !data.ok) {
      setStatus("err");
      setMsg(locale === "tr" ? "Abonelik eklenemedi. Lütfen tekrar deneyin." : data.message ?? "Could not subscribe. Try again.");
      return;
    }
    setStatus("ok");
    setMsg(locale === "tr" ? "Kaydınız alındı. Cafe Lazika haberleri için gelen kutunuzu takip edin." : data.message ?? "You are subscribed.");
    form.reset();
  });

  return (
    <section className="border-t border-border bg-secondary/40 py-14 sm:py-16" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 id="newsletter-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              {locale === "tr" ? "Cafe Lazika'dan haberler" : "Letters from the roastery"}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {locale === "tr"
                ? "Yeni şubeler, menüden haberler ve franchise duyuruları. Sadece gerektiğinde, kısa ve net."
                : "Seasonal menus, new café openings, and franchise news; no clutter, one thoughtful note a month."}
            </p>
          </div>
          <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex-1 space-y-2">
              <Label htmlFor="news-email" className="sr-only">
                {locale === "tr" ? "E-posta" : "Email"}
              </Label>
              <Input
                id="news-email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                {...form.register("email")}
                className="min-h-11"
              />
              <p className="text-sm text-destructive">{form.formState.errors.email?.message}</p>
            </div>
            <Button type="submit" size="lg" className="h-11 shrink-0 rounded-full px-6" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "..." : locale === "tr" ? "Katıl" : "Join"}
            </Button>
          </form>
        </div>
        {status === "ok" ? (
          <p className="mt-4 text-sm text-green-700 dark:text-green-500" role="status">
            {msg}
          </p>
        ) : null}
        {status === "err" ? (
          <p className="mt-4 text-sm text-destructive" role="alert">
            {msg}
          </p>
        ) : null}
      </div>
    </section>
  );
}
