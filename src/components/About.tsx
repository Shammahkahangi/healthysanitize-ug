import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/lib/content";

/** Home: who Clinova washes for, and the company in one paragraph. */
export const WhoWeServe = () => (
  <section className="bg-white py-20 sm:py-28" aria-labelledby="who-title">
    <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <h2 id="who-title" className="text-4xl font-black text-navy sm:text-5xl">
          Built for hospital linen first
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg text-navy/80">
          Clinova is the healthcare laundry arm of M&amp;T Cleaners Limited. We process linen to a
          medical-grade standard so clinical teams spend their time on patients, not on chasing sheets.
        </p>
        <Link
          to="/about"
          className="mt-8 inline-flex items-center gap-2 font-display font-bold text-navy underline decoration-code-green decoration-2 hover:decoration-navy"
        >
          More about Clinova
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="border-t-2 border-navy">
        {AUDIENCES.map((a) => (
          <li key={a.title} className="grid gap-2 border-b border-navy/20 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
            <h3 className="text-2xl font-extrabold text-navy">{a.title}</h3>
            <p className="text-lg text-navy/80">{a.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/** About page: vision, mission and motto. */
export const Pillars = () => (
  <section className="bg-linen py-20 sm:py-28" aria-label="Vision, mission and motto">
    <div className="wrap">
      <blockquote className="max-w-[22ch] font-display text-4xl font-black leading-[1.05] tracking-[-0.03em] text-navy sm:text-6xl">
        “Setting the standard, one wash at a time.”
      </blockquote>
      <p className="mt-4 font-display font-bold text-navy/75">The Clinova motto</p>

      <dl className="mt-16 grid gap-10 border-t-2 border-navy pt-10 md:grid-cols-2">
        <div>
          <dt className="text-2xl font-extrabold text-navy">Our vision</dt>
          <dd className="mt-3 max-w-[48ch] text-lg text-navy/80">
            To lead the future of medical laundry services by setting the highest standards of hygiene, safety,
            and trust.
          </dd>
        </div>
        <div>
          <dt className="text-2xl font-extrabold text-navy">Our mission</dt>
          <dd className="mt-3 max-w-[48ch] text-lg text-navy/80">
            To support healthcare institutions with reliable, specialised hygiene solutions that safeguard
            patients and raise operational standards.
          </dd>
        </div>
      </dl>
    </div>
  </section>
);
