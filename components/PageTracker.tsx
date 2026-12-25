"use client";

import { useEffect } from "react";

export default function PageTracker({
  path,
  entityType,
  entityId,
}: {
  path: string;
  entityType?: string;
  entityId?: string;
}) {
  useEffect(() => {
    const body = JSON.stringify({
      path,
      entityType,
      entityId,
      referrer: typeof document !== "undefined" ? document.referrer : null,
    });
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }, [path, entityType, entityId]);

  return null;
}
