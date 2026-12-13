import { z } from "zod";

export const inquirySchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .min(6)
    .max(30)
    .regex(/^[+\d\s()-]+$/),
  productInterest: z.string().trim().min(1).max(200),
  productSlug: z.string().trim().max(120).optional(),
  message: z.string().trim().max(2000).default(""),
  locale: z.enum(["ka", "en", "ru"]).default("ka"),
  honeypot: z.string().max(200).optional(),
});
export type InquiryInput = z.input<typeof inquirySchema>;
