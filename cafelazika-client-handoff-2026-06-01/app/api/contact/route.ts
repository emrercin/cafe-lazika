import { Resend } from "resend";
import { contactSchema } from "@/lib/validation/contact";

async function sendEmail(payload: {
  fullName: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO ?? process.env.FRANCHISE_EMAIL_TO;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") return;
    throw new Error("Contact email is not configured.");
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_EMAIL_FROM ?? process.env.FRANCHISE_EMAIL_FROM ?? "Cafe Lazika <onboarding@resend.dev>";

  await resend.emails.send({
    from,
    to,
    subject: `Contact: ${payload.topic}`,
    replyTo: payload.email,
    text: [
      `Name: ${payload.fullName}`,
      `Email: ${payload.email}`,
      payload.phone ? `Phone: ${payload.phone}` : "",
      "",
      payload.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      return Response.json(
        {
          ok: false,
          message: "Please check the form and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const { fullName, email, phone, topic, message } = parsed.data;
    try {
      await sendEmail({
        fullName,
        email,
        phone: phone.trim() ? phone.trim() : undefined,
        topic,
        message,
      });
    } catch {
      return Response.json(
        { ok: false, message: "We could not send your message right now. Please try again later." },
        { status: 503 },
      );
    }

    return Response.json({
      ok: true,
      message: "Thanks for reaching out. We will respond as soon as we can.",
    });
  } catch {
    return Response.json(
      { ok: false, message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
