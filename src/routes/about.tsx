import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Headset, ShieldCheck, Smile, ThumbsUp, Wrench } from "lucide-react";

import maintenanceImg from "@/assets/maintenance.jpg";
import yardImg from "@/assets/yard.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { Industries } from "@/components/site/Industries";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/site";

const TITLE = "About Us — NITYA ENTERPRISES";
const DESCRIPTION =
  "NITYA ENTERPRISES is an industrial equipment rental and sales company in Kalyan, Maharashtra, focused on quality equipment, reliable service and safety.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

const VALUES = [
  { icon: ThumbsUp, title: "Quality Equipment", text: "We supply access and material handling equipment that is fit for demanding industrial work." },
  { icon: Wrench, title: "Reliable Service", text: "We aim to be dependable at every step — from the first enquiry to the end of the job." },
  { icon: Smile, title: "Customer Satisfaction", text: "We listen to what your site actually needs and recommend the equipment that suits it." },
  { icon: Headset, title: "Professional Support", text: "Clear communication and practical guidance from people who work with this equipment." },
  { icon: CalendarClock, title: "Flexible Rental Solutions", text: "Rental arrangements planned around your project's duration and requirements." },
  { icon: ShieldCheck, title: "Commitment to Safety", text: "Working at height carries risk. Safety guides how we supply and look after equipment." },
] as const;

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A professional partner for access equipment."
        text={`${COMPANY.name} is an industrial equipment rental and sales company based in ${COMPANY.location}.`}
        image={yardImg}
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Who We Are" title="Rental, sales and service under one name.">
              {COMPANY.name} specialises in access equipment and material handling equipment — offered on rent and
              for sale — together with industrial services that keep machines working.
            </SectionHeading>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our range covers man lifts, boom lifts, scissor lifts, spider lifts, duck lifts, cranes, vertical mast
              boom lifts and aluminium scaffolding. Alongside the equipment, we provide annual maintenance contracts,
              machine maintenance, paid technical visits and equipment inspection.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/products">
                  See our equipment <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={100} className="relative">
            <img
              src={maintenanceImg}
              alt="Technician inspecting the hydraulics of a scissor lift"
              width={1400}
              height={933}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lift"
            />
            <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-xl border-2 border-primary" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow="What We Stand For" title="Six commitments behind every enquiry." />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 60} className="h-full">
                <div className="group h-full rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                  <span className="inline-flex size-12 items-center justify-center rounded-lg bg-accent text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <v.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Industries />
      <CtaBand title="Let's talk about your requirement." />
    </>
  );
}
