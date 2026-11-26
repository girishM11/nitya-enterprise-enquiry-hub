import { describe, expect, it } from "vitest";
import { DEFAULT_LANGUAGE, DEFAULT_THEME, LANGUAGES, parseLanguage, parseTheme, resolveTheme } from "./preferences";

describe("website preferences", () => {
  it("defaults to English rather than detecting the device language", () => {
    expect(DEFAULT_LANGUAGE).toBe("en");
    expect(parseLanguage(null)).toBe("en");
    expect(parseLanguage("fr")).toBe("en");
  });
  it("supports English, Hindi, and Marathi", () => {
    expect(LANGUAGES).toEqual(["en", "hi", "mr"]);
    expect(parseLanguage("hi")).toBe("hi");
    expect(parseLanguage("mr")).toBe("mr");
  });
  it("follows the system in system mode", () => {
    expect(DEFAULT_THEME).toBe("system");
    expect(parseTheme(null)).toBe("system");
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
  });
  it("honours a manual light selection regardless of the device", () => {
    expect(parseTheme("light")).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
  });
  it("honours a manual dark selection regardless of the device", () => {
    expect(parseTheme("dark")).toBe("dark");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});