import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { siteSettingsSchema } from "@/lib/validation";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function GET() {
  try {
    await requireAdmin();
    const settings = await prisma.siteSetting.findUnique({ where: { id: "default" } });
    const navigation = await prisma.navigationItem.findMany({ orderBy: { displayOrder: "asc" } });
    return NextResponse.json({ settings, navigation });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }
    const settings = await prisma.siteSetting.upsert({
      where: { id: "default" },
      update: parsed.data,
      create: { id: "default", ...parsed.data },
    });

    await logActivity({
      userId: admin.userId,
      action: "SETTINGS_UPDATE",
      entity: "SiteSetting",
      entityId: "default",
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ settings });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
