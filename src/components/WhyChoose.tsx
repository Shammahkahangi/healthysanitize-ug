import { REASONS } from "@/lib/content";

const MARK = ["bg-code-red", "bg-code-yellow", "bg-white ring-2 ring-inset ring-navy", "bg-code-green", "bg-navy"];

const WhyChoose = () => (
  <section className="bg-white py-20 sm:py-28" aria-labelledby="why-title">
    <div className="wrap">
      <h2 id="why-title" className="max-w-[18ch] text-4xl font-black text-navy sm:text-5xl">
        More than clean linen: linen you never have to think about
      </h2>

      <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
        {REASONS.map((r, i) => (
          <li key={r.title} className="flex gap-5 border-t border-navy/20 py-7">
            <span className={`swatch mt-2 ${MARK[i % MARK.length]}`} aria-hidden="true" />
            <div>
              <h3 className="text-2xl font-extrabold text-navy">{r.title}</h3>
              <p className="mt-2 max-w-[48ch] text-lg text-navy/80">{r.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhyChoose;
