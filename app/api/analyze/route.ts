import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { analyzeConversation, ConversationAnalysisError } from "@/lib/analyze";
import { AIConfigurationError } from "@/lib/ai";
import { analyzeConversationRequestSchema } from "@/lib/schema";

export const runtime = "nodejs";

const INVALID_REQUEST = "Provide a non-empty conversation.";
const ANALYSIS_UNAVAILABLE =
  "Analysis is temporarily unavailable. Please try again.";

export async function POST(request: Request) {
  console.log("🚀 ~ POST ~ request:", request);
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: INVALID_REQUEST }, { status: 400 });
  }

  const parsedRequest = analyzeConversationRequestSchema.safeParse(body);
  if (!parsedRequest.success) {
    return NextResponse.json(
      {
        error: INVALID_REQUEST,
        details: parsedRequest.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const analysis = await analyzeConversation(parsedRequest.data.conversation);
    return NextResponse.json(analysis, { status: 200 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: ANALYSIS_UNAVAILABLE },
        { status: 502 },
      );
    }

    if (error instanceof ConversationAnalysisError) {
      console.error("Conversation analysis failed:", error.cause);
      if (error.cause instanceof AIConfigurationError) {
        return NextResponse.json(
          { error: ANALYSIS_UNAVAILABLE },
          { status: 503 },
        );
      }
      return NextResponse.json(
        { error: ANALYSIS_UNAVAILABLE },
        { status: 502 },
      );
    }

    console.error("Unexpected analysis route error:", error);
    return NextResponse.json({ error: ANALYSIS_UNAVAILABLE }, { status: 500 });
  }
}
