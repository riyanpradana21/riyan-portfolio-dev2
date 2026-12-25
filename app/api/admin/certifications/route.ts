import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { certificationSchema } from "@/lib/validation";
import { getClientIp } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const items = await prisma.certification.findMany({
      orderBy: [{ displayOrder: "asc" }, { issueDate: "desc" }],
    });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load certifications" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = certificationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { issueDate, expirationDate, ...data } = parsed.data;
    const item = await prisma.certification.create({
      data: {
        ...data,
        issueDate: new Date(issueDate),
        expirationDate: expirationDate ? new Date(expirationDate) : null,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Certification",
      entityId: item.id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create certification" }, { status: 500 });
  }
}
