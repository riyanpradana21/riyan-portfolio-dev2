import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
    void req;
    const [
      totalProjects,
      publishedProjects,
      draftProjects,
      totalPosts,
      publishedPosts,
      totalSkills,
      totalExperiences,
      unreadMessages,
      totalViews,
      recentActivities,
      recentMessages,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: "PUBLISHED" } }),
      prisma.project.count({ where: { status: "DRAFT" } }),
      prisma.post.count(),
      prisma.post.count({ where: { status: "PUBLISHED" } }),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.contactMessage.count({ where: { status: "UNREAD" } }),
      prisma.pageView.count(),
      prisma.activityLog.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({
      stats: {
        totalProjects,
        publishedProjects,
        draftProjects,
        totalPosts,
        publishedPosts,
        totalSkills,
        totalExperiences,
        unreadMessages,
        totalViews,
      },
      recentActivities,
      recentMessages,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load dashboard overview" }, { status: 500 });
  }
}
