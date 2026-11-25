import type { ComponentProps, MouseEvent } from "react";

import { WELCOME_MESSAGE, whatsappUrl, whatsappUrlForDevice } from "@/lib/enquiry";

type Props = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  /** Pre-filled message; defaults to the welcome message. */
  message?: string;
};

/**
 * The one way to link to the company WhatsApp chat. Renders a plain link that
 * works without JavaScript, and on click points it at the WhatsApp app (phones)
 * or WhatsApp Web (desktop) so the browser never treats it as a blocked popup.
 */
export function WhatsAppLink({ message = WELCOME_MESSAGE, onClick, onAuxClick, ...rest }: Props) {
  const retarget = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = whatsappUrlForDevice(message);
  };
  return (
    <a
      {...rest}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        retarget(e);
        onClick?.(e);
      }}
      onAuxClick={(e) => {
        retarget(e);
        onAuxClick?.(e);
      }}
    />
  );
}
