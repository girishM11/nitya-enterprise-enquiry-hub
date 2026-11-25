import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { whatsappUrl } from "@/lib/enquiry";
import { COMPANY } from "@/lib/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full bg-ink text-ink-foreground shadow-lift transition-all duration-300 hover:bg-ink-soft",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
      <a
        href={whatsappUrl(`Hello ${COMPANY.name}, I would like to enquire.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
