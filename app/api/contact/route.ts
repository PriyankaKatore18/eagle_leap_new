import { appendFile, mkdir } from "node:fs/promises";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ message: "Please fill in the required fields." }, { status: 400 });
  }

  if (JSON.stringify(body).length > 12000) return new Response(null, { status: 413 });
  await mkdir(".local-submissions", { recursive: true });
  await appendFile(".local-submissions/contacts.jsonl", JSON.stringify({
    received: new Date(), name: body.name, email: body.email, mobile: body.mobile,
    subject: body.subject, message: body.message,
  }) + "\n", { mode: 0o600 });
  return NextResponse.json({
    message: "Thank you! Your message has been submitted. Our team will contact you shortly.",
  });
}
