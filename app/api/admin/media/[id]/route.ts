import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { deleteUploadedFile } from "@/lib/storage";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const existing = await prisma.media.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    await deleteUploadedFile(existing.url);
    await prisma.media.delete({ where: { id } });

    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "Media",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
