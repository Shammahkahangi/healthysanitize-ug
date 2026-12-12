import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/lib/content";
import hospitalPhoto from "@/assets/photos/hospital-ward.webp";
import clinicPhoto from "@/assets/photos/clinic-reception.webp";
import hotelPhoto from "@/assets/photos/hotel-room.webp";

const AUDIENCE_PHOTOS: Record<string, { src: string; alt: string }> = {
  Hospitals: { src: hospitalPhoto, alt: "A hospital ward with made beds" },
  "Clinics and medical centres": { src: clinicPhoto, alt: "A bright clinic reception area" },
  "Hotels and lodges": { src: hotelPhoto, alt: "A hotel bedroom with a freshly made bed" },
};

/** Home: who Clinova washes for, and the company in one paragraph. */
export const WhoWeServe = () => (
  <section className="bg-white py-20 sm:py-28" aria-labelledby="who-title">
    <div className="wrap">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
        <h2 id="who-title" className="text-4xl font-black text-navy sm:text-5xl">
          Built for hospital linen first
        </h2>
        <div>
          <p className="max-w-[52ch] text-lg text-navy/80">
            Clinova is the healthcare laundry arm of M&amp;T Cleaners Limited. We process linen to a
            medical-grade standard so clinical teams spend their time on patients, not on chasing sheets.
          </p>
          <Link
            to="/about"
            className="mt-5 inline-flex items-center gap-2 font-display font-bold text-navy underline decoration-code-green decoration-2 hover:decoration-navy"
          >
            More about Clinova
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-12 border-t-2 border-navy pt-10 md:grid-cols-3">
        {AUDIENCES.map((a) => (
          <li key={a.title}>
            <img
              src={AUDIENCE_PHOTOS[a.title].src}
              alt={AUDIENCE_PHOTOS[a.title].alt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded object-cover"
            />
            <h3 className="mt-5 text-2xl font-extrabold text-navy">{a.title}</h3>
            <p className="mt-2 text-lg text-navy/80">{a.detail}</p>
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
