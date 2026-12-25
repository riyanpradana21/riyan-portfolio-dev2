import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`track:${ip || "unknown"}`, 60, 60 * 1000);
    if (!rate.allowed) return NextResponse.json({ ok: false }, { status: 429 });

    const body = await req.json();
    const path = typeof body.path === "string" ? body.path.slice(0, 255) : "/";
    const entityType = typeof body.entityType === "string" ? body.entityType.slice(0, 32) : null;
    const entityId = typeof body.entityId === "string" ? body.entityId.slice(0, 64) : null;
    const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 255) : null;

    await prisma.pageView.create({
      data: {
        path,
        entityType,
        entityId,
        referrer,
        visitorHash: hashIp(ip),
      },
    });

    if (entityType === "project" && entityId) {
      await prisma.project.updateMany({
        where: { id: entityId, status: "PUBLISHED" },
        data: { viewCount: { increment: 1 } },
      });
    } else if (entityType === "post" && entityId) {
      await prisma.post.updateMany({
        where: { id: entityId, status: "PUBLISHED" },
        data: { viewCount: { increment: 1 } },
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
