import { NextRequest, NextResponse } from "next/server";
import { getStoreBySlug } from "@/lib/stores";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const store = getStoreBySlug(id);
  if (!store) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }
  return NextResponse.json(store);
}
