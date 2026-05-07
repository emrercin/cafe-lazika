"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactPayload } from "@/lib/validation/contact";

export function GeneralContactForm() {
  const [serverMessage, setServerMessage] = useState("");
  const [ok, setOk] = useState(false);

  const form = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      topic: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerMessage("");
    setOk(false);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = (await res.json()) as { ok: boolean; message: string; errors?: Record<string, string[]> };
    if (!res.ok || !data.ok) {
      setServerMessage(data.message);
      if (data.errors) {
        Object.entries(data.errors).forEach(([field, messages]) => {
          if (messages?.[0]) {
            form.setError(field as keyof ContactPayload, { message: messages[0] });
          }
        });
      }
      return;
    }
    setOk(true);
    setServerMessage(data.message);
    form.reset();
  });

  if (ok) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm" role="status">
        <h2 className="font-heading text-xl font-semibold">Message sent</h2>
        <p className="mt-2 text-muted-foreground">{serverMessage}</p>
        <Button type="button" variant="outline" className="mt-4 rounded-full" onClick={() => setOk(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8" noValidate>
      <h2 className="font-heading text-xl font-semibold">Send a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="gc-name">Full name *</Label>
          <Input id="gc-name" {...form.register("fullName")} className="min-h-10" autoComplete="name" />
          <p className="text-sm text-destructive">{form.formState.errors.fullName?.message}</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gc-email">Email *</Label>
          <Input id="gc-email" type="email" {...form.register("email")} className="min-h-10" autoComplete="email" />
          <p className="text-sm text-destructive">{form.formState.errors.email?.message}</p>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="gc-phone">Phone (optional)</Label>
        <Input id="gc-phone" type="tel" {...form.register("phone")} className="min-h-10" autoComplete="tel" />
        <p className="text-sm text-destructive">{form.formState.errors.phone?.message}</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="gc-topic">Subject *</Label>
        <Input id="gc-topic" {...form.register("topic")} className="min-h-10" />
        <p className="text-sm text-destructive">{form.formState.errors.topic?.message}</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="gc-message">Message *</Label>
        <Textarea id="gc-message" rows={5} {...form.register("message")} />
        <p className="text-sm text-destructive">{form.formState.errors.message?.message}</p>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5 accent-accent" {...form.register("consent")} />
        <span>
          I agree to the processing of my inquiry per the{" "}
          <a href="/privacy" className="underline underline-offset-4">
            privacy policy
          </a>
          . *
        </span>
      </label>
      <p className="text-sm text-destructive">{form.formState.errors.consent?.message}</p>
      <Button type="submit" size="lg" className="h-11 rounded-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Sending…" : "Send message"}
      </Button>
      {serverMessage ? (
        <p className="text-sm text-destructive" role="alert">
          {serverMessage}
        </p>
      ) : null}
    </form>
  );
}
