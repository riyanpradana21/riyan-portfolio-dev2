# RIYAN.DEV — Personal Portfolio & DevOps CMS Platform

Integrated personal portfolio and custom Content Management System (CMS) for **I Putu Riyan Pradana** (DevOps Engineer), built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Prisma ORM, and **MySQL 8.x**.

## Requirements
- Node.js 20+ (tested on v22.16.0)
- MySQL 8.x database

## Setup & Deployment

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your values (never commit `.env`):
   ```env
   DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/riyan_dev"
   AUTH_SECRET="your-random-secret-min-32-chars"
   ADMIN_EMAIL="admin@riyan.dev"
   ADMIN_PASSWORD="your-strong-initial-password"
   ADMIN_NAME="I Putu Riyan Pradana"
   NEXT_PUBLIC_SITE_URL="http://localhost:3000"
   MEDIA_STORAGE_PATH="public/uploads"
   ```

3. **Create the MySQL database**
   ```sql
   CREATE DATABASE riyan_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. **Generate Prisma client, run migrations/push & seed**
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
   The seed script is **idempotent** and reads `ADMIN_EMAIL` / `ADMIN_PASSWORD` strictly from environment variables.

5. **Development server**
   ```bash
   npm run dev
   ```
   - Public site: `http://localhost:3000`
   - CMS Admin login: `http://localhost:3000/admin/login`

6. **Production build & start**
   ```bash
   npm run build
   npm run start
   ```

## Backup & Restore (MySQL)
```bash
# Backup
mysqldump -u USER -p riyan_dev > backup_riyan_dev.sql

# Restore
mysql -u USER -p riyan_dev < backup_riyan_dev.sql
```

## Security Highlights
- Single-administrator authentication (no public registration)
- `bcryptjs` password hashing + `HS256` JWT stored in `HttpOnly`, `SameSite=Lax` cookie backed by DB `sessions` table
- Server-side `requireAdmin()` check on every `/api/admin/*` route and `/admin` layout
- Zod validation & `sanitize-html` sanitization for Tiptap rich-text articles
- Magic-byte verification for Media Library uploads (`JPG`, `PNG`, `WEBP`, `GIF`, `PDF`, max 5 MB)
- Rate limiting on login and contact form + honeypot anti-spam
- Audit logging in `activity_logs`

## Contact
- Email: `riyanpradana21@gmail.com`
- LinkedIn: I Putu Riyan Pradana
- GitHub: [riyanpradana21](https://github.com/riyanpradana21)
