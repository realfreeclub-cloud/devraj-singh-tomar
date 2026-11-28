import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/cms/auth";
import { getCmsStore } from "@/lib/cms/store";

export async function GET(req: NextRequest) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const store = getCmsStore();
    const logs = await store.getAssistantQueryLogs(100);
    return NextResponse.json(logs);
  } catch (error) {
    console.error("[Admin API] Failed to fetch assistant logs:", error);
    return NextResponse.json({ error: "Failed to fetch assistant logs" }, { status: 500 });
  }
}
