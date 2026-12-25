import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { experienceSchema } from "@/lib/validation";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { technologies: _unusedTechs, startDate, endDate, ...data } = parsed.data;
    void _unusedTechs;
    const item = await prisma.experience.update({
      where: { id },
      data: {
        ...data,
        startDate: new Date(startDate),
        endDate: data.isCurrent || !endDate ? null : new Date(endDate),
      },
    });

    await logActivity({
      userId: admin.userId,
      action: "UPDATE",
      entity: "Experience",
      entityId: item.id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    await prisma.experience.delete({ where: { id } });

    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "Experience",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 });
  }
}
