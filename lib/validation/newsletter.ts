import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email."),
});

export type NewsletterPayload = z.infer<typeof newsletterSchema>;
