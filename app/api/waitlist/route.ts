import { NextResponse } from "next/server";

import { saveWaitlistSignup } from "@/lib/waitlist/provider";
import { honeypotSchema, waitlistSchema } from "@/lib/waitlist/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const honey = honeypotSchema.safeParse(body);

    if (!honey.success) {
      return NextResponse.json({ status: "error", message: "Invalid request." }, { status: 400 });
    }

    if (body.website) {
      return NextResponse.json({ status: "success", message: "You are on the list." });
    }

    const parsed = waitlistSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          status: "error",
          message: parsed.error.issues[0]?.message ?? "Invalid request.",
        },
        { status: 400 }
      );
    }

    await saveWaitlistSignup(parsed.data);

    return NextResponse.json({
      status: "success",
      message: "You are in. We will email you before the beta opens.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    const status = message === "This email is already on the waitlist." ? 409 : 500;
    return NextResponse.json({ status: "error", message }, { status });
  }
}
