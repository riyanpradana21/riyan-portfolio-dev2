import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { postSchema } from "@/lib/validation";
import { estimateReadingTime, getClientIp, sanitizeRichHtml, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
    const q = req.nextUrl.searchParams.get("q")?.trim();
    const items = await prisma.post.findMany({
      where: q ? { OR: [{ title: { contains: q } }, { excerpt: { contains: q } }] } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        author: { select: { name: true } },
        tags: { include: { tag: true } },
      },
    });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load posts" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { tags = [], slug: rawSlug, content, ...data } = parsed.data;
    const cleanContent = sanitizeRichHtml(content);
    const slug = slugify(rawSlug || data.title);

    const item = await prisma.$transaction(async (tx) => {
      const created = await tx.post.create({
        data: {
          ...data,
          slug,
          content: cleanContent,
          authorId: admin.userId,
          categoryId: data.categoryId || null,
          readingTimeMin: estimateReadingTime(cleanContent),
          publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        },
      });

      for (const name of tags) {
        const tagSlug = slugify(name);
        if (!tagSlug) continue;
        const tag = await tx.tag.upsert({
          where: { slug: tagSlug },
          update: { name },
          create: { name, slug: tagSlug },
        });
        await tx.postTag.create({ data: { postId: created.id, tagId: tag.id } });
      }

      return tx.post.findUnique({
        where: { id: created.id },
        include: { category: true, tags: { include: { tag: true } } },
      });
    });

    await logActivity({
      userId: admin.userId,
      action: data.status === "PUBLISHED" ? "PUBLISH" : "CREATE",
      entity: "Post",
      entityId: item?.id,
      metadata: { title: data.title },
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create article" }, { status: 400 });
  }
}
