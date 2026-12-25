import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, getCurrentAdmin, revokeCurrentSession } from "@/lib/auth";
import { logActivity } from "@/lib/audit";
import { getClientIp } from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    await revokeCurrentSession();
    if (admin) {
      await logActivity({
        userId: admin.userId,
        action: "LOGOUT",
        entity: "User",
        entityId: admin.userId,
        ipAddress: getClientIp(req.headers),
      });
    }
    const response = NextResponse.json({ ok: true });
    clearSessionCookie(response);
    return response;
  } catch {
    const response = NextResponse.json({ ok: true });
    clearSessionCookie(response);
    return response;
  }
}
