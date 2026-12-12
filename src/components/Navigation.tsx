import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/clinova-logo.png";
import { SITE_PHONES } from "@/lib/site";
import { formatPhone } from "@/lib/format";

const navLinks = [
  { name: "Services", to: "/services" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/15 bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="Clinova home">
          <img
            src={logo}
            alt="Clinova"
            className="h-10 w-auto sm:h-11"
            // the PNG carries the motto in tiny type under the wordmark; hide it at nav size
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 84%, 30% 84%, 30% 100%, 0 100%)" }}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="font-display font-semibold text-navy/80 decoration-2 underline-offset-[0.45em] transition-colors hover:text-navy hover:underline"
              activeClassName="!text-navy underline decoration-code-green"
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={`tel:${SITE_PHONES[0]}`}
            className="flex items-center gap-2 font-display font-bold tabular-nums text-navy hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {formatPhone(SITE_PHONES[0])}
          </a>
          <Link to="/contact" className="btn-navy !min-h-[2.75rem] text-[0.95rem]">
            Request a quote
          </Link>
        </div>

        <button
          className="-mr-2 grid h-11 w-11 place-items-center rounded text-navy md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="border-t border-navy/15 bg-white md:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="border-b border-navy/10 py-3.5 font-display text-lg font-bold text-navy"
                activeClassName="text-code-green-ink"
              >
                {link.name}
              </NavLink>
            ))}
            <div className="flex flex-col gap-3 py-4">
              <Link to="/contact" className="btn-navy w-full">
                Request a quote
              </Link>
              <a href={`tel:${SITE_PHONES[0]}`} className="btn-outline w-full tabular-nums">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {formatPhone(SITE_PHONES[0])}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navigation;
