import { notifyOwner } from "@lovable.dev/email-js";
import type { z } from "zod";
import type { inquirySchema } from "./inquiry-schema";

export async function saveInquiry(data: z.output<typeof inquirySchema>): Promise<{ ok: boolean }> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("inquiries").insert({
    id,
    customer_name: data.customerName,
    phone: data.phone,
    product_interest: data.productInterest,
    product_slug: data.productSlug ?? null,
    message: data.message,
    locale: data.locale,
  });
  if (error) {
    console.error("inquiry insert failed", error.message);
    return { ok: false };
  }
  if (data.honeypot) return { ok: true }; // bot: stored, not emailed
  const result = await notifyOwner(
    {
      subject: "MAGNOLIA — ახალი მოთხოვნა საიტიდან",
      text: `სახელი: ${data.customerName}\nტელეფონი: ${data.phone}\nმოდელი: ${data.productInterest}\nენა: ${data.locale}\n\nშეტყობინება:\n${data.message || "—"}`,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `inquiry-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
