import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { profileSchema } from "@/lib/validation";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function GET() {
  try {
    await requireAdmin();
    const profile = await prisma.profile.findFirst({
      include: { socialLinks: { orderBy: { displayOrder: "asc" } } },
    });
    return NextResponse.json({ profile });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const existing = await prisma.profile.findFirst();
    const profile = existing
      ? await prisma.profile.update({ where: { id: existing.id }, data: parsed.data })
      : await prisma.profile.create({ data: parsed.data });

    await logActivity({
      userId: admin.userId,
      action: "UPDATE",
      entity: "Profile",
      entityId: profile.id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ profile });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
