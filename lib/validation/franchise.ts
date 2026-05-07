import { z } from "zod";

export const investmentRanges = [
  "Under $150k",
  "$150k – $350k",
  "$350k – $600k",
  "$600k+",
] as const;

export const locationStatusValues = ["yes", "no", "searching"] as const;

function turnstileRequired() {
  return Boolean(
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
}

export const franchiseSchema = z
  .object({
    fullName: z.string().trim().min(2, "Please enter your full name."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(120, "Email is too long."),
    phone: z.string().trim().min(8, "Please enter a valid phone number."),
    country: z.string().trim().min(2, "Please enter your country."),
    cityOfInterest: z.string().trim().min(2, "Please enter a city of interest."),
    investmentRange: z.enum(investmentRanges, {
      error: "Please select an investment range.",
    }),
    hasLocation: z.enum(locationStatusValues, {
      error: "Please tell us about your location status.",
    }),
    businessExperience: z
      .string()
      .trim()
      .min(20, "Please share more about your experience (at least 20 characters)."),
    message: z.string().trim().min(20, "Please add more detail to your message (at least 20 characters)."),
    consent: z.boolean().refine((value) => value, {
      error: "Please accept to continue.",
    }),
    turnstileToken: z.string(),
  })
  .superRefine((data, ctx) => {
    if (turnstileRequired() && data.turnstileToken.trim().length < 10) {
      ctx.addIssue({
        code: "custom",
        message: "Please complete the security check.",
        path: ["turnstileToken"],
      });
    }
  });

export type FranchisePayload = z.infer<typeof franchiseSchema>;
