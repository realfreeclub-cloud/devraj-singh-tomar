import { AnalyticsEventType } from "@/lib/cms/types";

let lastTrackedPath = "";
let lastTrackedTime = 0;

export function trackEvent(
  type: AnalyticsEventType,
  customPath?: string,
  metadata?: Record<string, any>
): void {
  if (typeof window === "undefined") return;

  const path = customPath || window.location.pathname || "/";
  const now = Date.now();

  // Deduplicate rapid identical page views within 2.5 seconds
  if (type === "page_view" && path === lastTrackedPath && now - lastTrackedTime < 2500) {
    return;
  }

  if (type === "page_view") {
    lastTrackedPath = path;
    lastTrackedTime = now;
  }

  const payload = JSON.stringify({
    type,
    path,
    metadata,
  });

  try {
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      const sent = navigator.sendBeacon("/api/analytics/event", blob);
      if (sent) return;
    }

    fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Intentionally silent: telemetry should never interrupt app behavior
    });
  } catch {
    // Intentionally silent
  }
}
