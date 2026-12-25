import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validation";
import { getClientIp } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const items = await prisma.testimonial.findMany({ orderBy: { displayOrder: "asc" } });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load testimonials" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }
    const item = await prisma.testimonial.create({ data: parsed.data });
    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Testimonial",
      entityId: item.id,
      ipAddress: getClientIp(req.headers),
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create testimonial" }, { status: 500 });
  }
}
