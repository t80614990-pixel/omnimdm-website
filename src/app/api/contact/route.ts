const contactAddress = "contact@omnimdm.store";
const maximumBodyBytes = 12_000;

type ContactSubmission = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseSubmission(value: unknown): ContactSubmission | null {
  if (!isRecord(value)) return null;

  const { name, email, subject, message, website } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string" ||
    (website !== undefined && typeof website !== "string")
  ) {
    return null;
  }

  const submission = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (
    website ||
    submission.name.length === 0 ||
    submission.name.length > 100 ||
    /[\r\n]/.test(submission.name) ||
    submission.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email) ||
    submission.subject.length === 0 ||
    submission.subject.length > 140 ||
    /[\r\n]/.test(submission.subject) ||
    submission.message.length === 0 ||
    submission.message.length > 5000
  ) {
    return null;
  }

  return submission;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maximumBodyBytes) {
    return Response.json({ message: "Message is too large." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > maximumBodyBytes) {
    return Response.json({ message: "Message is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody) as unknown;
  } catch {
    return Response.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const submission = parseSubmission(body);
  if (!submission) {
    return Response.json(
      { message: "Check the form fields and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !sender) {
    return Response.json(
      { message: "Contact form delivery is not configured." },
      { status: 503 },
    );
  }

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [contactAddress],
        reply_to: submission.email,
        subject: `OmniMDM website inquiry: ${submission.subject}`,
        text: [
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Subject: ${submission.subject}`,
          "",
          submission.message,
        ].join("\n"),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    console.error("Contact message delivery request failed.");
    return Response.json(
      { message: "Message delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    console.error("Contact message provider rejected the request.", {
      status: providerResponse.status,
    });
    return Response.json(
      { message: "Message delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Message sent." });
}
