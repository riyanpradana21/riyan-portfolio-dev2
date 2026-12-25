import { prisma } from "@/lib/db";

export async function getSiteSettings() {
  try {
    return await prisma.siteSetting.findUnique({ where: { id: "default" } });
  } catch {
    return null;
  }
}

export async function getNavigationItems(location = "header") {
  try {
    return await prisma.navigationItem.findMany({
      where: { location, isVisible: true },
      orderBy: { displayOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getPublicProfile() {
  try {
    return await prisma.profile.findFirst({
      include: {
        socialLinks: {
          where: { isActive: true },
          orderBy: { displayOrder: "asc" },
        },
      },
    });
  } catch {
    return null;
  }
}

export async function getPublicSkills() {
  try {
    return await prisma.skillCategory.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: "asc" },
      include: {
        skills: {
          where: { isActive: true },
          orderBy: { displayOrder: "asc" },
        },
      },
    });
  } catch {
    return [];
  }
}

export async function getPublicExperiences() {
  try {
    return await prisma.experience.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { startDate: "desc" }],
      include: {
        technologies: {
          include: { technology: true },
        },
      },
    });
  } catch {
    return [];
  }
}

export async function getPublicProjects(options?: { featuredOnly?: boolean; limit?: number; categorySlug?: string }) {
  try {
    return await prisma.project.findMany({
      where: {
        status: "PUBLISHED",
        ...(options?.featuredOnly ? { isFeatured: true } : {}),
        ...(options?.categorySlug ? { category: { slug: options.categorySlug } } : {}),
      },
      orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { publishedAt: "desc" }],
      take: options?.limit,
      include: {
        category: true,
        technologies: {
          include: { technology: true },
        },
      },
    });
  } catch {
    return [];
  }
}

export async function getPublicProjectBySlug(slug: string) {
  try {
    return await prisma.project.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        category: true,
        technologies: { include: { technology: true } },
        images: { orderBy: { displayOrder: "asc" } },
      },
    });
  } catch {
    return null;
  }
}

export async function getPublicCertifications() {
  try {
    return await prisma.certification.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { issueDate: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function getPublicPosts(options?: { limit?: number; categorySlug?: string }) {
  try {
    return await prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        ...(options?.categorySlug ? { category: { slug: options.categorySlug } } : {}),
      },
      orderBy: { publishedAt: "desc" },
      take: options?.limit,
      include: {
        category: true,
        author: { select: { name: true } },
        tags: { include: { tag: true } },
      },
    });
  } catch {
    return [];
  }
}

export async function getPublicPostBySlug(slug: string) {
  try {
    return await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        category: true,
        author: { select: { name: true } },
        tags: { include: { tag: true } },
      },
    });
  } catch {
    return null;
  }
}

export async function getPublicTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: { isVisible: true },
      orderBy: { displayOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getGitHubOverview(username: string) {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6&type=owner`,
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;
    const user = await userRes.json();
    const repos = await reposRes.json();
    if (!Array.isArray(repos)) return null;

    return {
      login: user.login as string,
      publicRepos: user.public_repos as number,
      followers: user.followers as number,
      avatarUrl: user.avatar_url as string,
      profileUrl: user.html_url as string,
      repos: repos.map((r: Record<string, unknown>) => ({
        name: String(r.name ?? ""),
        description: r.description ? String(r.description) : null,
        url: String(r.html_url ?? ""),
        language: r.language ? String(r.language) : null,
        stars: Number(r.stargazers_count ?? 0),
        forks: Number(r.forks_count ?? 0),
        updatedAt: String(r.updated_at ?? ""),
      })),
    };
  } catch {
    return null;
  }
}
