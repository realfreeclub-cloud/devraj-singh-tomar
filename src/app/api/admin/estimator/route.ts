import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/cms/auth";
import { getCmsStore } from "@/lib/cms/store";

export async function GET(req: NextRequest) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const store = getCmsStore();
    const config = await store.getEstimatorConfig();
    return NextResponse.json(config);
  } catch (error) {
    console.error("[Admin API] Failed to fetch estimator config:", error);
    return NextResponse.json({ error: "Failed to fetch estimator config" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const store = getCmsStore();
    const saved = await store.saveEstimatorConfig(body);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[Admin API] Failed to save estimator config:", error);
    return NextResponse.json({ error: "Failed to save estimator config" }, { status: 500 });
  }
}
