import { NextRequest, NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/store";
import { calculateProjectEstimate } from "@/lib/estimator/calculator";
import { EstimatorCalculationRequest } from "@/lib/cms/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));

    const request: EstimatorCalculationRequest = {
      categoryId: typeof body.categoryId === "string" ? body.categoryId : "business-platform",
      featureIds: Array.isArray(body.featureIds) ? body.featureIds : [],
      complexity: ["mvp", "standard", "enterprise"].includes(body.complexity)
        ? body.complexity
        : "standard",
      timeline: ["relaxed", "standard", "rush"].includes(body.timeline)
        ? body.timeline
        : "standard",
      currency: body.currency === "USD" ? "USD" : "INR",
    };

    const store = getCmsStore();
    const config = await store.getEstimatorConfig();
    const result = calculateProjectEstimate(request, config);

    return NextResponse.json(result);
  } catch (error) {
    console.error("[Estimator API] Error calculating estimate:", error);
    return NextResponse.json(
      { error: "Failed to calculate project estimate." },
      { status: 500 }
    );
  }
}
