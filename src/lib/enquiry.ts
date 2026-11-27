import { z } from "zod";

import { COMPANY } from "./site";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
  company: z.string().trim().max(100, "Company name is too long"),
  mobile: z
    .string()
    .trim()
    .regex(/^(\+?91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email address").max(160, "Email is too long"),
  service: z.string().min(1, "Please select a service"),
  equipment: z.string().min(1, "Please select the equipment"),
  mode: z.enum(["Rental", "Purchase"], { message: "Choose rental or purchase" }),
  location: z
    .string()
    .trim()
    .min(2, "Please enter the project location")
    .max(120, "Location is too long"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
});

export type Enquiry = z.infer<typeof enquirySchema>;

/** Pre-filled greeting used by every general "chat on WhatsApp" button. */
export const WELCOME_MESSAGE = `Hello ${COMPANY.name}, I would like to enquire about your equipment and services.`;

export function buildEnquiryMessage(e: Enquiry, t: (text: string) => string = (text) => text): string {
  const lines = [
    `*${t("New enquiry for")} ${COMPANY.name}*`,
    "",
    `*${t("Name")}:* ${e.fullName}`,
    e.company ? `*${t("Company")}:* ${e.company}` : null,
    `*${t("Mobile")}:* ${e.mobile}`,
    `*${t("Email")}:* ${e.email}`,
    `*${t("Service required")}:* ${t(e.service)}`,
    `*${t("Equipment required")}:* ${t(e.equipment)}`,
    `*${t("Rental or purchase")}:* ${t(e.mode)}`,
    `*${t("Project location")}:* ${e.location}`,
    e.message ? `*${t("Message")}:* ${e.message}` : null,
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}

export type WhatsAppTarget = "app" | "web";

/**
 * "app" is the universal wa.me link (opens the WhatsApp app on phones);
 * "web" goes straight to WhatsApp Web for desktop browsers.
 */
export function whatsappUrl(text?: string, target: WhatsAppTarget = "app"): string {
  const query = text ? `text=${encodeURIComponent(text)}` : "";
  if (target === "web") {
    return `https://web.whatsapp.com/send?phone=${COMPANY.whatsappNumber}${query ? `&${query}` : ""}`;
  }
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  return query ? `${base}?${query}` : base;
}

/** Phones and tablets get the app link; everything else gets WhatsApp Web. */
export function whatsappTarget(userAgent: string, maxTouchPoints = 0): WhatsAppTarget {
  if (/Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(userAgent)) return "app";
  // iPadOS reports itself as a Mac but has a touch screen.
  if (/Macintosh/i.test(userAgent) && maxTouchPoints > 1) return "app";
  return "web";
}

/** The right WhatsApp link for the visitor's current device (browser only). */
export function whatsappUrlForDevice(text?: string): string {
  if (typeof navigator === "undefined") return whatsappUrl(text);
  return whatsappUrl(text, whatsappTarget(navigator.userAgent, navigator.maxTouchPoints));
}
