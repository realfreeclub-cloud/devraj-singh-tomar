import { NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/store";

export async function GET() {
  try {
    const store = getCmsStore();
    const config = await store.getEstimatorConfig();
    return NextResponse.json(config);
  } catch (error) {
    console.error("[Estimator API] Failed to fetch pricing config:", error);
    return NextResponse.json(
      { error: "Failed to load pricing configuration" },
      { status: 500 }
    );
  }
}
