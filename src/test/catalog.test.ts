import { describe, expect, it } from "vitest";
import { categories, products } from "@/lib/catalog";
import { inquirySchema } from "@/lib/inquiry-schema";

describe("catalog rules", () => {
  it("has one sofa category holding every sofa, corner model and armchair", () => {
    expect(categories.some((c) => c.slug === "armchairs")).toBe(false);
    expect(categories.some((c) => c.slug === "corner-sofas")).toBe(false);
    expect(products.every((p) => p.category === "sofas")).toBe(true);
  });
  it("shows no prices", () => {
    for (const p of products) expect(p).not.toHaveProperty("price");
  });
});

describe("inquiry validation", () => {
  it("accepts a valid request and rejects a bad phone", () => {
    const base = { customerName: "ნინო", phone: "+995 555 12 34 56", productInterest: "x", locale: "ka" };
    expect(inquirySchema.safeParse(base).success).toBe(true);
    expect(inquirySchema.safeParse({ ...base, phone: "abc" }).success).toBe(false);
  });
});
