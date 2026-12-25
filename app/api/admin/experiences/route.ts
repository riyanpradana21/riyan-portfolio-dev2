import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { experienceSchema } from "@/lib/validation";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function GET() {
  try {
    await requireAdmin();
    const items = await prisma.experience.findMany({
      orderBy: [{ displayOrder: "asc" }, { startDate: "desc" }],
      include: { technologies: { include: { technology: true } } },
    });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to fetch experiences" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { technologies: _unusedTechs, startDate, endDate, ...data } = parsed.data;
    void _unusedTechs;
    const item = await prisma.experience.create({
      data: {
        ...data,
        startDate: new Date(startDate),
        endDate: data.isCurrent || !endDate ? null : new Date(endDate),
      },
    });

    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Experience",
      entityId: item.id,
      metadata: { company: item.company, position: item.position },
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}
