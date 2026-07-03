import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Send the data from the Next.js server to n8n (Bypasses all browser CORS restrictions!)
    const n8nResponse = await fetch("http://localhost:5678/webhook-test/Lead%20gen", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!n8nResponse.ok) {
      console.error("n8n responded with status:", n8nResponse.status);
      return NextResponse.json(
        { error: "Failed to send data to n8n" },
        { status: n8nResponse.status }
      );
    }

    return NextResponse.json({ success: true, message: "Lead submitted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error in contact API route:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
