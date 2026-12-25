import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/storage";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
    const q = req.nextUrl.searchParams.get("q")?.trim();
    const items = await prisma.media.findMany({
      where: q ? { originalName: { contains: q } } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general");
    const altText = String(formData.get("altText") || "").trim() || null;

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const saved = await saveUploadedFile(file, folder);
    const item = await prisma.media.create({
      data: {
        ...saved,
        altText,
        uploadedById: admin.userId,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: "CREATE",
      entity: "Media",
      entityId: item.id,
      metadata: { filename: item.filename, mimeType: item.mimeType },
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 }
    );
  }
}
