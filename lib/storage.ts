import crypto from "crypto";
import path from "path";
import fs from "fs/promises";

const ALLOWED_MIME_TYPES: Record<string, string[]> = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "application/pdf": [".pdf"],
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function detectMimeByMagicBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  // PNG
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47)
    return "image/png";
  // GIF
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38)
    return "image/gif";
  // WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  )
    return "image/webp";
  // PDF
  if (buf.subarray(0, 4).toString("ascii") === "%PDF") return "application/pdf";
  return null;
}

export async function saveUploadedFile(file: File, folder = "general") {
  if (file.size <= 0) throw new Error("Empty file");
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("File exceeds maximum allowed size (5 MB)");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detectedMime = detectMimeByMagicBytes(buffer);
  if (!detectedMime || !ALLOWED_MIME_TYPES[detectedMime]) {
    throw new Error("Unsupported or unsafe file type. Allowed: JPG, PNG, WEBP, GIF, PDF");
  }

  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "").toLowerCase() || "general";
  const ext = ALLOWED_MIME_TYPES[detectedMime][0];
  const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`;

  const baseDir = path.resolve(process.cwd(), process.env.MEDIA_STORAGE_PATH || "public/uploads");
  const targetDir = path.join(baseDir, safeFolder);
  await fs.mkdir(targetDir, { recursive: true });

  const filePath = path.join(targetDir, uniqueName);
  await fs.writeFile(filePath, buffer, { mode: 0o644 });

  return {
    filename: uniqueName,
    originalName: file.name.slice(0, 180),
    mimeType: detectedMime,
    sizeBytes: buffer.length,
    folder: safeFolder,
    url: `/uploads/${safeFolder}/${uniqueName}`,
  };
}

export async function deleteUploadedFile(url: string) {
  if (!url.startsWith("/uploads/")) return;
  const relative = url.replace(/^\/uploads\//, "");
  if (relative.includes("..")) return;
  const baseDir = path.resolve(process.cwd(), process.env.MEDIA_STORAGE_PATH || "public/uploads");
  const filePath = path.resolve(baseDir, relative);
  if (!filePath.startsWith(baseDir)) return;
  try {
    await fs.unlink(filePath);
  } catch {
    // ignore missing file
  }
}
