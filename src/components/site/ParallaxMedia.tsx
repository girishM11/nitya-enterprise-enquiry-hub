import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small, frame-scheduled image movement, disabled for touch and reduced-motion visitors. */
export function ParallaxMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!motion.matches) {
        element.style.setProperty("--parallax-offset", "0px");
        return;
      }
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const offset = Math.max(
        -24,
        Math.min(24, (window.innerHeight / 2 - bounds.top - bounds.height / 2) * 0.06),
      );
      element.style.setProperty("--parallax-offset", `${offset}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    motion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div className="parallax-media-layer h-full w-full">{children}</div>
    </div>
  );
}
