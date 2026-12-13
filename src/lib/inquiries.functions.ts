import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry-schema";
import { saveInquiry } from "./inquiries.server";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => inquirySchema.parse(d))
  .handler(async ({ data }) => saveInquiry(data));
