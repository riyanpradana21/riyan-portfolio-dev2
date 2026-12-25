import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { skillSchema } from "@/lib/validation";
import { getClientIp, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const [categories, items] = await Promise.all([
      prisma.skillCategory.findMany({ orderBy: { displayOrder: "asc" } }),
      prisma.skill.findMany({
        orderBy: [{ categoryId: "asc" }, { displayOrder: "asc" }],
        include: { category: true },
      }),
    ]);
    return NextResponse.json({ categories, items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load skills" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = skillSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { slug: rawSlug, ...data } = parsed.data;
    const slug = slugify(rawSlug || `${data.categoryId.slice(-6)}-${data.name}`);
    const item = await prisma.skill.create({
      data: { ...data, slug },
      include: { category: true },
    });

    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Skill",
      entityId: item.id,
      metadata: { name: item.name },
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create skill" }, { status: 400 });
  }
}
