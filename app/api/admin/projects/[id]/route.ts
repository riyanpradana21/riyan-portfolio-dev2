import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";
import { getClientIp, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { technologies, slug: rawSlug, ...data } = parsed.data;
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const item = await prisma.$transaction(async (tx) => {
      await tx.project.update({
        where: { id },
        data: {
          ...data,
          slug: rawSlug ? slugify(rawSlug) : existing.slug,
          categoryId: data.categoryId || null,
          publishedAt:
            data.status === "PUBLISHED" ? existing.publishedAt ?? new Date() : existing.publishedAt,
        },
      });

      if (technologies) {
        await tx.projectTechnology.deleteMany({ where: { projectId: id } });
        for (const name of technologies) {
          const techSlug = slugify(name);
          if (!techSlug) continue;
          const tech = await tx.technology.upsert({
            where: { slug: techSlug },
            update: { name },
            create: { name, slug: techSlug },
          });
          await tx.projectTechnology.create({
            data: { projectId: id, technologyId: tech.id },
          });
        }
      }

      return tx.project.findUnique({
        where: { id },
        include: { category: true, technologies: { include: { technology: true } } },
      });
    });

    await logActivity({
      userId: admin.userId,
      action:
        data.status === "PUBLISHED" && existing.status !== "PUBLISHED"
          ? "PUBLISH"
          : data.status !== "PUBLISHED" && existing.status === "PUBLISHED"
          ? "UNPUBLISH"
          : "UPDATE",
      entity: "Project",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    await prisma.project.delete({ where: { id } });

    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "Project",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
