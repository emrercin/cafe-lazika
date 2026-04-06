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

async function sendEmail(payload: {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  investmentRange: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FRANCHISE_EMAIL_TO;
  if (!apiKey || !to) return;

  const resend = new Resend(apiKey);
  const from = process.env.FRANCHISE_EMAIL_FROM ?? "Cafe Lazika <onboarding@resend.dev>";

  await resend.emails.send({
    from,
    to,
    subject: `New Franchise Request: ${payload.fullName}`,
    replyTo: payload.email,
    text: [
      `Name: ${payload.fullName}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Location: ${payload.location}`,
      `Investment: ${payload.investmentRange}`,
      "",
      "Message:",
      payload.message,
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
          message: "Lutfen form alanlarini kontrol edin.",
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
          message: "Guvenlik dogrulamasi basarisiz. Lutfen tekrar deneyin.",
        },
        { status: 400 },
      );
    }

    await Promise.all([sendEmail(payload), sendBackupWebhook(payload)]);

    return Response.json({
      ok: true,
      message: "Tesekkurler. Franchise ekibimiz kisa surede sizinle iletisime gececek.",
    });
  } catch {
    return Response.json(
      {
        ok: false,
        message: "Bir hata olustu. Lutfen tekrar deneyin.",
      },
      { status: 500 },
    );
  }
}
