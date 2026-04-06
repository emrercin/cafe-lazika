import { z } from "zod";

export const investmentRanges = [
  "Under $50k",
  "$50k - $100k",
  "$100k - $250k",
  "$250k+",
] as const;

function turnstileRequired() {
  return Boolean(
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
}

export const franchiseSchema = z
  .object({
    fullName: z.string().trim().min(2, "Ad soyad giriniz."),
    email: z
      .string()
      .trim()
      .email("Gecerli bir e-posta giriniz.")
      .max(120, "E-posta cok uzun."),
    phone: z.string().trim().min(8, "Gecerli bir telefon giriniz."),
    location: z.string().trim().min(2, "Sehir ve ulke bilgisi giriniz."),
    investmentRange: z.enum(investmentRanges, {
      error: "Yatirim araligi seciniz.",
    }),
    message: z.string().trim().min(20, "Mesajinizi biraz daha detaylandirin."),
    consent: z.boolean().refine((value) => value, {
      error: "Devam etmek icin onay vermelisiniz.",
    }),
    turnstileToken: z.string(),
  })
  .superRefine((data, ctx) => {
    if (turnstileRequired() && data.turnstileToken.trim().length < 10) {
      ctx.addIssue({
        code: "custom",
        message: "Guvenlik dogrulamasi gerekli.",
        path: ["turnstileToken"],
      });
    }
  });

export type FranchisePayload = z.infer<typeof franchiseSchema>;
