export type Code = "red" | "yellow" | "white" | "green";

export const CODE_LABEL: Record<Code, string> = {
  red: "Soiled in",
  yellow: "In process",
  white: "Checked",
  green: "Clean out",
};

export type Step = {
  id: string;
  short: string;
  title: string;
  detail: string;
  code: Code;
};

export const STEPS: Step[] = [
  {
    id: "collect",
    short: "Collect",
    title: "Collection and sorting",
    detail: "Scheduled pick-up from your collection points, then sorted by soil level and textile type.",
    code: "red",
  },
  {
    id: "wash",
    short: "Wash",
    title: "Medical-grade wash",
    detail: "Calibrated industrial machines with hospital-approved detergents.",
    code: "yellow",
  },
  {
    id: "disinfect",
    short: "Disinfect",
    title: "Disinfection",
    detail: "Infection-control cycles designed for healthcare linen, not domestic loads.",
    code: "yellow",
  },
  {
    id: "inspect",
    short: "Inspect",
    title: "Inspection",
    detail: "Quality check after every cycle. Damaged items are flagged for repair or replacement.",
    code: "white",
  },
  {
    id: "finish",
    short: "Finish",
    title: "Finishing",
    detail: "Ironed, folded and presented to a ward-ready standard.",
    code: "white",
  },
  {
    id: "seal",
    short: "Seal",
    title: "Sealed packaging",
    detail: "Hygienic packs that stay clean until they reach the ward or theatre.",
    code: "green",
  },
  {
    id: "deliver",
    short: "Deliver",
    title: "Delivery",
    detail: "Returned on your timetable, including nights, weekends and surge demand.",
    code: "green",
  },
];

export type ModelRow = { label: string; one: string | boolean; two: string | boolean };

export const MODEL_ROWS: ModelRow[] = [
  { label: "Who owns the linen", one: "Your facility", two: "Clinova supplies it" },
  { label: "Scheduled collection and delivery", one: true, two: true },
  { label: "Medical-grade wash with hospital-approved detergents and disinfectants", one: true, two: true },
  { label: "Quality inspection after each cycle", one: true, two: true },
  { label: "Finishing, ironing and folding", one: true, two: true },
  { label: "Hygienic sealed packaging", one: true, two: true },
  { label: "Linen branded with your facility's identity", one: false, two: true },
  { label: "Inventory management and tracking", one: false, two: true },
  { label: "Automatic replacement of damaged linen", one: false, two: true },
  { label: "Zero-shortage assurance", one: false, two: true },
  { label: "Lifecycle management of all linen", one: false, two: true },
];

export const REASONS = [
  {
    title: "Healthcare linen is all we're built for",
    detail: "Strict infection-control protocols and a workflow designed around hospital textiles, not walk-in laundry.",
  },
  {
    title: "Infection control you can inspect",
    detail: "Disinfection and quality checks at every cycle, set to healthcare hygiene standards.",
  },
  {
    title: "Open 24 hours, every day",
    detail: "Linen moves on your shift pattern, including nights, weekends and emergencies.",
  },
  {
    title: "Your staff get their time back",
    detail: "Nurses and housekeeping stop chasing sheets and spend that time on patients and guests.",
  },
  {
    title: "The same standard every delivery",
    detail: "Predictable collection, consistent finishing, and zero-shortage assurance under full management.",
  },
];

export const AUDIENCES = [
  {
    title: "Hospitals",
    detail: "Ward bed linen, theatre textiles, staff uniforms and patient clothing, on a 24/7 schedule.",
  },
  {
    title: "Clinics and medical centres",
    detail: "A reliable linen supply without running a laundry of your own.",
  },
  {
    title: "Hotels and lodges",
    detail: "Bed and bath linen processed to the same hygiene standard we hold for hospitals.",
  },
];

export const FACILITY_TYPES = ["Hospital", "Clinic or medical centre", "Hotel or lodge", "Other"] as const;

export const FAQS = [
  {
    question: "How is hospital laundry different from ordinary laundry?",
    answer:
      "Healthcare linen carries infection-control requirements: validated wash programmes, hospital-approved chemistry, inspection, and sealed packaging. Clinova is set up for that workflow, not for walk-in consumer laundry.",
  },
  {
    question: "Can our hospital keep its own linen?",
    answer:
      "Yes. Option One is hospital-provided linen: we collect, process, and deliver your inventory. Option Two is Clinova-supplied branded linen with inventory tracking, replacement, and zero-shortage assurance.",
  },
  {
    question: "What does zero-shortage assurance mean?",
    answer:
      "Under full management we plan stock so wards are not left without usable linen. Damaged items are replaced and inventory is tracked through the lifecycle.",
  },
  {
    question: "Do you operate at night and on weekends?",
    answer: "Yes. Clinova runs 24/7 to match hospital shifts and emergency demand, not office hours.",
  },
  {
    question: "Where do you collect from?",
    answer:
      "We are based in Kampala and serve hospitals and clinical facilities across Uganda on agreed collection and delivery schedules.",
  },
];
