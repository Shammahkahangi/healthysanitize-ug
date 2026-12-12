import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Layout = ({ children, showClose = true }: { children: ReactNode; showClose?: boolean }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-code-yellow px-4 py-2 font-bold text-navy-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navigation />
      <div id="main" className="flex-1 pt-[4.5rem]">
        {children}
      </div>
      <Footer showClose={showClose} />
    </div>
  );
};

export default Layout;
