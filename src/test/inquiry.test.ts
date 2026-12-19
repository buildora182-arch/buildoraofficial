import { describe, expect, it } from "vitest";

import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/config/siteConfig";
import {
  buildInquiryMessage,
  emailUrl,
  serviceBookingMessage,
  validateInquiry,
  whatsappUrl,
} from "@/lib/inquiry";

const valid = {
  fullName: "Asha Rao",
  college: "ABC College, BCA",
  service: "Guided Project — Tier 3: Complete Guided Package",
  mode: "Offline",
  message: "I need help building a library management app.",
};

describe("inquiry form", () => {
  it("rejects an inquiry with missing fields and names each one", () => {
    const result = validateInquiry({ fullName: "", college: "", service: "", mode: "", message: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(
        ["college", "fullName", "message", "mode", "service"].sort(),
      );
    }
  });

  it("rejects a service that is not in the list", () => {
    const result = validateInquiry({ ...valid, service: "Ready-made assignment" });
    expect(result.ok).toBe(false);
  });

  it("pre-fills WhatsApp with every field of a valid inquiry", () => {
    const result = validateInquiry(valid);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const url = new URL(whatsappUrl(buildInquiryMessage(result.data)));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    const text = url.searchParams.get("text") ?? "";
    for (const value of Object.values(valid)) expect(text).toContain(value);
  });

  it("opens the general chat with the default greeting", () => {
    expect(whatsappUrl()).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20BuilDora%20team%2C%20I'd%20like%20to%20know%20more%20about%20your%20services!`,
    );
  });

  it("pre-fills an email to the team with every field of a valid inquiry", () => {
    const result = validateInquiry(valid);
    if (!result.ok) throw new Error("expected a valid inquiry");
    const url = emailUrl(buildInquiryMessage(result.data));
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    const body = decodeURIComponent(url.split("&body=")[1] ?? "");
    for (const value of Object.values(valid)) expect(body).toContain(value);
  });

  it("mentions the specific service in a booking message", () => {
    expect(serviceBookingMessage("ATS-Friendly Resume & Profile Building")).toContain(
      "ATS-Friendly Resume & Profile Building",
    );
  });
});
