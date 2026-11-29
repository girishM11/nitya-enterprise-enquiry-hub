import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PreferencesProvider, usePreferences } from "./PreferencesProvider";

const storageKey = "nitya-enterprises-preferences";

describe("saved website preferences", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("keeps the chosen Marathi language after reopening the website", () => {
    const first = renderHook(usePreferences, { wrapper: PreferencesProvider });
    act(() => first.result.current.setLanguage("mr"));
    expect(JSON.parse(window.localStorage.getItem(storageKey) ?? "{}")).toMatchObject({
      language: "mr",
    });
    first.unmount();
    const reopened = renderHook(usePreferences, { wrapper: PreferencesProvider });
    expect(reopened.result.current.language).toBe("mr");
  });

  it("keeps a manual Dark Mode choice after reopening the website", () => {
    const first = renderHook(usePreferences, { wrapper: PreferencesProvider });
    act(() => first.result.current.setTheme("dark"));
    first.unmount();
    const reopened = renderHook(usePreferences, { wrapper: PreferencesProvider });
    expect(reopened.result.current.theme).toBe("dark");
    expect(reopened.result.current.resolvedTheme).toBe("dark");
  });

  it("updates System Default when the device changes from light to dark", () => {
    let systemDark = false;
    let listener: (() => void) | undefined;
    vi.spyOn(window, "matchMedia").mockImplementation(() => ({
      get matches() {
        return systemDark;
      },
      media: "(prefers-color-scheme: dark)",
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: (_event: string, callback: EventListenerOrEventListenerObject | null) => {
        if (typeof callback === "function") listener = () => callback(new Event("change"));
      },
      removeEventListener: () => undefined,
      dispatchEvent: () => true,
    }));
    const preferences = renderHook(usePreferences, { wrapper: PreferencesProvider });
    expect(preferences.result.current.resolvedTheme).toBe("light");
    act(() => {
      systemDark = true;
      listener?.();
    });
    expect(preferences.result.current.theme).toBe("system");
    expect(preferences.result.current.resolvedTheme).toBe("dark");
  });

  it("continues to allow language and theme changes when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    const preferences = renderHook(usePreferences, { wrapper: PreferencesProvider });
    act(() => {
      preferences.result.current.setLanguage("hi");
      preferences.result.current.setTheme("light");
    });
    expect(preferences.result.current.language).toBe("hi");
    expect(preferences.result.current.resolvedTheme).toBe("light");
  });
});
