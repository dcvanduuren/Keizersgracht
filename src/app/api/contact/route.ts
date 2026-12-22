import { SITE_NAME } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LEN = 254;
const MIN_MESSAGE_LEN = 5;
const MAX_MESSAGE_LEN = 5000;

type ContactPayload = {
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot trap: silently accept bot submissions without sending mail.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (message.length < MIN_MESSAGE_LEN) {
    return Response.json(
      { error: "Please include a short note (at least 5 characters) about what you're looking to build." },
      { status: 400 },
    );
  }

  if (message.length > MAX_MESSAGE_LEN) {
    return Response.json(
      { error: "Message is too long (maximum 5,000 characters)." },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || `${SITE_NAME} <onboarding@resend.dev>`;

  if (resendApiKey && toEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New inquiry from ${SITE_NAME} website`,
          text: `From: ${email}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[contact] Resend API error:", response.status, errorText);
        return Response.json(
          { error: "Could not deliver your message right now. Please try again shortly." },
          { status: 502 },
        );
      }

      return Response.json({ ok: true, delivered: true });
    } catch (error) {
      console.error("[contact] Network error sending email:", error);
      return Response.json(
        { error: "Could not deliver your message right now. Please try again shortly." },
        { status: 502 },
      );
    }
  }

  // Fallback when email env vars aren't configured yet (local dev / pre-launch).
  console.info("[contact] Inquiry received (email delivery not configured yet):", {
    email,
    messageLength: message.length,
  });

  return Response.json({ ok: true, delivered: false });
}
