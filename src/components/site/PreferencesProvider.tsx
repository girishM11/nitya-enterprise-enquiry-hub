import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_LANGUAGE,
  DEFAULT_THEME,
  parseLanguage,
  parseTheme,
  resolveTheme,
  type Language,
  type Theme,
} from "@/lib/preferences";
import { translations } from "@/lib/translations";

const STORAGE_KEY = "nitya-enterprises-preferences";

type PreferencesContextValue = {
  language: Language;
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  t: (text: string) => string;
};

const PreferencesContext = createContext<PreferencesContextValue>({
  language: DEFAULT_LANGUAGE,
  theme: DEFAULT_THEME,
  resolvedTheme: "light",
  setLanguage: () => undefined,
  setTheme: () => undefined,
  t: (text) => text,
});

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);
  const [systemDark, setSystemDark] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasAppliedTheme = useRef(false);
  const resolvedTheme = resolveTheme(theme, systemDark);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const preferences = JSON.parse(saved) as { language?: unknown; theme?: unknown };
        setLanguage(parseLanguage(preferences.language));
        setTheme(parseTheme(preferences.theme));
      }
    } catch {
      // A blocked or malformed preference store should never prevent the site loading.
    }
    setLoaded(true);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () => setSystemDark(media.matches);
    updateSystemTheme();
    media.addEventListener("change", updateSystemTheme);
    return () => media.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ language, theme }));
    } catch {
      // Preferences still work for this visit when storage is unavailable.
    }
  }, [language, loaded, theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    if (hasAppliedTheme.current) {
      root.classList.add("theme-transition");
      timeout = setTimeout(() => root.classList.remove("theme-transition"), 220);
    }
    root.classList.toggle("dark", resolvedTheme === "dark");
    root.style.colorScheme = resolvedTheme;
    root.dataset["theme"] = resolvedTheme;
    hasAppliedTheme.current = true;
    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [resolvedTheme]);

  const t = useCallback(
    (text: string) => {
      if (language === "en") return text;
      return translations[text]?.[language] ?? text;
    },
    [language],
  );

  const value = useMemo(
    () => ({ language, theme, resolvedTheme, setLanguage, setTheme, t }),
    [language, resolvedTheme, t, theme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
