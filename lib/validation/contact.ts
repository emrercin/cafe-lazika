import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z
    .string()
    .trim()
    .refine((val) => val === "" || val.length >= 8, {
      message: "Please enter a valid phone number or leave this blank.",
    }),
  topic: z.string().trim().min(2, "Please enter a subject."),
  message: z.string().trim().min(15, "Please write a bit more (at least 15 characters)."),
  consent: z.boolean().refine((v) => v, { error: "Please accept to continue." }),
});

export type ContactPayload = z.infer<typeof contactSchema>;
