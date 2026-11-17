// Shared switch: browsing stays available, checkout is temporarily closed.
export const MAINTENANCE_ACTIVE = true;
export const MAINTENANCE_MESSAGE = "Currently in maintenance. Checkout is temporarily unavailable.";

export function isCheckoutPath(path: string): boolean {
  try {
    const normalized = new URL(decodeURIComponent(path), "https://store.invalid").pathname;
    return /\/checkout(?:\/|$)/i.test(normalized);
  } catch {
    return true;
  }
}

export function maintenanceResponse(headers: HeadersInit = {}): Response {
  return Response.json(
    { code: "maintenance", error: MAINTENANCE_MESSAGE, message: MAINTENANCE_MESSAGE },
    { status: 503, headers: { ...Object.fromEntries(new Headers(headers)), "Cache-Control": "no-store" } },
  );
}