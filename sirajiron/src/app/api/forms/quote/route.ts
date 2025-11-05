import { NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/validation/forms";
import { createQuoteSubmission } from "@/server/services/forms";
import { checkRateLimit } from "@/server/security/rate-limit";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "anonymous";
    const userAgent = request.headers.get("user-agent") ?? undefined;

    const rate = await checkRateLimit(`quote:${ip}`);
    if (!rate.success) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 },
      );
    }

    const json = await request.json();
    const parsed = quoteFormSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form submission", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = await createQuoteSubmission(parsed.data, { ip, userAgent });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Quote form error", error);
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 },
    );
  }
}
