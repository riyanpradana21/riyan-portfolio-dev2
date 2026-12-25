import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .refine(
    (val) => {
      if (!val) return true;
      return (
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("/") ||
        val.startsWith("mailto:")
      );
    },
    { message: "Must be a valid http(s), mailto, or relative URL" }
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

export const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  professionalTitle: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(255),
  shortBio: z.string().trim().min(10).max(1000),
  fullBio: z.string().trim().min(10).max(10000),
  engineeringPhilosophy: z.string().trim().max(2000).optional().nullable(),
  location: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().nullable(),
  profilePhotoUrl: optionalUrl,
  cvFileUrl: optionalUrl,
  availabilityStatus: z.enum([
    "AVAILABLE",
    "OPEN_TO_OPPORTUNITIES",
    "BUSY",
    "UNAVAILABLE",
  ]),
  availabilityText: z.string().trim().max(160).optional().nullable(),
  githubUsername: z.string().trim().max(80).optional().nullable(),
  educationTitle: z.string().trim().max(120).optional().nullable(),
  educationInstitution: z.string().trim().max(160).optional().nullable(),
  educationStatus: z.string().trim().max(80).optional().nullable(),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(2).max(120),
  position: z.string().trim().min(2).max(120),
  employmentType: z.enum([
    "FULL_TIME",
    "PART_TIME",
    "CONTRACT",
    "INTERNSHIP",
    "FREELANCE",
  ]),
  location: z.string().trim().max(120).optional().nullable(),
  startDate: z.string().min(1),
  endDate: z.string().optional().nullable(),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().max(3000).optional().nullable(),
  responsibilities: z.string().trim().max(5000).optional().nullable(),
  companyLogoUrl: optionalUrl,
  displayOrder: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
  technologies: z.array(z.string().trim().min(1)).optional(),
});

export const skillSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().trim().min(1).max(100),
  slug: z.string().trim().max(120).optional(),
  description: z.string().trim().max(500).optional().nullable(),
  icon: z.string().trim().max(100).optional().nullable(),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().max(180).optional(),
  summary: z.string().trim().min(5).max(1000),
  description: z.string().trim().min(10).max(20000),
  thumbnailUrl: optionalUrl,
  categoryId: z.string().trim().optional().nullable(),
  githubUrl: optionalUrl,
  liveDemoUrl: optionalUrl,
  projectStatus: z.enum([
    "PLANNING",
    "IN_PROGRESS",
    "COMPLETED",
    "MAINTENANCE",
    "ARCHIVED",
  ]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  isFeatured: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  technologies: z.array(z.string().trim().min(1)).optional(),
});

export const postSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().max(220).optional(),
  excerpt: z.string().trim().min(10).max(1000),
  content: z.string().min(10).max(100000),
  featuredImageUrl: optionalUrl,
  categoryId: z.string().trim().optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  tags: z.array(z.string().trim().min(1)).optional(),
});

export const certificationSchema = z.object({
  name: z.string().trim().min(2).max(180),
  issuer: z.string().trim().min(2).max(160),
  credentialId: z.string().trim().max(120).optional().nullable(),
  credentialUrl: optionalUrl,
  issueDate: z.string().min(1),
  expirationDate: z.string().optional().nullable(),
  imageUrl: optionalUrl,
  description: z.string().trim().max(1000).optional().nullable(),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(120),
  position: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
  photoUrl: optionalUrl,
  isVisible: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(120).optional(),
  description: z.string().trim().max(400).optional().nullable(),
  type: z.enum(["BLOG", "PROJECT"]),
});

export const tagSchema = z.object({
  name: z.string().trim().min(1).max(60),
  slug: z.string().trim().max(80).optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Please enter a valid email"),
  subject: z.string().trim().min(3, "Subject is required").max(180),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  website: z.string().max(0).optional(), // honeypot anti-spam
});

export const siteSettingsSchema = z.object({
  siteName: z.string().trim().min(2).max(80),
  siteDescription: z.string().trim().min(10).max(1000),
  logoText: z.string().trim().min(2).max(40),
  faviconUrl: optionalUrl,
  primaryEmail: z.string().trim().email(),
  footerText: z.string().trim().min(4).max(500),
  defaultSeoTitle: z.string().trim().max(160).optional().nullable(),
  defaultSeoDesc: z.string().trim().max(320).optional().nullable(),
  defaultOgImage: optionalUrl,
  whatsappNumber: z.string().trim().max(30).optional().nullable(),
  maintenanceMode: z.boolean().default(false),
});
