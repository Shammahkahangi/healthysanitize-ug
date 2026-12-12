import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import { Pillars } from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import { SITE_ADDRESS, SITE_URL } from "@/lib/site";

const AboutPage = () => (
  <Layout>
    <Seo
      title="About Clinova | Medical-grade laundry, Uganda"
      description="Clinova, operated by M&T Cleaners Limited, is a Kampala hospital laundry partner. Medical-grade hygiene, 24/7 operations, and infection control for Ugandan healthcare facilities."
      path="/about"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Clinova",
        url: `${SITE_URL}/about`,
        mainEntity: {
          "@type": "Organization",
          name: "Clinova",
          legalName: "M&T Cleaners Limited",
          address: SITE_ADDRESS,
        },
      }}
    />
    <main>
      <PageHero
        crumb="About"
        code="white"
        title="Built for hospital linen, not high-street laundry"
        subtitle="Operated by M&T Cleaners Limited from Nakasero Hill Road, Kampala. We exist so Ugandan hospitals can keep linen in circulation without compromising infection control."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-black text-navy sm:text-4xl">What we do, and how</h2>
          <div className="prose-copy max-w-[62ch] text-lg leading-relaxed text-navy/85">
            <p>
              Clinova is the healthcare laundry arm of M&amp;T Cleaners Limited. We process bed linen, theatre
              textiles, staff uniforms and patient clothing to medical-grade standards, then return them on a
              hospital schedule, including nights, weekends and surge demand.
            </p>
            <p>
              Our plant at {SITE_ADDRESS} is set up for calibrated industrial machines, hospital-approved
              detergents and disinfectants, inspection after every cycle, and hygienic sealed packaging. That is a
              different workflow from commercial or domestic laundry. Healthcare linen is what it was built for,
              and hotels and lodges get the same standard.
            </p>
            <p>
              Hospitals may keep ownership of their inventory, or switch to Clinova-supplied branded linen with
              tracking and zero-shortage assurance. Either model is designed so clinical teams spend time on
              patients, not on chasing missing sheets.
            </p>
          </div>
        </div>
      </section>

      <Pillars />
      <WhyChoose />
    </main>
  </Layout>
);

export default AboutPage;
