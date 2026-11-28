import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/cms/auth";
import { getCmsStore } from "@/lib/cms/store";

interface Params {
  params: Promise<{ id: string }>;
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const auth = await requireAdminAuth(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { id } = await params;
    const store = getCmsStore();
    const success = await store.deleteKnowledgeItem(id);

    if (!success) {
      return NextResponse.json({ error: "Knowledge item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Knowledge item deleted successfully" });
  } catch (error) {
    console.error("[Admin API] Failed to delete knowledge item:", error);
    return NextResponse.json({ error: "Failed to delete knowledge item" }, { status: 500 });
  }
}
