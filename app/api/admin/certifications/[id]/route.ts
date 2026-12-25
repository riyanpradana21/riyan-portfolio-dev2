import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { certificationSchema } from "@/lib/validation";
import { getClientIp } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const parsed = certificationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }
    const { issueDate, expirationDate, ...data } = parsed.data;
    const item = await prisma.certification.update({
      where: { id },
      data: {
        ...data,
        issueDate: new Date(issueDate),
        expirationDate: expirationDate ? new Date(expirationDate) : null,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: "UPDATE",
      entity: "Certification",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update certification" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    await prisma.certification.delete({ where: { id } });

    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "Certification",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete certification" }, { status: 500 });
  }
}
