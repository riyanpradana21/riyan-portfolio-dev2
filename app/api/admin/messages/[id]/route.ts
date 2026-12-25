import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const status = body.status;
    if (status !== "UNREAD" && status !== "READ" && status !== "ARCHIVED") {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const item = await prisma.contactMessage.update({ where: { id }, data: { status } });
    await logActivity({
      userId: admin.userId,
      action: "UPDATE",
      entity: "ContactMessage",
      entityId: id,
      metadata: { status },
      ipAddress: getClientIp(req.headers),
    });
    return NextResponse.json({ item });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    await prisma.contactMessage.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "ContactMessage",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
