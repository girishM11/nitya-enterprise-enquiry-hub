import { describe, expect, it } from "vitest";

import { headerHiddenAfterScroll } from "./navigation-motion";

describe("navbar scroll direction", () => {
  it("hides when scrolling up away from the top", () => {
    expect(headerHiddenAfterScroll(400, 360, false)).toBe(true);
  });
  it("reappears when scrolling down", () => {
    expect(headerHiddenAfterScroll(360, 400, true)).toBe(false);
  });
  it("stays accessible at the top", () => {
    expect(headerHiddenAfterScroll(120, 80, true)).toBe(false);
  });
  it("ignores tiny scroll changes", () => {
    expect(headerHiddenAfterScroll(300, 297, false)).toBe(false);
    expect(headerHiddenAfterScroll(300, 303, true)).toBe(true);
  });
});