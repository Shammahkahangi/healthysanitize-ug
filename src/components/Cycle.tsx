import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LinenTag from "@/components/LinenTag";
import { CODE_LABEL, Code, STEPS } from "@/lib/content";
import collectPhoto from "@/assets/photos/collect-sacks.webp";
import washPhoto from "@/assets/photos/wash-machines.webp";
import finishPhoto from "@/assets/photos/finish-towels.webp";
import sealedPhoto from "@/assets/photos/sealed-garments.webp";

const BAND: Record<Code, string> = {
  red: "bg-code-red",
  yellow: "bg-code-yellow",
  white: "bg-white ring-2 ring-inset ring-navy",
  green: "bg-code-green",
};

const LEGEND: { code: Code; text: string }[] = [
  { code: "red", text: "Soiled linen, collected and sorted" },
  { code: "yellow", text: "In the wash and disinfection" },
  { code: "white", text: "Inspected and finished" },
  { code: "green", text: "Sealed, clean and delivered" },
];

const PHOTOS: { code: Code; src: string; alt: string; span: string; caption: string }[] = [
  { code: "red", src: collectPhoto, alt: "Large sacks of linen piled up for collection", span: "xl:col-span-1", caption: "Collected and sorted" },
  { code: "yellow", src: washPhoto, alt: "A long row of industrial washing machines", span: "xl:col-span-2", caption: "Washed and disinfected" },
  { code: "white", src: finishPhoto, alt: "A stack of clean, folded white towels", span: "xl:col-span-2", caption: "Inspected and folded" },
  { code: "green", src: sealedPhoto, alt: "Clean garments sealed in plastic covers on a rail", span: "xl:col-span-2", caption: "Sealed and sent back" },
];

/** Four photos, one per code colour; on wide screens they sit over their stretch of the band. */
export const CyclePhotos = ({ className = "" }: { className?: string }) => (
  <div className={`grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-7 xl:gap-0 ${className}`}>
    {PHOTOS.map((p) => (
      <figure key={p.code} className={`${p.span} xl:pr-3 xl:last:pr-0`}>
        <img
          src={p.src}
          alt={p.alt}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-t object-cover xl:aspect-auto xl:h-52"
        />
        <div className={`h-2 ${BAND[p.code]}`} />
        <figcaption className="mt-2 text-[0.9rem] font-semibold text-navy/80">{p.caption}</figcaption>
      </figure>
    ))}
  </div>
);

/** Home: the cycle as one continuous colour band, read left to right. */
export const CycleBand = () => (
  <section className="bg-linen py-20 sm:py-28" aria-labelledby="cycle-title">
    <div className="wrap">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <h2 id="cycle-title" className="text-4xl font-black text-navy sm:text-5xl">
          Every load runs red to green
        </h2>
        <ul className="grid gap-x-8 gap-y-2.5 text-navy/85 sm:grid-cols-2">
          {LEGEND.map((l) => (
            <li key={l.code} className="flex items-center gap-3">
              <span className={`swatch ${BAND[l.code]}`} aria-hidden="true" />
              {l.text}
            </li>
          ))}
        </ul>
      </div>

      <CyclePhotos className="mt-14" />

      <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 xl:gap-y-0">
        {STEPS.map((s, i) => (
          <li key={s.id} className="flex flex-col">
            <div className={`h-3 ${BAND[s.code]} ${i === 0 ? "xl:rounded-l" : ""} ${i === 6 ? "xl:rounded-r" : ""}`} />
            <div className="pr-5 pt-5">
              <h3 className="text-xl font-extrabold text-navy">
                <span className="tabular-nums text-navy/60">{i + 1}.</span> {s.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-navy/75">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link
        to="/services"
        className="mt-12 inline-flex items-center gap-2 font-display font-bold text-navy underline decoration-code-green decoration-2 hover:decoration-navy"
      >
        See both service models
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </section>
);

/** Services: the cycle in full, one tagged row per step, each an anchor target. */
export const CycleSteps = () => (
  <section className="bg-white py-20 sm:py-28" aria-labelledby="steps-title">
    <div className="wrap">
      <h2 id="steps-title" className="max-w-[20ch] text-4xl font-black text-navy sm:text-5xl">
        How a cycle runs
      </h2>
      <p className="mt-5 max-w-[60ch] text-lg text-navy/80">
        Seven steps, the same for both models. The colour tells you where your linen is: red when it leaves
        the ward, green when it comes back.
      </p>

      <CyclePhotos className="mt-12" />

      <ol className="mt-14 border-t-2 border-navy">
        {STEPS.map((s, i) => (
          <li
            key={s.id}
            id={s.id}
            className="grid scroll-mt-28 grid-cols-[auto_1fr] gap-x-5 border-b border-navy/20 py-7 sm:grid-cols-[auto_14rem_1fr] sm:gap-x-10"
          >
            <LinenTag code={s.code} className="[--tag-w:3.4rem] sm:[--tag-w:4rem]" style={{ minHeight: "5.4rem" }}>
              <span className="text-2xl font-black tabular-nums leading-none">{i + 1}</span>
            </LinenTag>
            <div>
              <h3 className="text-2xl font-extrabold text-navy">{s.title}</h3>
              <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-navy/75">
                {CODE_LABEL[s.code]}
              </p>
            </div>
            <p className="col-start-2 mt-3 max-w-[55ch] text-lg text-navy/80 sm:col-start-3 sm:mt-0">{s.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
