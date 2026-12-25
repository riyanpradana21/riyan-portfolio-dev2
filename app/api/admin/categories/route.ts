import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { categorySchema } from "@/lib/validation";
import { getClientIp, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const [categories, tags] = await Promise.all([
      prisma.category.findMany({ orderBy: [{ type: "asc" }, { name: "asc" }] }),
      prisma.tag.findMany({ orderBy: { name: "asc" } }),
    ]);
    return NextResponse.json({ categories, tags });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load categories" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }
    const slug = slugify(parsed.data.slug || parsed.data.name);
    const item = await prisma.category.create({
      data: {
        name: parsed.data.name,
        slug,
        description: parsed.data.description ?? null,
        type: parsed.data.type,
      },
    });
    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Category",
      entityId: item.id,
      ipAddress: getClientIp(req.headers),
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create category" }, { status: 400 });
  }
}
