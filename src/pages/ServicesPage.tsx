import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import { CycleSteps } from "@/components/Cycle";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const ServicesPage = () => (
  <Layout>
    <Seo
      title="Hospital linen services | Wash or full management | Clinova"
      description="Hospital linen collection, medical-grade disinfection, and full inventory management in Kampala. Keep your own linen or switch to Clinova-supplied stock with zero-shortage assurance."
      path="/services"
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Hospital linen laundry and management",
          provider: { "@type": "Organization", name: "Clinova" },
          areaServed: "Uganda",
          url: `${SITE_URL}/services`,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ]}
    />
    <main>
      <PageHero
        crumb="Services"
        code="yellow"
        title="Hospital linen services: wash only, or full management"
        subtitle="Most facilities start by sending us the wash. Others want the linen itself off their books: branded stock, automatic replacement, and no shortage on the ward. Both run the same medical-grade cycle."
      />

      <Services showIntro={false} />
      <CycleSteps />

      <section className="bg-linen py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="faq-title" className="text-4xl font-black text-navy sm:text-5xl">
            Hospital laundry questions
          </h2>
          <div className="border-t-2 border-navy">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-navy/20">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-xl font-extrabold text-navy [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="mt-1 h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[62ch] pb-7 text-lg text-navy/80">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  </Layout>
);

export default ServicesPage;
