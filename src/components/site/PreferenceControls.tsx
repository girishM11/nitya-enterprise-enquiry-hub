import { Check, ChevronDown, Languages, Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGES, THEMES, type Language, type Theme } from "@/lib/preferences";
import { cn } from "@/lib/utils";

import { usePreferences } from "./PreferencesProvider";

const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  hi: "हिन्दी",
  mr: "मराठी",
};

const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor } as const;
const THEME_LABELS: Record<Theme, string> = {
  light: "Light Mode",
  dark: "Dark Mode",
  system: "System Default",
};

export function PreferenceControls({ expanded = false }: { expanded?: boolean }) {
  const { language, theme, setLanguage, setTheme, t } = usePreferences();
  const ThemeIcon = THEME_ICONS[theme];

  return (
    <div className={cn("flex items-center gap-2", expanded && "grid grid-cols-2")}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            type="button"
            aria-label={t("Language")}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent",
              expanded ? "w-full" : "min-w-11",
            )}
          >
            <Languages className="size-4 text-primary-deep" aria-hidden="true" />
            <span>{expanded ? LANGUAGE_NAMES[language] : language.toUpperCase()}</span>
            <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel>{t("Language")}</DropdownMenuLabel>
          {LANGUAGES.map((option) => (
            <DropdownMenuItem
              key={option}
              onSelect={() => setLanguage(option)}
              className="cursor-pointer justify-between py-2.5"
            >
              {LANGUAGE_NAMES[option]}
              {language === option ? (
                <Check className="text-primary-deep" aria-hidden="true" />
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            type="button"
            aria-label={t("Theme")}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent",
              expanded ? "w-full" : "min-w-11",
            )}
          >
            <ThemeIcon className="size-4 text-primary-deep" aria-hidden="true" />
            {expanded ? <span>{t(THEME_LABELS[theme])}</span> : null}
            <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>{t("Theme")}</DropdownMenuLabel>
          {THEMES.map((option) => {
            const Icon = THEME_ICONS[option];
            return (
              <DropdownMenuItem
                key={option}
                onSelect={() => setTheme(option)}
                className="cursor-pointer py-2.5"
              >
                <Icon aria-hidden="true" />
                <span className="flex-1">{t(THEME_LABELS[option])}</span>
                {theme === option ? (
                  <Check className="text-primary-deep" aria-hidden="true" />
                ) : null}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
