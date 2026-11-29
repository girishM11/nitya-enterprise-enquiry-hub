import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { COMPANY, EQUIPMENT_OPTIONS, SERVICE_OPTIONS } from "@/lib/site";

const TITLE = "Contact Us — Get a Quote | NITYA ENTERPRISES";
const DESCRIPTION =
  "Contact NITYA ENTERPRISES in Kalyan, Maharashtra for equipment rental, sales and service enquiries. Call +91 9137873236 or message us on WhatsApp.";

type ContactSearch = { mode?: "Rental" | "Purchase"; equipment?: string; service?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const output: ContactSearch = {};
    if (search["mode"] === "Rental" || search["mode"] === "Purchase") output.mode = search["mode"];
    if (
      typeof search["equipment"] === "string" &&
      (EQUIPMENT_OPTIONS as readonly string[]).includes(search["equipment"])
    ) {
      output.equipment = search["equipment"];
    }
    if (
      typeof search["service"] === "string" &&
      (SERVICE_OPTIONS as readonly string[]).includes(search["service"])
    ) {
      output.service = search["service"];
    }
    return output;
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = usePreferences();
  const search = Route.useSearch();
  const defaults: { mode?: string; equipment?: string; service?: string } = {};
  if (search.mode) {
    defaults["mode"] = search.mode;
    defaults["service"] = search.mode === "Rental" ? "Equipment Rental" : "Equipment Sales";
  }
  if (search.equipment) defaults["equipment"] = search.equipment;
  if (search.service) defaults["service"] = search.service;

  return (
    <>
      <PageHero
        eyebrow={t("Contact Us")}
        title={t("Get a quote for your project.")}
        text={t(
          "Send an enquiry, message us on WhatsApp, call or email — whichever is easiest for you.",
        )}
        image={SITE_IMAGES.crane}
      />

      <section className="py-16 sm:py-24">
        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14">
          <Reveal>
            <EnquiryForm key={JSON.stringify(search)} defaults={defaults} />
          </Reveal>

          <Reveal delay={100} className="space-y-6">
            <div className="ink-grid rounded-xl bg-ink p-7 text-ink-foreground shadow-lift sm:p-9">
              <h2 className="text-2xl font-extrabold">{t("Reach us directly")}</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-widest text-ink-muted uppercase">
                      {t("Phone")}
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-1 block text-base font-semibold hover:text-primary"
                    >
                      {COMPANY.phone}
                    </a>
                    <a
                      href={COMPANY.altPhoneHref}
                      className="block text-base font-semibold hover:text-primary"
                    >
                      {COMPANY.altPhone}{" "}
                      <span className="font-normal text-ink-muted">{t("(alternate)")}</span>
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-widest text-ink-muted uppercase">
                      {t("Email")}
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-1 block text-base font-semibold break-all hover:text-primary"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-widest text-ink-muted uppercase">
                      {t("Location")}
                    </p>
                    <p className="mt-1 text-base font-semibold">{t(COMPANY.location)}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 grid gap-3">
                <Button
                  asChild
                  variant="whatsapp"
                  size="xl"
                  className="h-auto min-h-12 whitespace-normal px-3 py-3 text-center sm:px-7"
                >
                  <WhatsAppLink>
                    <WhatsAppIcon /> {t("Chat on WhatsApp")}
                  </WhatsAppLink>
                </Button>
                <Button asChild variant="hero" size="xl">
                  <a href={COMPANY.phoneHref}>
                    <Phone aria-hidden="true" /> {t("Call Now")}
                  </a>
                </Button>
                <Button asChild variant="onDark" size="xl">
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`${t("Enquiry for")} ${COMPANY.name}`)}`}
                  >
                    <Mail aria-hidden="true" /> {t("Email Us")}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="map-heading" className="bg-surface py-16 sm:py-24">
        <div className="container-site">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-primary-deep">{t("Find Us")}</p>
              <h2 id="map-heading" className="mt-4 text-3xl font-extrabold sm:text-4xl">
                {t(COMPANY.location)}
              </h2>
            </div>
            <Button asChild variant="outline" size="xl">
              <a href={COMPANY.mapLink} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" /> {t("Open in Google Maps")}
              </a>
            </Button>
          </Reveal>
          <Reveal
            delay={100}
            className="mt-8 overflow-hidden rounded-xl border border-border shadow-card"
          >
            <iframe
              title={`${t("Map showing")} ${t(COMPANY.location)}`}
              src={COMPANY.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[26rem] w-full border-0"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
