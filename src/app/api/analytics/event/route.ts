import { NextRequest, NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/store";
import { AnalyticsEventType } from "@/lib/cms/types";

const ALLOWED_TYPES = new Set<AnalyticsEventType>([
  "page_view",
  "estimator_calc",
  "brief_step",
  "brief_submit",
  "assistant_query",
  "lab_tool_used",
  "contact_submit",
]);

function detectDevice(userAgent: string): "mobile" | "desktop" | "tablet" {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) {
    return "tablet";
  }
  if (/mobile|iphone|ipod|blackberry|opera mini|iemobile|wpdesktop/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

function detectReferrer(refererHeader: string | null): "direct" | "google" | "social" | "internal" | "other" {
  if (!refererHeader) return "direct";

  try {
    const url = new URL(refererHeader);
    const host = url.hostname.toLowerCase();

    if (host.includes("devrajsinghtomar.com") || host.includes("localhost")) {
      return "internal";
    }
    if (host.includes("google.") || host.includes("bing.") || host.includes("duckduckgo.") || host.includes("yahoo.")) {
      return "google";
    }
    if (
      host.includes("linkedin.") ||
      host.includes("t.co") ||
      host.includes("twitter.") ||
      host.includes("x.com") ||
      host.includes("instagram.") ||
      host.includes("facebook.") ||
      host.includes("youtube.") ||
      host.includes("reddit.")
    ) {
      return "social";
    }
    return "other";
  } catch {
    return "other";
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, path, metadata } = body || {};

    if (!type || !ALLOWED_TYPES.has(type)) {
      return NextResponse.json({ error: "Invalid telemetry event type" }, { status: 400 });
    }

    const ua = req.headers.get("user-agent") || "";
    const referer = req.headers.get("referer");

    const deviceType = detectDevice(ua);
    const referrerCategory = detectReferrer(referer);

    const store = getCmsStore();
    const cleanPath = typeof path === "string" ? path.slice(0, 150) : "/";

    await store.recordAnalyticsEvent({
      type,
      path: cleanPath,
      deviceType,
      referrerCategory,
      metadata: typeof metadata === "object" && metadata !== null ? metadata : undefined,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to record event";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
