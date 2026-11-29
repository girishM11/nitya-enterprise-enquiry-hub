import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/images", () => ({
  FALLBACK_IMAGE: { src: "/industrial-fallback.jpg", srcSet: "", width: 1200, height: 800 },
}));

import { SiteImage } from "./SiteImage";

afterEach(cleanup);

describe("equipment image recovery", () => {
  it("tries the original before the industrial fallback after a responsive image fails", () => {
    render(
      <SiteImage
        image={{ src: "/original.jpg", srcSet: "/responsive.webp 480w", width: 1200, height: 800 }}
        alt="Equipment"
      />,
    );
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/original.jpg");
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/industrial-fallback.jpg");
  });

  it("switches directly to the fallback when an image has no responsive variants", () => {
    render(
      <SiteImage
        image={{ src: "/original.jpg", srcSet: "", width: 1200, height: 800 }}
        alt="Equipment"
      />,
    );
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/industrial-fallback.jpg");
  });
});
