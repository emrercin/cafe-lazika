import { Resend } from "resend";
import { franchiseSchema } from "@/lib/validation/franchise";

type TurnstileVerifyResponse = {
  success: boolean;
};

async function verifyTurnstile(token: string, ip?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  if (!secret) {
    return process.env.NODE_ENV !== "production";
  }

  if (!token || token.length < 10) {
    if (!siteKey) {
      return process.env.NODE_ENV !== "production";
    }
    return false;
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (ip) {
    body.append("remoteip", ip);
  }

  const verifyResponse = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      cache: "no-store",
    },
  );

  if (!verifyResponse.ok) {
    return false;
  }

  const data = (await verifyResponse.json()) as TurnstileVerifyResponse;
  return data.success;
}

async function sendEmail(payload: Record<string, string | boolean>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FRANCHISE_EMAIL_TO;
  if (!apiKey || !to) return;

  const resend = new Resend(apiKey);
  const from = process.env.FRANCHISE_EMAIL_FROM ?? "Cafe Lazika <onboarding@resend.dev>";

  const email = String(payload.email);

  await resend.emails.send({
    from,
    to,
    subject: `Franchise application: ${payload.fullName}`,
    replyTo: email,
    text: [
      `Name: ${payload.fullName}`,
      `Email: ${email}`,
      `Phone: ${payload.phone}`,
      `Country: ${payload.country}`,
      `City of interest: ${payload.cityOfInterest}`,
      `Investment range: ${payload.investmentRange}`,
      `Has location: ${payload.hasLocation}`,
      "",
      "Business experience:",
      String(payload.businessExperience),
      "",
      "Message:",
      String(payload.message),
    ].join("\n"),
  });
}

async function sendBackupWebhook(payload: Record<string, unknown>) {
  const webhookUrl = process.env.FRANCHISE_BACKUP_WEBHOOK_URL;
  if (!webhookUrl) return;

  await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
    }),
    cache: "no-store",
  });
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const data = await request.json();

    const parsed = franchiseSchema.safeParse(data);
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

    const { turnstileToken, ...payload } = parsed.data;
    const turnstileOk = await verifyTurnstile(turnstileToken?.trim() ?? "", ip);

    if (!turnstileOk) {
      return Response.json(
        {
          ok: false,
          message: "Security verification failed. Please try again.",
        },
        { status: 400 },
      );
    }

    const emailPayload = { ...payload } as Record<string, string | boolean>;

    await Promise.all([
      sendEmail(emailPayload),
      sendBackupWebhook({ ...payload, form: "franchise" }),
    ]);

    return Response.json({
      ok: true,
      message: "Thank you. Our franchise team will be in touch shortly.",
    });
  } catch {
    return Response.json(
      {
        ok: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
