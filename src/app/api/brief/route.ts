import { NextRequest, NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/store";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}
const briefRateLimit = new Map<string, RateLimitEntry>();

function checkRateLimit(ip: string, limit = 10, windowMs = 600_000): boolean {
  const now = Date.now();
  const entry = briefRateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    briefRateLimit.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many brief submissions. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));

    // Mandatory fields validation
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "General Project";

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please provide a valid full name." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    const phone = typeof body.phone === "string" ? body.phone.trim() : undefined;
    const company = typeof body.company === "string" ? body.company.trim() : undefined;
    const roleTitle = typeof body.roleTitle === "string" ? body.roleTitle.trim() : undefined;
    const existingUrl = typeof body.existingUrl === "string" ? body.existingUrl.trim() : undefined;
    const primaryGoals = Array.isArray(body.primaryGoals) ? body.primaryGoals : [];
    const requiredFeatures = Array.isArray(body.requiredFeatures) ? body.requiredFeatures : [];
    const budgetRange = typeof body.budgetRange === "string" ? body.budgetRange : "To be discussed";
    const targetTimeline = typeof body.targetTimeline === "string" ? body.targetTimeline : "Standard agile schedule";
    const additionalNotes = typeof body.additionalNotes === "string" ? body.additionalNotes.trim() : "";

    // Assemble comprehensive summary for message
    const formattedMessage = [
      `--- STRUCTURED PROJECT BRIEF INTAKE ---`,
      `Platform Type: ${projectType}`,
      `Company / Brand: ${company || "Not specified"}`,
      `Role: ${roleTitle || "Not specified"}`,
      `Existing Platform URL: ${existingUrl || "None"}`,
      `Estimated Budget Tier: ${budgetRange}`,
      `Target Delivery Cadence: ${targetTimeline}`,
      `Primary Goals: ${primaryGoals.length > 0 ? primaryGoals.join(", ") : "Standard launch"}`,
      `Selected Features: ${requiredFeatures.length > 0 ? requiredFeatures.join(", ") : "Core scope"}`,
      additionalNotes ? `\nClient Notes:\n${additionalNotes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const store = getCmsStore();
    const created = await store.createInquiry({
      name,
      email,
      phone,
      organization: company,
      subject: `Project Brief: ${projectType} (${name})`,
      message: formattedMessage,
      source: "project-brief-builder",
      brief: {
        projectType,
        primaryGoals,
        requiredFeatures,
        budgetRange,
        targetTimeline,
        companyName: company,
        roleTitle,
        existingUrl,
        additionalNotes,
      },
      internalNotes: `Submitted via /start-a-project wizard from IP: ${ip}`,
    });

    // Build pre-filled WhatsApp link
    const waText = encodeURIComponent(
      `Hi Devraj, I just submitted project brief [${created.referenceId}] on devrajsinghtomar.com for "${projectType}". Can we schedule an architecture alignment?`
    );
    const whatsAppUrl = `https://wa.me/917905143051?text=${waText}`;

    return NextResponse.json({
      success: true,
      referenceId: created.referenceId,
      message: "Your project brief has been received. Devraj will personally review your specifications within 24 hours.",
      whatsAppUrl,
    });
  } catch (error) {
    console.error("[Brief API] Error saving project brief:", error);
    return NextResponse.json(
      { error: "Internal server error while submitting project brief." },
      { status: 500 }
    );
  }
}
