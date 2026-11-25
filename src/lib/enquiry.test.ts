import { describe, expect, it } from "vitest";

import { buildEnquiryMessage, enquirySchema, WELCOME_MESSAGE, whatsappTarget, whatsappUrl } from "./enquiry";
import { COMPANY, PRODUCTS, RENTAL_PRODUCTS } from "./site";

const valid = {
  fullName: "Asha Patil",
  company: "",
  mobile: "9876543210",
  email: "asha@example.com",
  service: "Equipment Rental",
  equipment: "Boom Lift",
  mode: "Rental",
  location: "Thane",
  message: "",
};

describe("enquiry", () => {
  it("sends enquiries to the company WhatsApp number +91 9137873236", () => {
    expect(whatsappUrl("hi")).toBe("https://wa.me/919137873236?text=hi");
  });

  it("puts every filled field into the WhatsApp message", () => {
    const msg = buildEnquiryMessage(enquirySchema.parse(valid));
    for (const part of ["Asha Patil", "9876543210", "asha@example.com", "Equipment Rental", "Boom Lift", "Thane"]) {
      expect(msg).toContain(part);
    }
    expect(msg).not.toContain("Company:");
  });

  it("opens WhatsApp Web on desktop and the WhatsApp app on mobile, both to +91 9137873236", () => {
    const desktop = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36";
    const android = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36";
    const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1";
    expect(whatsappTarget(desktop)).toBe("web");
    expect(whatsappTarget(android)).toBe("app");
    expect(whatsappTarget(iphone)).toBe("app");
    expect(whatsappUrl("hi", "web")).toBe("https://web.whatsapp.com/send?phone=919137873236&text=hi");
    expect(whatsappUrl("hi", "app")).toBe("https://wa.me/919137873236?text=hi");
  });

  it("pre-fills a welcome message on the chat button", () => {
    expect(WELCOME_MESSAGE.length).toBeGreaterThan(0);
    expect(decodeURIComponent(whatsappUrl(WELCOME_MESSAGE).split("text=")[1] ?? "")).toBe(WELCOME_MESSAGE);
  });

  it("requires name, mobile, email, service and location", () => {
    for (const field of ["fullName", "mobile", "email", "service", "location"] as const) {
      expect(enquirySchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    }
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid mobile number and email", () => {
    const r = enquirySchema.safeParse({ ...valid, mobile: "12345", email: "nope" });
    expect(r.success).toBe(false);
  });
});

describe("company details", () => {
  it("uses the supplied contact details", () => {
    expect(COMPANY.phone).toBe("+91 9137873236");
    expect(COMPANY.altPhone).toBe("+91 8208865417");
    expect(COMPANY.email).toBe("nityaenterprises012@gmail.com");
  });

  it("lists the 8 equipment categories, 7 of them for rental", () => {
    expect(PRODUCTS).toHaveLength(8);
    expect(RENTAL_PRODUCTS.map((p) => p.name)).toEqual([
      "Man Lift",
      "Boom Lift",
      "Scissor Lift",
      "Spider Lift",
      "Duck Lift",
      "Crane",
      "Aluminium Scaffolding",
    ]);
  });
});
