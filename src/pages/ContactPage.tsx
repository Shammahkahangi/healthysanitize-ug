import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { MAPS_EMBED_SRC, SITE_ADDRESS, SITE_URL } from "@/lib/site";

const ContactPage = () => (
  <Layout showClose={false}>
    <Seo
      title="Request a hospital laundry quote | Clinova Kampala"
      description="Contact Clinova in Kampala for a hospital laundry quote. Plot 2D/2E Nakasero Hill Road. Call +256 785 609 370. 24/7 medical-grade linen service."
      path="/contact"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Clinova",
        url: `${SITE_URL}/contact`,
        description: `Hospital laundry quotes and partnership enquiries. ${SITE_ADDRESS}.`,
      }}
    />
    <main>
      <PageHero
        crumb="Contact"
        code="green"
        title="Request a hospital laundry quote"
        subtitle="Tell us your facility, its size, and whether you need wash only or full linen management. We're open 24/7 in Nakasero, Kampala."
      />
      <Contact />
      <section className="bg-linen pb-20 pt-16" aria-labelledby="map-title">
        <div className="wrap">
          <h2 id="map-title" className="text-3xl font-black text-navy">Find us in Nakasero</h2>
          <p className="mt-2 text-lg text-navy/80">{SITE_ADDRESS}</p>
          <div className="mt-8 overflow-hidden rounded border-2 border-navy">
            <iframe
              title="Map: Clinova on Nakasero Hill Road, Kampala"
              src={MAPS_EMBED_SRC}
              className="block h-80 w-full sm:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  </Layout>
);

export default ContactPage;
