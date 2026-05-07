import { Resend } from "resend";
import { newsletterSchema } from "@/lib/validation/newsletter";

async function sendEmail(email: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NEWSLETTER_EMAIL_TO ?? process.env.CONTACT_EMAIL_TO ?? process.env.FRANCHISE_EMAIL_TO;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") return;
    throw new Error("Newsletter email is not configured.");
  }

  const resend = new Resend(apiKey);
  const from = process.env.NEWSLETTER_EMAIL_FROM ?? process.env.CONTACT_EMAIL_FROM ?? "Cafe Lazika <onboarding@resend.dev>";

  await resend.emails.send({
    from,
    to,
    subject: "Newsletter signup",
    text: `New signup: ${email}`,
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const parsed = newsletterSchema.safeParse(data);
    if (!parsed.success) {
      return Response.json(
        {
          ok: false,
          message: "Please enter a valid email.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    try {
      await sendEmail(parsed.data.email);
    } catch {
      return Response.json(
        { ok: false, message: "We could not add you right now. Please try again later." },
        { status: 503 },
      );
    }

    return Response.json({
      ok: true,
      message: "You are on the list. Watch your inbox for Café Lazika notes.",
    });
  } catch {
    return Response.json(
      { ok: false, message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
