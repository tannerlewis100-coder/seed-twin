import { describe, expect, it } from "vitest";
import { MAINTENANCE_ACTIVE, isCheckoutPath, maintenanceResponse } from "./maintenance";

describe("maintenance checkout restriction", () => {
  it("keeps checkout closed during the requested maintenance", () => {
    expect(MAINTENANCE_ACTIVE).toBe(true);
  });
  it("recognizes checkout and order-payment paths including encoded paths", () => {
    for (const path of ["/checkout", "/checkout/123", "/%63heckout", "/cart/../checkout"]) {
      expect(isCheckoutPath(path)).toBe(true);
    }
    for (const path of ["/products", "/cart", "/cart/add-item", "/order/123"]) {
      expect(isCheckoutPath(path)).toBe(false);
    }
  });
  it("rejects order and payment creation with a non-cacheable 503", async () => {
    const response = maintenanceResponse({ "Access-Control-Allow-Origin": "*" });
    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect((await response.json()).code).toBe("maintenance");
  });
});