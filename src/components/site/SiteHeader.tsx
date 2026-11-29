import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { COMPANY, NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

import { PreferenceControls } from "./PreferenceControls";
import { usePreferences } from "./PreferencesProvider";
import { SiteImage } from "./SiteImage";
import { SITE_IMAGES } from "@/lib/images";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = usePreferences();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const loading = useRouterState({ select: (s) => s.status === "pending" });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-border shadow-card" : "border-transparent",
      )}
    >
      {loading ? (
        <div
          className="absolute inset-x-0 top-0 h-0.5 overflow-hidden"
          role="progressbar"
          aria-label={t("Loading page")}
        >
          <div className="h-full w-1/3 animate-loading bg-primary" />
        </div>
      ) : null}

      <div className="container-site flex h-[4.5rem] items-center justify-between gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={COMPANY.name}>
          <SiteImage image={SITE_IMAGES.logo} alt="" className="h-12 w-12" />
          <span className="font-display text-base leading-none font-extrabold tracking-tight sm:text-lg">
            NITYA <span className="text-primary-deep">ENTERPRISES</span>
          </span>
        </Link>

        <nav aria-label={t("Main")} className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="relative rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
              activeProps={{
                className: "text-foreground after:scale-x-100",
                "aria-current": "page",
              }}
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-foreground md:flex xl:hidden 2xl:flex"
          >
            <Phone className="size-4 text-primary-deep" aria-hidden="true" />
            {COMPANY.phone}
          </a>
          <div className="hidden sm:block">
            <PreferenceControls />
          </div>
          <Button asChild variant="hero" className="hidden lg:inline-flex">
            <Link to="/contact">
              {t("Get a Quote")} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            variant="outline"
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border text-foreground xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("Close menu") : t("Open menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden border-t border-border bg-background transition-[grid-template-rows] duration-300 xl:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-transparent",
        )}
      >
        <div className="min-h-0" inert={!open}>
          <nav aria-label={t("Mobile navigation")} className="container-site flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                className="border-b border-border py-3.5 text-base font-medium text-muted-foreground"
                activeProps={{ className: "text-primary-deep", "aria-current": "page" }}
              >
                {t(link.label)}
              </Link>
            ))}
            <div className="mt-5 sm:hidden">
              <PreferenceControls expanded />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">{t("Get a Quote")}</Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href={COMPANY.phoneHref}>
                  <Phone aria-hidden="true" /> {t("Call")} {COMPANY.phone}
                </a>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
