# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Hospital administrators** (directors, procurement, facility managers) at private and public hospitals in Uganda, deciding whether to outsource linen processing or full linen management.
- **Clinic owners** running smaller private clinics and medical centres who need reliable, hygienic linen without running their own laundry.
- **Hotels and lodges**: hospitality clients who need volume linen processing (confirmed secondary audience; the site previously spoke only to healthcare).

Their job on the site: judge whether Clinova is credible and hygienic enough to trust with linen, understand the two partnership models, and request a quote.

## Product Purpose

Clinova is the healthcare laundry arm of M&T Cleaners Limited, Kampala. It collects, processes to medical-grade standards, finishes, packs, and returns linen on the client's schedule, 24/7. Success: a facility requests a quote.

## Positioning

A laundry built around hospital infection-control workflow (calibrated industrial machines, hospital-approved chemistry, inspection after each cycle, sealed packaging), not a high-street or domestic laundry. Offers full linen management (Clinova-supplied branded linen, tracking, replacement, zero-shortage assurance), not only washing.

## Operating Context

- Two partnership models: **Option One**, hospital-provided linen (wash-only); **Option Two**, Clinova-provided linen and full management (recommended).
- Seven-step cycle: collection and sorting, medical-grade wash, disinfection, inspection, finishing, sealed packaging, delivery.
- 24/7 operations, matched to hospital shifts and surge demand.

## Capabilities and Constraints

- Stack: Vite + React + TypeScript + Tailwind + shadcn/ui, deployed on Cloudflare (static assets, `wrangler.toml`). Routes: `/`, `/about`, `/services`, `/contact`.
- SEO work is in place (per-page `Seo` component, JSON-LD, sitemap); preserve it.
- Quote form: no backend. Submitting opens a prefilled email draft to the Clinova address.

## Brand Commitments

- Name: Clinova; legal entity M&T Cleaners Limited.
- Motto: "Setting the standard, one wash at a time."
- Logo: `src/assets/clinova-logo.png` / `public/clinova-logo.png`.
- Contact: Plot 2D/2E Nakasero Hill Road, P.O Box 148467, Kampala; +256 785 609 370, +256 767 937 832; contact.us@Clinova.africa.

## Evidence on Hand

- Copy on the current site (vision, mission, services, FAQ, process).
- Images in `src/assets/` (hero-cleaning, laundry-facility, linen-folding); may be stock, not confirmed as Clinova's own.
- **None yet:** client names, testimonials, certifications, throughput numbers, years in operation. Do not fabricate any of these.

## Product Principles

1. Trust before persuasion: process and hygiene detail earn the quote, not adjectives.
2. Show the workflow concretely; buyers are judging infection-control rigour.
3. Make contacting Clinova effortless from every page (phone, email, quote).
4. Healthcare first, hospitality welcome.
