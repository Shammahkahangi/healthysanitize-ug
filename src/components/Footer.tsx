import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { LEGAL_NAME, MAPS_LINK, SITE_EMAIL, SITE_PHONES } from "@/lib/site";
import { formatPhone } from "@/lib/format";

const Footer = ({ showClose = true }: { showClose?: boolean }) => (
  <footer className="bg-navy text-white">
    {showClose && (
      <div className="wrap pb-16 pt-20 sm:pt-28">
        <h2 className="max-w-[16ch] text-4xl font-black text-white sm:text-6xl">
          Linen to collect tonight? Call us.
        </h2>
        <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:gap-12">
          {SITE_PHONES.map((p) => (
            <a
              key={p}
              href={`tel:${p}`}
              className="font-display text-4xl font-black tabular-nums tracking-[-0.02em] text-white decoration-code-green decoration-4 underline-offset-[0.2em] hover:underline sm:text-5xl"
            >
              {formatPhone(p)}
            </a>
          ))}
        </div>
        <p className="mt-4 text-lg text-white/75">Open 24 hours, every day of the year.</p>
        <Link to="/contact" className="btn-white group mt-10">
          Request a written quote
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    )}

    <div className={`wrap ${showClose ? "border-t border-white/20" : ""} py-12`}>
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3 text-white/80">
          <p className="font-display text-2xl font-black text-white">Clinova</p>
          <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
            <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Plot 2D/2E Nakasero Hill Road
              <br />
              P.O. Box 148467, Kampala, Uganda
            </span>
          </a>
          <a href={`mailto:${SITE_EMAIL}`} className="flex items-center gap-3 hover:text-white">
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {SITE_EMAIL}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-2.5 text-white/80">
            <li><Link to="/" className="hover:text-white hover:underline">Home</Link></li>
            <li><Link to="/services" className="hover:text-white hover:underline">Services</Link></li>
            <li><Link to="/about" className="hover:text-white hover:underline">About</Link></li>
            <li><Link to="/contact" className="hover:text-white hover:underline">Contact</Link></li>
          </ul>
        </nav>

        <ul className="space-y-2.5 text-white/80">
          <li><Link to="/services#collect" className="hover:text-white hover:underline">Collection and sorting</Link></li>
          <li><Link to="/services#disinfect" className="hover:text-white hover:underline">Medical-grade disinfection</Link></li>
          <li><Link to="/services#seal" className="hover:text-white hover:underline">Sealed delivery</Link></li>
          <li><Link to="/services" className="hover:text-white hover:underline">Full linen management</Link></li>
        </ul>
      </div>

      <div className="mt-12 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-1.5 w-10 rounded-full bg-code-red" />
        <span className="h-1.5 w-10 rounded-full bg-code-yellow" />
        <span className="h-1.5 w-10 rounded-full bg-white" />
        <span className="h-1.5 w-10 rounded-full bg-code-green" />
      </div>
      <p className="mt-5 text-sm text-white/65">
        &copy; {new Date().getFullYear()} Clinova, operated by {LEGAL_NAME}. Setting the standard, one wash at a time.
      </p>
    </div>
  </footer>
);

export default Footer;
