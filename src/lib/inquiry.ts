import { z } from "zod";

import {
  CONTACT_EMAIL,
  DEFAULT_WHATSAPP_MESSAGE,
  INQUIRY_SERVICE_GROUPS,
  INSTAGRAM_USERNAME,
  PREFERRED_MODES,
  WHATSAPP_NUMBER,
} from "@/config/siteConfig";

const SERVICE_OPTIONS = INQUIRY_SERVICE_GROUPS.flatMap((group) => group.options);

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name must be under 80 characters"),
  college: z
    .string()
    .trim()
    .min(2, "Please enter your college and branch")
    .max(120, "Must be under 120 characters"),
  service: z
    .string()
    .refine((value) => SERVICE_OPTIONS.includes(value), "Please choose a service"),
  mode: z
    .string()
    .refine(
      (value) => (PREFERRED_MODES as readonly string[]).includes(value),
      "Please choose a preferred mode",
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters)")
    .max(800, "Message must be under 800 characters"),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export function validateInquiry(
  input: Record<keyof Inquiry, string>,
): { ok: true; data: Inquiry } | { ok: false; errors: InquiryErrors } {
  const result = inquirySchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const errors: InquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof Inquiry | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}

export function buildInquiryMessage(inquiry: Inquiry): string {
  return [
    "Hi BuilDora team, here is my inquiry:",
    "",
    `Name: ${inquiry.fullName}`,
    `College & Branch: ${inquiry.college}`,
    `Service: ${inquiry.service}`,
    `Preferred Mode: ${inquiry.mode}`,
    "",
    "Message:",
    inquiry.message,
  ].join("\n");
}

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const number = WHATSAPP_NUMBER.replace(/[+\s-]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function serviceBookingMessage(serviceTitle: string): string {
  return `Hi BuilDora team, I'd like to book: ${serviceTitle}. Please share the next steps.`;
}

/** Opens the visitor's email app with the address, subject and message filled in. */
export function emailUrl(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  subject: string = "Inquiry for BuilDora",
): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export const instagramDmUrl = `https://ig.me/m/${INSTAGRAM_USERNAME}`;
export const instagramProfileUrl = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
