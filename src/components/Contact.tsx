import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FACILITY_TYPES } from "@/lib/content";
import { MAPS_LINK, SITE_EMAIL, SITE_PHONES } from "@/lib/site";
import { formatPhone } from "@/lib/format";

const MODELS = {
  wash: "Option One: wash only (we keep our linen)",
  full: "Option Two: full linen management",
  unsure: "Not sure yet",
} as const;
type ModelKey = keyof typeof MODELS;

type Errors = Partial<Record<"facility" | "name" | "reach", string>>;

const QuoteForm = () => {
  const [params] = useSearchParams();
  const initialType = FACILITY_TYPES.find((t) => t === params.get("type")) ?? FACILITY_TYPES[0];
  const initialModel = (["wash", "full"].includes(params.get("model") ?? "") ? params.get("model") : "unsure") as ModelKey;

  const [form, setForm] = useState({
    facility: "",
    type: initialType as string,
    size: params.get("size") ?? "",
    model: initialModel,
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const sizeLabel = form.type === "Hotel or lodge" ? "Number of rooms" : "Number of beds";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.facility.trim()) next.facility = "Enter the name of your facility.";
    if (!form.name.trim()) next.name = "Enter who we should ask for.";
    if (!form.email.trim() && !form.phone.trim()) next.reach = "Add an email or a phone number so we can reply.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = next.facility ? "q-facility" : next.name ? "q-name" : "q-email";
      document.getElementById(first)?.focus();
      return;
    }

    const lines = [
      `Facility: ${form.facility}`,
      `Type: ${form.type}`,
      form.size && `${sizeLabel}: ${form.size}`,
      `Service: ${MODELS[form.model]}`,
      `Contact person: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      "",
      form.message,
    ].filter((l): l is string => typeof l === "string");

    const subject = `Quote request: ${form.facility}`;
    window.location.href = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded border-2 border-navy p-6 sm:p-8" role="status">
        <h3 className="text-3xl font-black text-navy">Your email is ready to send</h3>
        <p className="mt-4 max-w-[50ch] text-lg text-navy/80">
          Your email app should have opened with the request filled in. Press send there and we'll reply with
          a quote. If nothing opened, email{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-bold text-navy underline">
            {SITE_EMAIL}
          </a>{" "}
          or call{" "}
          <a href={`tel:${SITE_PHONES[0]}`} className="font-bold tabular-nums text-navy underline">
            {formatPhone(SITE_PHONES[0])}
          </a>
          .
        </p>
        <button type="button" className="btn-outline mt-6" onClick={() => setSent(false)}>
          Edit the request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Request a quote">
      <div className="sm:col-span-2">
        <label htmlFor="q-facility" className="field-label">Facility name</label>
        <input
          id="q-facility"
          className="field"
          autoComplete="organization"
          value={form.facility}
          onChange={set("facility")}
          aria-invalid={!!errors.facility}
          aria-describedby={errors.facility ? "e-facility" : undefined}
        />
        {errors.facility && <p id="e-facility" className="mt-1.5 text-[0.95rem] font-bold text-code-red">{errors.facility}</p>}
      </div>

      <div>
        <label htmlFor="q-type" className="field-label">Type</label>
        <select id="q-type" className="field" value={form.type} onChange={set("type")}>
          {FACILITY_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="q-size" className="field-label">{sizeLabel}</label>
        <input id="q-size" className="field tabular-nums" type="number" inputMode="numeric" min={1} value={form.size} onChange={set("size")} />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="field-label">Service</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(MODELS) as ModelKey[]).map((k) => (
            <label
              key={k}
              className="flex min-h-[3rem] cursor-pointer items-center gap-3 rounded border-2 border-navy/30 px-3.5 py-2.5 text-[0.95rem] leading-snug text-navy transition-colors hover:border-navy has-[:checked]:border-navy has-[:checked]:bg-linen has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-code-yellow"
            >
              <input type="radio" name="model" value={k} checked={form.model === k} onChange={set("model")} className="h-4 w-4 shrink-0" />
              {MODELS[k]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="q-name" className="field-label">Contact person</label>
        <input
          id="q-name"
          className="field"
          autoComplete="name"
          value={form.name}
          onChange={set("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "e-name" : undefined}
        />
        {errors.name && <p id="e-name" className="mt-1.5 text-[0.95rem] font-bold text-code-red">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="q-email" className="field-label">Email</label>
        <input id="q-email" className="field" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.reach} aria-describedby={errors.reach ? "e-reach" : undefined} />
      </div>
      <div>
        <label htmlFor="q-phone" className="field-label">Phone</label>
        <input id="q-phone" className="field tabular-nums" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.reach} aria-describedby={errors.reach ? "e-reach" : undefined} />
      </div>
      {errors.reach && <p id="e-reach" className="-mt-2 text-[0.95rem] font-bold text-code-red sm:col-span-2">{errors.reach}</p>}

      <div className="sm:col-span-2">
        <label htmlFor="q-message" className="field-label">
          Anything else <span className="font-semibold normal-case tracking-normal text-navy/75">(optional)</span>
        </label>
        <textarea
          id="q-message"
          className="field min-h-[8rem]"
          placeholder="Current linen problems, collection times, theatre linen, uniforms…"
          value={form.message}
          onChange={set("message")}
        />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" className="btn-navy group">
          Write my quote email
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
        <p className="text-[0.95rem] text-navy/70">Opens your email app with everything filled in.</p>
      </div>
    </form>
  );
};

const Contact = () => (
  <section id="quote" className="scroll-mt-24 bg-white py-16 sm:py-24">
    <div className="wrap grid gap-16 lg:grid-cols-[1.35fr_0.9fr]">
      <div>
        <h2 className="text-3xl font-black text-navy sm:text-4xl">Request a quote</h2>
        <p className="mb-10 mt-3 max-w-[52ch] text-lg text-navy/80">
          Tell us about your facility and which model you're considering. We'll come back with a written quote.
        </p>
        <QuoteForm />
      </div>

      <aside className="space-y-10 lg:border-l-2 lg:border-navy lg:pl-12" aria-label="Contact details">
        <div>
          <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-navy">
            <Phone className="h-5 w-5" aria-hidden="true" /> Call, 24 hours
          </h2>
          <ul className="mt-3 space-y-1">
            {SITE_PHONES.map((p) => (
              <li key={p}>
                <a href={`tel:${p}`} className="font-display text-3xl font-black tabular-nums text-navy hover:underline">
                  {formatPhone(p)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-navy">
            <Mail className="h-5 w-5" aria-hidden="true" /> Email
          </h2>
          <a href={`mailto:${SITE_EMAIL}`} className="mt-2 block break-all text-lg text-navy underline">
            {SITE_EMAIL}
          </a>
        </div>
        <div>
          <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-navy">
            <MapPin className="h-5 w-5" aria-hidden="true" /> Visit
          </h2>
          <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-2 block text-lg text-navy/85 hover:text-navy hover:underline">
            Plot 2D/2E Nakasero Hill Road
            <br />
            P.O. Box 148467, Kampala, Uganda
          </a>
        </div>
      </aside>
    </div>
  </section>
);

export default Contact;
