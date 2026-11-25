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

export function buildEnquiryMessage(e: Enquiry): string {
  const lines = [
    `New enquiry for ${COMPANY.name}`,
    "",
    `Name: ${e.fullName}`,
    e.company ? `Company: ${e.company}` : null,
    `Mobile: ${e.mobile}`,
    `Email: ${e.email}`,
    `Service required: ${e.service}`,
    `Equipment required: ${e.equipment}`,
    `Rental or purchase: ${e.mode}`,
    `Project location: ${e.location}`,
    e.message ? `Message: ${e.message}` : null,
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
