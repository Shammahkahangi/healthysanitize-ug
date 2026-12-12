import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import LinenTag from "@/components/LinenTag";
import { CODE_LABEL, Code } from "@/lib/content";

type PageHeroProps = {
  crumb: string;
  title: string;
  subtitle: string;
  code: Code;
};

/** Inner-page header: a full-width rail hangs one tag in the page's code colour beside the title. */
const PageHero = ({ crumb, title, subtitle, code }: PageHeroProps) => (
  <section className="relative overflow-hidden border-b border-navy/15 bg-white pb-14 sm:pb-20">
    <div className="h-[5px] w-full bg-navy" aria-hidden="true" />
    <div className="wrap grid gap-x-12 lg:grid-cols-[1fr_auto]">
      <div className="pt-7 sm:pt-9">
        <nav aria-label="Breadcrumb" className="text-[0.95rem] text-navy/75">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="hover:text-navy hover:underline">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-navy">{crumb}</li>
          </ol>
        </nav>
        <h1 className="mt-12 max-w-[20ch] sm:mt-8 sm:pr-28 lg:pr-0 text-[2.4rem] font-black leading-[1.02] tracking-[-0.035em] text-navy sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-navy/80 sm:text-xl">{subtitle}</p>
      </div>

      <div
        className="hang absolute right-5 top-0 flex flex-col items-center [--tag-w:5.6rem] sm:right-8 sm:[--tag-w:6rem] lg:relative lg:right-auto lg:mr-10 lg:[--tag-w:9rem] [--str:0.4rem] [--tag-h:0.92] sm:[--str:1.5rem] sm:[--tag-h:1.3]"
        style={{ "--from": "8deg", "--rest": "-3deg", transform: "rotate(-3deg)" } as CSSProperties}
        aria-hidden="true"
      >
        <span
          className="relative z-10 block w-[2px] bg-navy/80"
          style={{ height: "calc(var(--str) + var(--tag-w) * 0.2)", marginBottom: "calc(var(--tag-w) * -0.2)" }}
        />
        <span className="tag-drop block">
          <LinenTag code={code} style={{ minHeight: "calc(var(--tag-w) * var(--tag-h))", paddingInline: "0.4rem" }}>
            <span className="mt-auto hidden text-2xl font-black leading-none lg:block">{crumb}</span>
            <span className="mt-auto text-[0.8rem] font-bold uppercase leading-tight tracking-[0.02em] opacity-90 lg:mt-1.5">
              {CODE_LABEL[code]}
            </span>
          </LinenTag>
        </span>
      </div>
    </div>
  </section>
);

export default PageHero;
