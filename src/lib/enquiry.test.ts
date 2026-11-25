import { describe, expect, it } from "vitest";

import { buildEnquiryMessage, enquirySchema, whatsappUrl } from "./enquiry";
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
    for (const part of ["Asha Patil", "9876543210", "asha@example.com", "Boom Lift", "Rental", "Thane"]) {
      expect(msg).toContain(part);
    }
    expect(msg).not.toContain("Company:");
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
