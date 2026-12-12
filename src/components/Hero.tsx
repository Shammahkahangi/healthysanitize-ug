import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import TagRail from "@/components/TagRail";
import { FACILITY_TYPES } from "@/lib/content";
import { SITE_PHONES } from "@/lib/site";
import { formatPhone } from "@/lib/format";
import heroPhoto from "@/assets/photos/hero-laundry.webp";

const Hero = () => {
  const navigate = useNavigate();
  const [type, setType] = useState<string>(FACILITY_TYPES[0]);
  const [size, setSize] = useState("");

  const sizeLabel = type === "Hotel or lodge" ? "Rooms" : "Beds";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ type });
    if (size) params.set("size", size);
    navigate(`/contact?${params.toString()}#quote`);
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-white pb-16 pt-4 sm:pb-24">
      <div className="wrap">
        <TagRail />

        <div className="mt-7 grid gap-10 sm:mt-10 lg:mt-12 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-12">
          <div>
            <h1 className="max-w-[17ch] text-[2.35rem] font-black leading-[0.98] tracking-[-0.035em] text-navy sm:text-6xl lg:text-[3.9rem] xl:text-[4.6rem]">
              Soiled linen out. Sealed, clean linen back.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[1.0625rem] text-navy/80 sm:mt-6 sm:text-xl">
              A medical-grade hospital laundry in Kampala, open 24 hours. We collect from hospitals, clinics and
              hotels across Uganda and return your linen inspected and sealed.
            </p>
          </div>
          <div className="photo-tag tag-drop hidden lg:block">
            <img
              src={heroPhoto}
              alt="A row of front-load industrial washing machines in a clean laundry room"
              className="aspect-[4/3] w-full object-cover"
              width={1800}
              height={1200}
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:mt-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <form
          onSubmit={onSubmit}
          className="grid grid-cols-2 items-end gap-3 rounded border-2 border-navy p-3.5 sm:gap-4 sm:p-5 md:grid-cols-[1.3fr_0.8fr_auto]"
          aria-label="Start a quote"
        >
          <div>
            <label htmlFor="hero-type" className="field-label">
              Facility
            </label>
            <select id="hero-type" className="field" value={type} onChange={(e) => setType(e.target.value)}>
              {FACILITY_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hero-size" className="field-label">
              {sizeLabel} <span className="font-semibold normal-case tracking-normal text-navy/75">(roughly)</span>
            </label>
            <input
              id="hero-size"
              className="field tabular-nums"
              type="number"
              inputMode="numeric"
              min={1}
              placeholder="e.g. 120"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-navy group col-span-2 md:col-span-1 md:min-w-[13rem]">
            Request a quote
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-navy/80 lg:flex-col lg:items-start lg:gap-y-0.5">
          <p className="flex w-full items-center gap-2 lg:mb-1">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Or call, day or night
          </p>
          {SITE_PHONES.map((p) => (
            <a
              key={p}
              href={`tel:${p}`}
              className="whitespace-nowrap font-display text-lg font-extrabold tabular-nums text-navy underline decoration-code-green decoration-2 underline-offset-4 hover:decoration-navy lg:text-[1.65rem] lg:no-underline lg:hover:underline"
            >
              {formatPhone(p)}
            </a>
          ))}
        </div>
        </div>

        <div className="photo-tag tag-drop mt-10 lg:hidden">
          <img
            src={heroPhoto}
            alt="A row of front-load industrial washing machines in a clean laundry room"
            className="aspect-[16/10] w-full object-cover"
            width={1800}
            height={1200}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
