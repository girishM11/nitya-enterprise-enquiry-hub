import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { COMPANY, NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { headerHiddenAfterScroll } from "@/lib/navigation-motion";

import { PreferenceControls } from "./PreferenceControls";
import { usePreferences } from "./PreferencesProvider";
import { SiteImage } from "./SiteImage";
import { SITE_IMAGES } from "@/lib/images";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { t } = usePreferences();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const loading = useRouterState({ select: (s) => s.status === "pending" });
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const currentY = Math.max(0, window.scrollY);
      const lastY = previousY;
      setScrolled(currentY > 48);
      setHidden((current) => headerHiddenAfterScroll(lastY, currentY, current));
      if (Math.abs(currentY - previousY) >= 8 || currentY <= 96) previousY = currentY;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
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
        "site-header sticky top-0 z-50 border-b transition-[transform,background-color,box-shadow] duration-500 ease-out",
        overHero ? "border-transparent bg-transparent text-ink-foreground" : "border-border bg-background/85 text-foreground shadow-card backdrop-blur-md",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
      onFocusCapture={() => setHidden(false)}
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

      <div className="container-site grid h-[4.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label={COMPANY.name}>
          <SiteImage image={SITE_IMAGES.logo} alt="" className="h-12 w-12 shrink-0" />
          <span className="min-w-0 font-display text-base leading-tight font-extrabold sm:text-lg">
            NITYA <span className="text-primary-deep">ENTERPRISES</span>
          </span>
        </Link>

        <nav aria-label={t("Main")} className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className={cn("relative rounded-md px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100", overHero ? "text-ink-muted hover:text-ink-foreground" : "text-muted-foreground hover:text-foreground")}
              activeProps={{
                className: cn(overHero ? "text-ink-foreground" : "text-foreground", "after:scale-x-100"),
                "aria-current": "page",
              }}
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold md:flex xl:hidden 2xl:flex"
          >
            <Phone className="size-4 text-primary-deep" aria-hidden="true" />
            {COMPANY.phone}
          </a>
          <div className="hidden sm:block">
            <PreferenceControls overImage={overHero} />
          </div>
          <Button asChild variant="hero" className="hidden lg:inline-flex">
            <Link to="/contact">
              {t("Get a Quote")} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            variant={overHero ? "onDark" : "outline"}
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md xl:hidden"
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
