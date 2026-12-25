# RIYAN.DEV — Personal Portfolio & DevOps CMS Platform

Integrated personal portfolio and custom Content Management System (CMS) for **I Putu Riyan Pradana** (DevOps Engineer), built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Prisma ORM, and **MySQL 8.x**.

## Requirements
- Node.js 20.9+ (tested on v22.16.0)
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
   npx prisma db seed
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

## Deploy to cPanel

This app requires a Node.js application and cannot be deployed as a static export. Your home directory already contains `~/web-portfolio`, which is outside `public_html`; use it as the application root only after confirming it is this repository. Do not move or replace files in `public_html`, which also contains other hosted sites.

1. In cPanel's **Setup Node.js App**, create a production application with Node.js 20.9+:
   - Application root: `web-portfolio` (only if the verification below confirms it is the right repository).
   - Application URL: `rpbalitech.my.id` at `/`.
   - Application startup file: `server.js`.
   - Add `NODE_ENV=production`.

   Use cPanel's displayed activation command to activate that application's Node.js environment in Terminal.
2. Verify the existing directory before pulling or changing anything:
   ```bash
   cd ~/web-portfolio
   pwd
   git remote -v
   git status --short
   git branch --show-current
   ```
   Confirm the remote is `riyanpradana21/riyan-portfolio-dev2`, the branch is `main`, and there are no local changes before running `git pull origin main`.
3. Create a MySQL database and user in cPanel, then grant that user access to the database. Copy the example environment file and edit it **on the server only**:
   ```bash
   cd ~/web-portfolio
   [ -f .env ] || cp .env.example .env
   nano .env
   chmod 600 .env
   ```
   Set `DATABASE_URL` to the exact cPanel database/user names and `localhost`; URL-encode special characters in the database password. Set `NEXT_PUBLIC_SITE_URL="https://rpbalitech.my.id"`, generate a unique `AUTH_SECRET` (for example with `openssl rand -hex 32`), and set a strong initial `ADMIN_PASSWORD`. Never send or commit `.env`. Prisma commands and `next build` read `.env`; also add the runtime variables to cPanel's application environment settings because starting `server.js` does not load `.env` automatically.
4. In the activated Node.js environment, from `~/web-portfolio`, install dependencies and prepare the app:
   ```bash
   npm ci
   npx prisma generate
   npx prisma migrate deploy
   npx prisma db seed
   npm run build
   ```
   Run `npx prisma db seed` once for a fresh database. Ensure `public/uploads` is writable by the application; uploaded media is excluded from Git and should be backed up separately.
5. Restart the Node.js application in cPanel and enable/verify SSL for `https://rpbalitech.my.id`.

For later releases, confirm the worktree is clean before pulling, install dependencies if the lockfile changed, run `npx prisma generate`, apply pending migrations, run `npm run build`, then restart the application. Back up the database before schema changes. Keep `public/uploads` backed up separately.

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
