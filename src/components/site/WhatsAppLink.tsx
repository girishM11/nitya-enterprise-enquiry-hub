import type { ComponentProps, MouseEvent } from "react";

import { WELCOME_MESSAGE, whatsappUrl, whatsappUrlForDevice } from "@/lib/enquiry";

import { usePreferences } from "./PreferencesProvider";

type Props = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  /** Pre-filled message; defaults to the welcome message. */
  message?: string;
};

/** The single WhatsApp link used by the floating icon, footer, contact and enquiry states. */
export function WhatsAppLink({ message, onClick, onAuxClick, ...rest }: Props) {
  const { t } = usePreferences();
  const localizedMessage = t(message ?? WELCOME_MESSAGE);
  const retarget = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = whatsappUrlForDevice(localizedMessage);
  };
  return (
    <a
      {...rest}
      href={whatsappUrl(localizedMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        retarget(event);
        onClick?.(event);
      }}
      onAuxClick={(event) => {
        retarget(event);
        onAuxClick?.(event);
      }}
    />
  );
}
