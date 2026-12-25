import { describe, expect, it } from "vitest";
import { priceOrderLine } from "@/lib/order-pricing";

describe("priceOrderLine", () => {
  it("charges the listing price for a normal order", () => {
    expect(priceOrderLine({ listPrice: 350000, qty: 2, stock: 50, name: "iPhone" }).unitPrice).toBe(350000);
  });
  it("takes 8% off each unit for 6 or more", () => {
    expect(priceOrderLine({ listPrice: 350000, qty: 6, stock: 50, name: "iPhone" }).unitPrice).toBe(322000);
  });
  it("refuses more units than are in stock", () => {
    expect(() => priceOrderLine({ listPrice: 350000, qty: 3, stock: 2, name: "iPhone" })).toThrow(/Only 2/);
  });
  it("refuses an out-of-stock listing", () => {
    expect(() => priceOrderLine({ listPrice: 350000, qty: 1, stock: 0, name: "iPhone" })).toThrow(/out of stock/);
  });
});
