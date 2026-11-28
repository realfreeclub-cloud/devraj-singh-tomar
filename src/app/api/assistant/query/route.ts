import { NextRequest, NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/store";
import { retrieveAnswer, tokenizeQuery } from "@/lib/assistant/retrieval";

// In-memory sliding window rate limiter: max 30 requests per IP per minute
interface RateLimitEntry {
  count: number;
  resetAt: number;
}
const rateLimitMap = new Map<string, RateLimitEntry>();

function checkRateLimit(ip: string, limit = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}

// Cleanup stale rate limit entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(ip);
    }
  }
}, 300_000);

export async function GET() {
  return NextResponse.json({
    status: "online",
    engine: "Zero-Token Grounded Retrieval Engine",
    suggestions: [
      "What is Devraj's background?",
      "Tell me about NGIT Edu",
      "What are your core tech skills?",
      "How do we collaborate?",
    ],
  });
}

export async function POST(req: NextRequest) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error: "Too many questions. Please wait a moment before sending more.",
          answered: false,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const rawQuery = typeof body.query === "string" ? body.query.trim() : "";

    if (!rawQuery) {
      return NextResponse.json(
        {
          error: "Please provide a valid question.",
          answered: false,
        },
        { status: 400 }
      );
    }

    if (rawQuery.length > 500) {
      return NextResponse.json(
        {
          error: "Question too long. Please keep questions under 500 characters.",
          answered: false,
        },
        { status: 400 }
      );
    }

    const store = getCmsStore();
    const knowledgeBase = await store.getKnowledgeBase();
    const tokens = tokenizeQuery(rawQuery);
    const result = retrieveAnswer(rawQuery, knowledgeBase);

    // Asynchronously log the query for CMS analytics (non-blocking)
    store
      .logAssistantQuery({
        query: rawQuery,
        normalizedTokens: tokens,
        matchedTopicId: result.matchedItem?.id,
        confidenceScore: Math.round(result.score),
        answered: result.answered,
        ip,
      })
      .catch((err) => {
        console.error("[Assistant API] Query log failure:", err);
      });

    return NextResponse.json({
      success: true,
      answered: result.answered,
      confidence: Math.round(result.score),
      answer: result.answer,
      source: result.source || null,
      relatedProjectSlugs: result.relatedProjectSlugs,
      suggestions: result.suggestions,
    });
  } catch (error) {
    console.error("[Assistant API] Error processing query:", error);
    return NextResponse.json(
      {
        error: "An internal error occurred while processing your question.",
        answered: false,
      },
      { status: 500 }
    );
  }
}
