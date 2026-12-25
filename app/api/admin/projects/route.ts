import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";
import { getClientIp, slugify } from "@/lib/security";
import { logActivity } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
    const q = req.nextUrl.searchParams.get("q")?.trim();
    const status = req.nextUrl.searchParams.get("status");
    const items = await prisma.project.findMany({
      where: {
        ...(q ? { OR: [{ title: { contains: q } }, { summary: { contains: q } }] } : {}),
        ...(status === "DRAFT" || status === "PUBLISHED" || status === "ARCHIVED"
          ? { status }
          : {}),
      },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
      include: {
        category: true,
        technologies: { include: { technology: true } },
      },
    });
    return NextResponse.json({ items });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const { technologies = [], slug: rawSlug, ...data } = parsed.data;
    const slug = slugify(rawSlug || data.title);

    const item = await prisma.$transaction(async (tx) => {
      const created = await tx.project.create({
        data: {
          ...data,
          slug,
          categoryId: data.categoryId || null,
          publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        },
      });

      for (const name of technologies) {
        const techSlug = slugify(name);
        if (!techSlug) continue;
        const tech = await tx.technology.upsert({
          where: { slug: techSlug },
          update: { name },
          create: { name, slug: techSlug },
        });
        await tx.projectTechnology.create({
          data: { projectId: created.id, technologyId: tech.id },
        });
      }

      return tx.project.findUnique({
        where: { id: created.id },
        include: { category: true, technologies: { include: { technology: true } } },
      });
    });

    await logActivity({
      userId: admin.userId,
      action: data.status === "PUBLISHED" ? "PUBLISH" : "CREATE",
      entity: "Project",
      entityId: item?.id,
      metadata: { title: data.title },
      ipAddress: getClientIp(req.headers),
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create project (slug may already exist)" }, { status: 400 });
  }
}
