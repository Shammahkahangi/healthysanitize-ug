import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LinenTag from "@/components/LinenTag";
import { CODE_LABEL, STEPS } from "@/lib/content";

// String lengths (rem) and resting angles give the rail a hand-hung look.
const DROP = [0.9, 2.6, 1.6, 3.2, 1.2, 2.3, 1.8];
const REST = [-2, 1.5, -1, 2, -1.5, 1, -0.5];

/**
 * Seven linen tags hanging from a rail, red (soiled in) to green (clean out).
 * Each tag links to its step of the cycle on the services page.
 */
const TagRail = ({ compact = false }: { compact?: boolean }) => (
  <nav className="relative [--drop:0.55] sm:[--drop:1]" aria-label="The Clinova linen cycle">
    {/* the rail runs the full width of the window */}
    <div className="absolute left-1/2 top-0 h-[5px] w-screen -translate-x-1/2 bg-navy" aria-hidden="true" />
    <ol className="flex justify-between px-1 pt-[5px] sm:px-4">
      {STEPS.map((step, i) => (
        <li
          key={step.id}
          className="hang flex flex-col items-center [--tag-w:2.6rem] sm:[--tag-w:4.6rem] lg:[--tag-w:6rem]"
          style={
            {
              "--i": i,
              "--from": `${i % 2 ? -10 : 10}deg`,
              "--rest": `${REST[i]}deg`,
              transform: `rotate(${REST[i]}deg)`,
            } as CSSProperties
          }
        >
          <span
            className="relative z-10 block w-[2px] bg-navy/80"
            style={{
              // the string runs down into the punched eyelet
              height: `calc(${(compact ? 0.5 : 1) * DROP[i]}rem * var(--drop, 1) + var(--tag-w) * 0.2)`,
              marginBottom: "calc(var(--tag-w) * -0.2)",
            }}
            aria-hidden="true"
          />
          <Link
            to={`/services#${step.id}`}
            className="tag-drop group block rounded focus-visible:outline-offset-4"
            aria-label={`Step ${i + 1}: ${step.title} (${CODE_LABEL[step.code]})`}
          >
            <LinenTag
              code={step.code}
              style={{ minHeight: compact ? undefined : "calc(var(--tag-w) * 1.55)" }}
            >
              <span className="text-[0.95rem] font-black leading-none tabular-nums sm:text-2xl lg:text-[2rem]">
                {i + 1}
              </span>
              <span className="mt-auto hidden pt-3 text-[0.8rem] font-extrabold leading-tight sm:block lg:text-[0.95rem]">
                {step.short}
              </span>
              <span className="mt-0.5 hidden text-[0.8rem] font-semibold uppercase leading-tight tracking-[0.02em] opacity-80 lg:block">
                {CODE_LABEL[step.code]}
              </span>
            </LinenTag>
          </Link>
        </li>
      ))}
    </ol>
    <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.85rem] font-semibold text-navy/80 sm:hidden">
      <span className="swatch bg-code-red" aria-hidden="true" /> Collect
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="swatch bg-code-yellow" aria-hidden="true" /> Wash
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="swatch bg-white ring-2 ring-inset ring-navy" aria-hidden="true" /> Inspect
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="swatch bg-code-green" aria-hidden="true" /> Sealed
    </p>
  </nav>
);

export default TagRail;
