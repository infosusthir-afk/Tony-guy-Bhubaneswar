const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedServices = new Set([
  "General enquiry",
  "Haircuts & Styling",
  "Hair Colour",
  "Hair Treatments",
  "Hair Spa",
  "Hair Smoothening",
  "Bridal & Occasion Styling",
  "Men's Grooming",
  "Chakra Urban Spa",
  "Something else",
]);

function readField(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : null;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 10_000) {
    return Response.json({ message: "Your message is too long." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return Response.json({ message: "Please check your inquiry and try again." }, { status: 400 });
    }
    body = payload as Record<string, unknown>;
  } catch {
    return Response.json({ message: "Please check your inquiry and try again." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ message: "Thank you. Our team will be in touch soon." });
  }

  const name = readField(body.name, 120);
  const email = readField(body.email, 254);
  const phone = readField(body.phone, 30);
  const service = readField(body.service, 80);
  const message = readField(body.message, 2000);
  const phoneDigits = phone?.replace(/\D/g, "") ?? "";

  if (
    !name ||
    !email ||
    !emailPattern.test(email) ||
    !phone ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    !service ||
    !allowedServices.has(service) ||
    !message ||
    message.length < 10
  ) {
    return Response.json(
      { message: "Please complete each field with valid contact details and a message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.INQUIRY_TO_EMAIL;
  const sender = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    return Response.json(
      { message: "Email inquiries are not configured yet. Please call us instead." },
      { status: 503 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Website inquiry: ${service}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
        html: `<h2>New website inquiry</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Phone:</strong> ${safePhone}</p><p><strong>Service:</strong> ${safeService}</p><p><strong>Message:</strong><br>${safeMessage}</p>`,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json(
        { message: "We couldn’t send your inquiry. Please call us and we’ll be happy to help." },
        { status: 502 }
      );
    }

    return Response.json({ message: "Thank you. Our team will be in touch soon." });
  } catch {
    return Response.json(
      { message: "We couldn’t send your inquiry. Please call us and we’ll be happy to help." },
      { status: 502 }
    );
  }
}