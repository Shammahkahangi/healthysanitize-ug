import { Check, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { MODEL_ROWS } from "@/lib/content";
import LinenTag from "@/components/LinenTag";

const Cell = ({ value }: { value: string | boolean }) => {
  if (value === true)
    return (
      <span className="inline-flex items-center gap-2 text-code-green-ink">
        <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (value === false)
    return (
      <span className="inline-flex text-navy/40">
        <Minus className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="font-semibold leading-snug text-navy">{value}</span>;
};

const RecommendedTag = ({ className = "" }: { className?: string }) => (
  <LinenTag
    code="green"
    className={`absolute top-0 [--tag-w:7.4rem] ${className}`}
    style={{ paddingTop: "2.35rem", paddingInline: "0.5rem", transform: "rotate(3deg)", transformOrigin: "50% 0" }}
  >
    <span className="text-center text-[0.8rem] font-extrabold leading-tight">Recommended</span>
  </LinenTag>
);

const MODELS = [
  {
    key: "one" as const,
    name: "Wash only",
    option: "Option One",
    note: "You own the linen; we launder it.",
    href: "/contact?model=wash#quote",
    cta: "Quote: wash only",
  },
  {
    key: "two" as const,
    name: "Full linen management",
    option: "Option Two",
    note: "Clinova supplies, tracks and replaces.",
    href: "/contact?model=full#quote",
    cta: "Quote: full management",
  },
];

/** The two partnership models as one comparison a procurement officer can read row by row. */
const Services = ({ showIntro = true }: { showIntro?: boolean }) => (
  <section className="bg-white py-20 sm:py-28" aria-labelledby="models-title">
    <div className="wrap">
      {showIntro ? (
        <div className="max-w-[44rem]">
          <h2 id="models-title" className="text-4xl font-black text-navy sm:text-5xl">
            Two ways to work with us
          </h2>
          <p className="mt-5 text-lg text-navy/80">
            Keep your own linen and send us the wash, or hand over the linen itself: branded stock, tracked,
            replaced when it wears out, and never short on the ward.
          </p>
        </div>
      ) : (
        <h2 id="models-title" className="sr-only">
          Partnership models
        </h2>
      )}

      {/* Wide screens: one ruled table */}
      <table className={`${showIntro ? "mt-14" : ""} hidden w-full border-collapse text-left md:table`}>
        <caption className="sr-only">Option One compared with Option Two</caption>
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="w-[44%] pb-5" />
            {MODELS.map((m) => (
              <th
                key={m.key}
                scope="col"
                className={`relative w-[28%] px-5 pb-5 ${m.key === "two" ? "bg-linen pt-24" : ""}`}
              >
                {m.key === "two" && <RecommendedTag className="right-5" />}
                <p className="font-display text-2xl font-extrabold leading-tight text-navy">{m.name}</p>
                <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-navy/75">
                  {m.option}
                </p>
                <p className="mt-1 text-[0.95rem] font-normal text-navy/75">{m.note}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MODEL_ROWS.map((row) => (
            <tr key={row.label} className="border-t border-navy/15">
              <th scope="row" className="py-4 pr-4 font-normal text-navy/85">
                {row.label}
              </th>
              <td className="px-5 py-4">
                <Cell value={row.one} />
              </td>
              <td className="bg-linen px-5 py-4">
                <Cell value={row.two} />
              </td>
            </tr>
          ))}
          <tr className="border-t-2 border-navy">
            <td />
            {MODELS.map((m) => (
              <td key={m.key} className={`px-5 py-6 align-top ${m.key === "two" ? "bg-linen" : ""}`}>
                <Link to={m.href} className={`${m.key === "two" ? "btn-navy" : "btn-outline"} w-full`}>
                  {m.cta}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/* Phones: each feature on its own row, both answers beneath it */}
      <div className={`${showIntro ? "mt-12" : ""} md:hidden`}>
        <div className="grid grid-cols-2">
          {MODELS.map((m) => (
            <div
              key={m.key}
              className={`relative px-3.5 pb-4 pt-[5.6rem] ${m.key === "two" ? "bg-linen" : ""}`}
            >
              {m.key === "two" && <RecommendedTag className="right-3" />}
              <p className="font-display text-lg font-extrabold leading-tight text-navy">{m.name}</p>
              <p className="mt-1 font-display text-[0.8rem] font-bold uppercase tracking-[0.06em] text-navy/75">
                {m.option}
              </p>
            </div>
          ))}
        </div>
        <dl className="border-t-2 border-navy">
          {MODEL_ROWS.map((row) => (
            <div key={row.label} className="border-b border-navy/15">
              <dt className="px-3.5 pt-3.5 text-navy/85">{row.label}</dt>
              <dd className="mt-2 grid grid-cols-2 text-[0.95rem]">
                <span className="flex items-center gap-2 px-3.5 pb-3.5">
                  <Cell value={row.one} />
                </span>
                <span className="flex items-center gap-2 bg-linen px-3.5 pb-3.5 pt-1">
                  <Cell value={row.two} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-3">
          <Link to={MODELS[1].href} className="btn-navy w-full">
            {MODELS[1].cta}
          </Link>
          <Link to={MODELS[0].href} className="btn-outline w-full">
            {MODELS[0].cta}
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default Services;
