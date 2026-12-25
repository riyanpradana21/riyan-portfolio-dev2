import { PrismaClient, CategoryType, ContentStatus, EmploymentType, ProjectStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding RIYAN.DEV database...");

  // 1. Seed Initial Administrator (from environment variables only)
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || "I Putu Riyan Pradana";

  let adminUser = null;
  if (adminEmail && adminPassword) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    adminUser = await prisma.user.upsert({
      where: { email: adminEmail },
      update: { name: adminName },
      create: {
        email: adminEmail,
        name: adminName,
        passwordHash,
        role: "ADMIN",
        isActive: true,
      },
    });
    console.log(`Admin user ensured: ${adminUser.email}`);
  } else {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set. Skipping admin creation.");
  }

  // 2. Site Settings (idempotent)
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "RIYAN.DEV",
      siteDescription:
        "Personal portfolio of I Putu Riyan Pradana — DevOps Engineer focused on Linux systems, server infrastructure, CI/CD automation, monitoring, and DevSecOps.",
      logoText: "RIYAN.DEV",
      primaryEmail: "riyanpradana21@gmail.com",
      footerText: "Building, Automating & Securing Digital Infrastructure.",
      defaultSeoTitle: "I Putu Riyan Pradana | DevOps Engineer & Infrastructure Specialist",
      defaultSeoDesc:
        "DevOps Engineer based in Bali, Indonesia. Focused on Linux administration, Docker, Proxmox, Ansible, Terraform, CI/CD, Prometheus, Grafana, and DevSecOps.",
      defaultOgImage: "/images/og-image.png",
      whatsappNumber: "6289685941997",
      maintenanceMode: false,
    },
  });

  // 3. Navigation Items (idempotent by label+location check)
  const navItems = [
    { label: "Home", href: "/", location: "header", displayOrder: 1 },
    { label: "About", href: "/about", location: "header", displayOrder: 2 },
    { label: "Experience", href: "/experience", location: "header", displayOrder: 3 },
    { label: "Expertise", href: "/skills", location: "header", displayOrder: 4 },
    { label: "Projects", href: "/projects", location: "header", displayOrder: 5 },
    { label: "Blog", href: "/blog", location: "header", displayOrder: 6 },
    { label: "Contact", href: "/contact", location: "header", displayOrder: 7 },
  ];

  const existingNavCount = await prisma.navigationItem.count();
  if (existingNavCount === 0) {
    await prisma.navigationItem.createMany({ data: navItems });
  }

  // 4. Profile & Social Links
  let profile = await prisma.profile.findFirst();
  if (!profile) {
    profile = await prisma.profile.create({
      data: {
        fullName: "I Putu Riyan Pradana",
        professionalTitle: "DevOps Engineer",
        tagline: "Building, Automating & Securing Digital Infrastructure.",
        shortBio:
          "Hi, I'm Riyan. A DevOps Engineer focused on Linux systems, server infrastructure, automation, CI/CD, monitoring, and secure technology operations.",
        fullBio:
          "I am I Putu Riyan Pradana, a DevOps Engineer and Information Systems student at ITB STIKOM Bali based in Bali, Indonesia. My journey evolved from Frontend & Fullstack Web Development into Linux server administration, virtualization, CI/CD automation, observability, and infrastructure security. I enjoy building reliable, maintainable, and secure digital infrastructure that empowers engineering teams to ship confidently.",
        engineeringPhilosophy:
          "Automate repetitive operations, observe systems continuously, enforce security by default, and keep architectures clean and reproducible.",
        location: "Bali, Indonesia",
        email: "riyanpradana21@gmail.com",
        profilePhotoUrl: "/images/hero-content.jpeg",
        availabilityStatus: "OPEN_TO_OPPORTUNITIES",
        availabilityText: "Open to Infrastructure & DevOps Collaboration",
        githubUsername: "riyanpradana21",
        educationTitle: "S1 Sistem Informasi",
        educationInstitution: "ITB STIKOM Bali",
        educationStatus: "Graduated (May 2026)",
      },
    });
  }

  const existingSocialCount = await prisma.socialLink.count({ where: { profileId: profile.id } });
  if (existingSocialCount === 0) {
    await prisma.socialLink.createMany({
      data: [
        {
          profileId: profile.id,
          platform: "GitHub",
          label: "github.com/riyanpradana21",
          url: "https://github.com/riyanpradana21",
          icon: "github",
          displayOrder: 1,
        },
        {
          profileId: profile.id,
          platform: "LinkedIn",
          label: "LinkedIn Profile",
          url: "https://www.linkedin.com/in/i-putu-riyan-pradana-65886125b/",
          icon: "linkedin",
          displayOrder: 2,
        },
        {
          profileId: profile.id,
          platform: "Instagram",
          label: "@riyanpradana21",
          url: "https://www.instagram.com/riyanpradana21/",
          icon: "instagram",
          displayOrder: 3,
        },
        {
          profileId: profile.id,
          platform: "Email",
          label: "riyanpradana21@gmail.com",
          url: "mailto:riyanpradana21@gmail.com",
          icon: "mail",
          displayOrder: 4,
        },
      ],
    });
  }

  // 5. Skill Categories & Skills (strictly grounded in PRD & GitHub profile README)
  const skillData = [
    {
      name: "Linux & Server Administration",
      slug: "linux-server-admin",
      description: "Operating systems, remote administration, shell scripting, and service reliability.",
      icon: "terminal",
      accentColor: "#00C9FF",
      displayOrder: 1,
      skills: [
        "Linux",
        "Ubuntu Server",
        "Bash",
        "SSH",
        "Remote Server Management",
        "User & Permission Management",
        "Service Management",
        "Troubleshooting",
        "Shell Scripting",
      ],
    },
    {
      name: "Infrastructure & Virtualization",
      slug: "infrastructure-virtualization",
      description: "Containerization, hypervisor virtualization, and Infrastructure as Code.",
      icon: "server",
      accentColor: "#2563EB",
      displayOrder: 2,
      skills: ["Docker", "Proxmox", "Ansible", "Terraform"],
    },
    {
      name: "CI/CD & Automation",
      slug: "cicd-automation",
      description: "Automated build, test, deployment pipelines, and infrastructure scripting.",
      icon: "git-branch",
      accentColor: "#10B981",
      displayOrder: 3,
      skills: ["GitHub Actions", "GitLab Runner", "Python", "Automated Build & Deployment", "Infrastructure Automation"],
    },
    {
      name: "Monitoring & Observability",
      slug: "monitoring-observability",
      description: "Metrics collection, dashboards, centralized logs, and API-based monitoring.",
      icon: "activity",
      accentColor: "#00C9FF",
      displayOrder: 4,
      skills: ["Prometheus", "Grafana", "Infrastructure Monitoring", "Centralized Log Monitoring", "API-based Monitoring"],
    },
    {
      name: "DevSecOps & Cybersecurity",
      slug: "devsecops-cybersecurity",
      description: "SIEM monitoring, web application firewall, and zero-trust remote access.",
      icon: "shield-check",
      accentColor: "#10B981",
      displayOrder: 5,
      skills: ["Wazuh", "SafeLine WAF", "Teleport", "Infrastructure Security Monitoring", "Secure Remote Access"],
    },
    {
      name: "Infrastructure Management & Database",
      slug: "infrastructure-database",
      description: "Secure file transfer, database administration, and relational data engines.",
      icon: "database",
      accentColor: "#2563EB",
      displayOrder: 6,
      skills: ["SFTPGo", "CloudBeaver", "MySQL", "PostgreSQL"],
    },
    {
      name: "Software Engineering",
      slug: "software-engineering",
      description: "Fullstack web application development powering modern digital products.",
      icon: "code-2",
      accentColor: "#00C9FF",
      displayOrder: 7,
      skills: ["Laravel", "PHP", "JavaScript", "TypeScript", "React", "Next.js"],
    },
  ];

  for (const cat of skillData) {
    const category = await prisma.skillCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        accentColor: cat.accentColor,
        displayOrder: cat.displayOrder,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        icon: cat.icon,
        accentColor: cat.accentColor,
        displayOrder: cat.displayOrder,
      },
    });

    for (let i = 0; i < cat.skills.length; i++) {
      const skillName = cat.skills[i];
      const skillSlug = `${cat.slug}-${skillName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
      await prisma.skill.upsert({
        where: { slug: skillSlug },
        update: {
          name: skillName,
          categoryId: category.id,
          displayOrder: i + 1,
        },
        create: {
          name: skillName,
          slug: skillSlug,
          categoryId: category.id,
          icon: cat.icon,
          displayOrder: i + 1,
          isFeatured: i < 4,
          isActive: true,
        },
      });
    }
  }

  // 6. Technologies catalog
  const techNames = [
    "Linux",
    "Ubuntu Server",
    "Docker",
    "Proxmox",
    "Ansible",
    "Terraform",
    "GitLab Runner",
    "GitHub Actions",
    "Prometheus",
    "Grafana",
    "Wazuh",
    "SafeLine WAF",
    "Teleport",
    "SFTPGo",
    "CloudBeaver",
    "MySQL",
    "PostgreSQL",
    "Laravel",
    "PHP",
    "Python",
    "Bash",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
  ];

  const techMap = new Map<string, string>();
  for (const name of techNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const tech = await prisma.technology.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
    techMap.set(name, tech.id);
  }

  // 7. Experiences (strictly from PRD & existing repo — no fabricated responsibilities)
  const existingExpCount = await prisma.experience.count();
  if (existingExpCount === 0) {
    await prisma.experience.create({
      data: {
        company: "WNG Group",
        position: "DevOps Engineer",
        employmentType: EmploymentType.FULL_TIME,
        location: "Bali, Indonesia",
        startDate: new Date("2026-04-01"),
        isCurrent: true,
        description: "Focused on Linux infrastructure, server administration, CI/CD automation, monitoring, and security operations.",
        displayOrder: 1,
        isActive: true,
      },
    });
    await prisma.experience.create({
      data: {
        company: "WNG Group",
        position: "Internal Programmer",
        employmentType: EmploymentType.FULL_TIME,
        location: "Bali, Indonesia",
        startDate: new Date("2025-06-01"),
        endDate: new Date("2026-04-01"),
        isCurrent: false,
        description: "Internal software engineering and web application development supporting company operations.",
        displayOrder: 2,
        isActive: true,
      },
    });
    await prisma.experience.create({
      data: {
        company: "PT Visioner Lima Solusindo",
        position: "Frontend Developer",
        employmentType: EmploymentType.INTERNSHIP,
        location: "Bali, Indonesia",
        startDate: new Date("2025-03-01"),
        endDate: new Date("2025-06-01"),
        isCurrent: false,
        description: "Frontend web development building responsive user interfaces.",
        displayOrder: 3,
        isActive: true,
      },
    });
  }

  // 8. Project & Blog Categories
  const categories = [
    { name: "DevOps & Infrastructure", slug: "devops-infrastructure", type: CategoryType.PROJECT },
    { name: "Web Application", slug: "web-application", type: CategoryType.PROJECT },
    { name: "Automation", slug: "automation", type: CategoryType.PROJECT },
    { name: "Cybersecurity", slug: "cybersecurity", type: CategoryType.PROJECT },
    { name: "System Engineering", slug: "system-engineering", type: CategoryType.PROJECT },
    { name: "Linux", slug: "linux", type: CategoryType.BLOG },
    { name: "DevOps", slug: "devops", type: CategoryType.BLOG },
    { name: "Server Administration", slug: "server-administration", type: CategoryType.BLOG },
    { name: "Docker", slug: "docker", type: CategoryType.BLOG },
    { name: "CI/CD", slug: "ci-cd", type: CategoryType.BLOG },
    { name: "Monitoring", slug: "monitoring", type: CategoryType.BLOG },
    { name: "Cybersecurity", slug: "blog-cybersecurity", type: CategoryType.BLOG },
    { name: "Programming", slug: "programming", type: CategoryType.BLOG },
    { name: "Infrastructure", slug: "infrastructure", type: CategoryType.BLOG },
  ];

  const catMap = new Map<string, string>();
  for (const c of categories) {
    const record = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, type: c.type },
      create: c,
    });
    catMap.set(c.slug, record.id);
  }

  // 9. Initial Projects (no internal IPs, secrets, or fabricated metrics)
  const seedProjects = [
    {
      title: "Infrastructure Platform Systems",
      slug: "infrastructure-platform-systems",
      summary: "Virtualized Linux server infrastructure, monitoring dashboards, and security tooling architected for operational reliability.",
      description:
        "A modular infrastructure platform architecture built on Linux and Proxmox virtualization, combining container workloads with centralized observability (Prometheus & Grafana) and security monitoring (Wazuh & SafeLine WAF). Internal topology, IP addresses, and credentials are intentionally omitted.",
      thumbnailUrl: "/images/project.jpeg",
      categoryId: catMap.get("devops-infrastructure"),
      projectStatus: ProjectStatus.MAINTENANCE,
      status: ContentStatus.PUBLISHED,
      isFeatured: true,
      displayOrder: 1,
      techs: ["Linux", "Ubuntu Server", "Proxmox", "Docker", "Prometheus", "Grafana", "Wazuh", "SafeLine WAF"],
    },
    {
      title: "GitLab Infrastructure & CI/CD",
      slug: "gitlab-infrastructure-cicd",
      summary: "Automated build and deployment pipelines using GitLab Runner and Docker-based workflows.",
      description:
        "Containerized CI/CD workflow design leveraging GitLab Runner and automated shell scripts to standardize build verification, deployment repeatability, and operational safety across web services. Sensitive runner tokens and internal configurations are kept private.",
      thumbnailUrl: "/images/project.jpeg",
      categoryId: catMap.get("automation"),
      projectStatus: ProjectStatus.COMPLETED,
      status: ContentStatus.PUBLISHED,
      isFeatured: true,
      displayOrder: 2,
      techs: ["GitLab Runner", "Docker", "Linux", "Bash"],
    },
    {
      title: "EasyPOS",
      slug: "easypos",
      summary: "Modern Point of Sales web application for inventory management, sales reporting, and responsive analytics.",
      description:
        "EasyPOS is a web-based Point of Sales system designed to streamline store inventory tracking, sales transactions, and business reporting with a clean responsive interface built on Laravel and MySQL.",
      thumbnailUrl: "/images/project.jpeg",
      categoryId: catMap.get("web-application"),
      projectStatus: ProjectStatus.COMPLETED,
      status: ContentStatus.PUBLISHED,
      isFeatured: true,
      displayOrder: 3,
      techs: ["Laravel", "PHP", "MySQL", "JavaScript"],
    },
    {
      title: "WNG Net Corporate Website",
      slug: "wng-net-corporate-website",
      summary: "Company profile and service coverage landing page for an internet service provider built with Next.js.",
      description:
        "A modern ISP corporate website focused on clean presentation, coverage area discovery, and integrated subscription inquiry flows using Next.js, TypeScript, and Tailwind CSS.",
      thumbnailUrl: "/projects/wng-net.png",
      categoryId: catMap.get("web-application"),
      liveDemoUrl: "https://wng.co.id",
      projectStatus: ProjectStatus.COMPLETED,
      status: ContentStatus.PUBLISHED,
      isFeatured: true,
      displayOrder: 4,
      techs: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Kobaligids",
      slug: "kobaligids",
      summary: "Digital web platform engineered with modern frontend technologies for streamlined user discovery.",
      description:
        "Kobaligids is a web application project emphasizing clean UI, fast loading performance, and responsive usability across mobile and desktop devices.",
      thumbnailUrl: "/images/project.jpeg",
      categoryId: catMap.get("web-application"),
      projectStatus: ProjectStatus.COMPLETED,
      status: ContentStatus.PUBLISHED,
      isFeatured: false,
      displayOrder: 5,
      techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Dayu Bali Grosir",
      slug: "dayu-bali-grosir",
      summary: "Wholesale business web platform enabling catalog browsing and streamlined digital presence.",
      description:
        "Dayu Bali Grosir is a web application supporting wholesale product presentation and customer inquiry workflows with a responsive modern architecture.",
      thumbnailUrl: "/images/project.jpeg",
      categoryId: catMap.get("web-application"),
      projectStatus: ProjectStatus.COMPLETED,
      status: ContentStatus.PUBLISHED,
      isFeatured: false,
      displayOrder: 6,
      techs: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    },
  ];

  for (const p of seedProjects) {
    const project = await prisma.project.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        summary: p.summary,
        thumbnailUrl: p.thumbnailUrl,
        categoryId: p.categoryId,
        isFeatured: p.isFeatured,
        displayOrder: p.displayOrder,
      },
      create: {
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        description: p.description,
        thumbnailUrl: p.thumbnailUrl,
        categoryId: p.categoryId,
        liveDemoUrl: p.liveDemoUrl,
        projectStatus: p.projectStatus,
        status: p.status,
        isFeatured: p.isFeatured,
        displayOrder: p.displayOrder,
        publishedAt: new Date(),
      },
    });

    for (const techName of p.techs) {
      const technologyId = techMap.get(techName);
      if (technologyId) {
        await prisma.projectTechnology.upsert({
          where: {
            projectId_technologyId: { projectId: project.id, technologyId },
          },
          update: {},
          create: { projectId: project.id, technologyId },
        });
      }
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
