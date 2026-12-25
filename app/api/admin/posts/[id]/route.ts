import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { postSchema } from "@/lib/validation";
import { estimateReadingTime, getClientIp, sanitizeRichHtml, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const { tags, slug: rawSlug, content, ...data } = parsed.data;
    const cleanContent = sanitizeRichHtml(content);

    const item = await prisma.$transaction(async (tx) => {
      await tx.post.update({
        where: { id },
        data: {
          ...data,
          slug: rawSlug ? slugify(rawSlug) : existing.slug,
          content: cleanContent,
          categoryId: data.categoryId || null,
          readingTimeMin: estimateReadingTime(cleanContent),
          publishedAt:
            data.status === "PUBLISHED" ? existing.publishedAt ?? new Date() : existing.publishedAt,
        },
      });

      if (tags) {
        await tx.postTag.deleteMany({ where: { postId: id } });
        for (const name of tags) {
          const tagSlug = slugify(name);
          if (!tagSlug) continue;
          const tag = await tx.tag.upsert({
            where: { slug: tagSlug },
            update: { name },
            create: { name, slug: tagSlug },
          });
          await tx.postTag.create({ data: { postId: id, tagId: tag.id } });
        }
      }

      return tx.post.findUnique({
        where: { id },
        include: { category: true, tags: { include: { tag: true } } },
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
      entity: "Post",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;
    await prisma.post.delete({ where: { id } });

    await logActivity({
      userId: admin.userId,
      action: "DELETE",
      entity: "Post",
      entityId: id,
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
  }
}
