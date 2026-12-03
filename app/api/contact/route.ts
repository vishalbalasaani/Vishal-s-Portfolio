import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const record = body as Record<string, unknown>;
    const cleanPayload: Record<string, string> = {};
    for (const key of ["name", "email", "service", "message"]) {
      const val = record[key];
      if (typeof val === "string") {
        cleanPayload[key] = val.trim().slice(0, 2000);
      }
    }

    if (!cleanPayload.email && !cleanPayload.message && !cleanPayload.name) {
      return NextResponse.json({ error: "Missing required contact fields" }, { status: 400 });
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Contact webhook is not configured" },
        { status: 503 }
      );
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanPayload),
      signal: AbortSignal.timeout(8000),
    });

    if (!n8nResponse.ok) {
      return NextResponse.json(
        { error: "Unable to process submission right now" },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Lead submitted successfully" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request" },
      { status: 400 }
    );
  }
}
