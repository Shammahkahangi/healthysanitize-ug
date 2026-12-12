import { useLocation, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import LinenTag from "@/components/LinenTag";

const NotFound = () => {
  const location = useLocation();

  return (
    <Layout>
      <Seo
        title="Page not found | Clinova"
        description="That page does not exist on the Clinova website."
        path={location.pathname}
        noIndex
      />
      <main className="bg-white py-24 sm:py-32">
        <div className="wrap flex flex-col items-start gap-10 sm:flex-row sm:items-center">
          <LinenTag code="red" className="[--tag-w:6rem]" style={{ minHeight: "9rem", transform: "rotate(-4deg)" }}>
            <span className="text-3xl font-black tabular-nums">404</span>
          </LinenTag>
          <div>
            <h1 className="text-4xl font-black text-navy sm:text-6xl">This one went missing in the wash</h1>
            <p className="mt-4 text-lg text-navy/80">There's no page at that address.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="btn-navy">Back to the home page</Link>
              <Link to="/contact" className="btn-outline">Contact us</Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default NotFound;
