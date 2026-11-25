import { CheckCircle2, Send } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { buildEnquiryMessage, enquirySchema, whatsappUrlForDevice } from "@/lib/enquiry";
import { EQUIPMENT_OPTIONS, SERVICE_OPTIONS } from "@/lib/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

type Values = {
  fullName: string;
  company: string;
  mobile: string;
  email: string;
  service: string;
  equipment: string;
  mode: string;
  location: string;
  message: string;
};
type Field = keyof Values;

const EMPTY: Values = {
  fullName: "",
  company: "",
  mobile: "",
  email: "",
  service: "",
  equipment: "",
  mode: "",
  location: "",
  message: "",
};

const control =
  "w-full rounded-md border border-input bg-background px-3.5 py-3 text-base text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 aria-[invalid=true]:border-destructive";

export function EnquiryForm({ defaults, title = "Send an enquiry" }: { defaults?: Partial<Values>; title?: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ ...EMPTY, ...defaults });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      if (!e[field]) return e;
      const next = { ...e };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = enquirySchema.safeParse(values);
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please check the highlighted fields.");
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const message = buildEnquiryMessage(result.data);
    setSentMessage(message);
    // Opened directly inside the click so browsers don't treat it as a blocked popup.
    const opened = window.open(whatsappUrlForDevice(message), "_blank");
    if (opened) {
      opened.opener = null;
      toast.success("Enquiry ready — review it in WhatsApp and press send.");
    } else {
      toast.info("Tap “Open WhatsApp” to review and send your enquiry.");
    }
  };

  if (sentMessage) {
    return (
      <div role="status" className="rounded-xl border border-border bg-card p-8 text-center shadow-card sm:p-12">
        <CheckCircle2 className="mx-auto size-14 text-whatsapp" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-extrabold">Your enquiry is ready to send</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          WhatsApp should have opened with your details filled in. Review the message and press send there to reach us. If it didn't open,
          use the button below.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild variant="whatsapp" size="xl">
            <WhatsAppLink message={sentMessage}>
              <WhatsAppIcon /> Open WhatsApp
            </WhatsAppLink>
          </Button>
          <Button
            variant="outline"
            size="xl"
            onClick={() => {
              setSentMessage(null);
              setValues({ ...EMPTY, ...defaults });
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const field = (name: Field, label: string, required: boolean, input: (props: FieldProps) => ReactNode) => {
    const id = `${uid}-${name}`;
    const error = errors[name];
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
          {label} {required ? <span className="text-primary-deep">*</span> : <span className="font-normal text-muted-foreground">(optional)</span>}
        </label>
        {input({
          id,
          name,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
        })}
        {error ? (
          <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-9">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fill in the details and we'll open WhatsApp with your enquiry ready to send.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {field("fullName", "Full Name", true, (p) => (
          <input {...p} type="text" autoComplete="name" maxLength={80} className={control} value={values.fullName} onChange={(e) => set("fullName")(e.target.value)} />
        ))}
        {field("company", "Company Name", false, (p) => (
          <input {...p} type="text" autoComplete="organization" maxLength={100} className={control} value={values.company} onChange={(e) => set("company")(e.target.value)} />
        ))}
        {field("mobile", "Mobile Number", true, (p) => (
          <input {...p} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit mobile number" className={control} value={values.mobile} onChange={(e) => set("mobile")(e.target.value)} />
        ))}
        {field("email", "Email Address", true, (p) => (
          <input {...p} type="email" autoComplete="email" maxLength={160} className={control} value={values.email} onChange={(e) => set("email")(e.target.value)} />
        ))}
        {field("service", "Service Required", true, (p) => (
          <select {...p} className={control} value={values.service} onChange={(e) => set("service")(e.target.value)}>
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ))}
        {field("equipment", "Equipment Required", true, (p) => (
          <select {...p} className={control} value={values.equipment} onChange={(e) => set("equipment")(e.target.value)}>
            <option value="">Select equipment</option>
            {EQUIPMENT_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ))}

        <fieldset aria-describedby={errors.mode ? `${uid}-mode-error` : undefined}>
          <legend className="mb-1.5 block text-sm font-semibold">
            Rental or Purchase <span className="text-primary-deep">*</span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {(["Rental", "Purchase"] as const).map((m, i) => (
              <label
                key={m}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-md border px-3 py-3 text-base font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40",
                  values.mode === m
                    ? "border-primary bg-accent text-foreground"
                    : "border-input bg-background text-muted-foreground hover:border-primary/60",
                  errors.mode && "border-destructive",
                )}
              >
                <input
                  id={i === 0 ? `${uid}-mode` : undefined}
                  type="radio"
                  name="mode"
                  value={m}
                  checked={values.mode === m}
                  onChange={() => set("mode")(m)}
                  className="sr-only"
                />
                {m}
              </label>
            ))}
          </div>
          {errors.mode ? (
            <p id={`${uid}-mode-error`} className="mt-1.5 text-sm font-medium text-destructive">
              {errors.mode}
            </p>
          ) : null}
        </fieldset>

        {field("location", "Project Location", true, (p) => (
          <input {...p} type="text" maxLength={120} placeholder="City / site" className={control} value={values.location} onChange={(e) => set("location")(e.target.value)} />
        ))}

        <div className="sm:col-span-2">
          {field("message", "Message", false, (p) => (
            <textarea {...p} rows={4} maxLength={1000} placeholder="Duration, working height, quantity or anything else we should know" className={cn(control, "resize-y")} value={values.message} onChange={(e) => set("message")(e.target.value)} />
          ))}
        </div>
      </div>

      <Button type="submit" variant="hero" size="xl" className="mt-7 w-full sm:w-auto">
        <Send aria-hidden="true" /> Send Enquiry
      </Button>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};
