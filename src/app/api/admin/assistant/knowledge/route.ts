import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/cms/auth";
import { getCmsStore } from "@/lib/cms/store";

export async function GET(req: NextRequest) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const store = getCmsStore();
    const items = await store.getKnowledgeBase();
    return NextResponse.json(items);
  } catch (error) {
    console.error("[Admin API] Failed to fetch knowledge base:", error);
    return NextResponse.json({ error: "Failed to fetch knowledge base" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();

    if (!body.title || !body.topic) {
      return NextResponse.json(
        { error: "Title and Topic are mandatory fields." },
        { status: 400 }
      );
    }

    const store = getCmsStore();
    const saved = await store.saveKnowledgeItem(body);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[Admin API] Failed to save knowledge item:", error);
    return NextResponse.json({ error: "Failed to save knowledge item" }, { status: 500 });
  }
}
