/* ---------------------------------------------------------------------------
   AMANI GROUP — content module
   All factual material is limited to verified company information.
   Anything not confirmed is presented as a target, an exploration area, or a
   CMS-ready field. Nothing here invents products, statistics or milestones.
--------------------------------------------------------------------------- */

export const COMPANY = {
  name: "AMANI GROUP OF INDUSTRIES",
  short: "AMANI GROUP",
  tagline: "BUILDING BRANDS. CREATING POSSIBILITIES.",
  concept: "ONE VISION. MULTIPLE INDUSTRIES. UNLIMITED POSSIBILITIES.",
  address: "Central Tower, Ground Floor, 90/B, Hali Road, Gulberg II, Lahore, Pakistan",
  addressLines: ["Central Tower, Ground Floor", "90/B, Hali Road, Gulberg II", "Lahore, Pakistan"],
  phone: "+92 345 2386877",
  phoneRaw: "+923452386877",
  whatsapp: "923452386877",
  email: "info@amanigroup.net",
  ceo: "Chaudhry Muhammad Zia Ullah",
  ceoRole: "CEO | AMANI GROUP OF INDUSTRIES",
  founded: "Lahore, Pakistan",
  year: new Date().getFullYear(),
};

export const SUPPORTING = [
  "One Group. Multiple Industries. Global Opportunities.",
  "Driven by Vision. Defined by Quality.",
  "Creating Partnerships. Expanding Possibilities.",
  "From Local Foundations to Global Horizons.",
];

export type NavItem = { label: string; to: string; children?: { label: string; to: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  {
    label: "Our Businesses",
    to: "/businesses/beverages",
    children: [
      { label: "AMANI Beverages", to: "/businesses/beverages" },
      { label: "AMANI Frozen Foods", to: "/businesses/frozen-foods" },
    ],
  },
  { label: "Distribution", to: "/distribution" },
  { label: "Future Horizons", to: "/future-horizons" },
  { label: "Global Vision", to: "/global-presence" },
  { label: "Contact", to: "/contact" },
];

export const MENU_EXTRA = [
  { label: "Partnerships", to: "/partnerships" },
  { label: "Leadership", to: "/leadership" },
  { label: "News & Insights", to: "/insights" },
  { label: "FAQ", to: "/faq" },
];

/* ------------------------------- businesses ------------------------------ */

export const DIVISIONS = [
  {
    id: "beverages",
    index: "01",
    name: "AMANI BEVERAGES",
    to: "/businesses/beverages",
    line: "Refreshing possibilities, built on quality.",
    copy: "A consumer beverage division developing refreshment brands with a focus on product quality, shelf presence and dependable supply.",
    image: "images/beverages.jpg",
    alt: "Unbranded glass beverage bottles with condensation on wet black stone under studio light",
    accent: "#254D91",
  },
  {
    id: "frozen-foods",
    index: "02",
    name: "AMANI FROZEN FOODS",
    to: "/businesses/frozen-foods",
    line: "Quality you can trust. Possibilities you can taste.",
    copy: "A frozen food division built around consistency, careful handling and appetising products for modern retail and food service channels.",
    image: "images/frozen.jpg",
    alt: "Macro photograph of crisp golden food pieces on frosted black slate with cold vapour",
    accent: "#8fa7c9",
  },
];

export const MODEL_PILLARS = [
  {
    id: "brands",
    n: "01",
    title: "Consumer Brands",
    body: "Purposeful brands with clear identities — developed for consumer relevance, quality ambitions and long-term consistency across every market they enter.",
  },
  {
    id: "distribution",
    n: "02",
    title: "Distribution Network",
    body: "Structured commercial routes to market, built with partners who bring local knowledge, operating discipline and a shared standard of service.",
  },
  {
    id: "trade",
    n: "03",
    title: "Global Trade",
    body: "An international outlook that connects supply, demand and partnership across borders — starting from strong domestic foundations.",
  },
];

/* ---------------------------- distribution models ------------------------ */

export const DISTRIBUTION_MODELS = [
  {
    id: "authorized",
    n: "01",
    name: "Authorized Distribution",
    sub: "Independent business partnership model",
    summary:
      "An independent distribution partnership for qualified business partners who operate their own distribution business under an authorized arrangement with AMANI.",
    model: [
      "The partner operates as an independent business entity.",
      "AMANI authorizes the partner to distribute agreed product categories within an agreed framework.",
      "The partner manages day-to-day market operations, service and local customer relationships.",
      "Commercial terms, scope and responsibilities are defined jointly before any commitment is made.",
    ],
    responsibilities: [
      "Building and serving the local customer base",
      "Storage, handling and last-mile delivery operations",
      "Market reporting and orderly stock management",
      "Representing the brand to a consistent standard",
    ],
    benefits: [
      "Operate your own business with an established brand portfolio behind it",
      "A defined, transparent commercial framework",
      "Division-level support for product, brand and market development",
      "A relationship designed for long-term growth rather than short-term volume",
    ],
    eligibility: [
      "Existing business standing and relevant market experience",
      "Capability for storage, handling and distribution operations",
      "Alignment with AMANI's quality and brand standards",
      "Capacity to serve an agreed market area responsibly",
    ],
    faq: [
      {
        q: "Do I need an existing distribution business to apply?",
        a: "Relevant commercial and distribution experience is considered during evaluation. Applications are reviewed individually, and the criteria discussed with you will depend on the market and product categories involved.",
      },
      {
        q: "Is a territory guaranteed?",
        a: "No. Territory scope, where applicable, is discussed and documented as part of the commercial evaluation. Nothing on this website constitutes a territorial commitment.",
      },
      {
        q: "What does the application involve?",
        a: "You submit an inquiry, our team conducts an initial review, followed by a business discussion and a commercial evaluation before any partnership decision is taken.",
      },
    ],
  },
  {
    id: "virtual",
    n: "02",
    name: "Virtual Distribution",
    sub: "Company-operated distribution model",
    summary:
      "A company-operated distribution model designed to expand market reach through structured commercial collaboration, with AMANI leading the distribution operation.",
    model: [
      "AMANI operates the distribution function directly in the agreed scope.",
      "The partner contributes commercial collaboration, market access and local engagement.",
      "Operational standards, reporting and service levels are defined by AMANI.",
      "The structure is intended to extend reach efficiently without requiring the partner to run a full distribution operation.",
    ],
    responsibilities: [
      "AMANI: planning, operation and control of the distribution function",
      "Partner: market access, customer engagement and local commercial support",
      "Both: transparent reporting, forecasting and service standards",
      "Both: adherence to agreed brand and quality requirements",
    ],
    benefits: [
      "A lighter operational entry into the AMANI ecosystem",
      "Structured collaboration with defined roles on both sides",
      "Company-led operating standards and market support",
      "A route to grow market presence with reduced operational burden",
    ],
    eligibility: [
      "Relevant market access or commercial network in the target area",
      "Willingness to work within a company-operated framework",
      "Alignment with AMANI's brand, quality and reporting standards",
      "Capacity for active commercial engagement",
    ],
    faq: [
      {
        q: "How is this different from Authorized Distribution?",
        a: "In the authorized model you operate your own distribution business. In the virtual model AMANI operates the distribution function and the partnership is a structured commercial collaboration around market access and engagement.",
      },
      {
        q: "Who owns the stock and the customer relationship?",
        a: "Responsibilities for stock, service and customer engagement are defined in the commercial discussion for each arrangement. Nothing is assumed or committed before that discussion takes place.",
      },
      {
        q: "Is this available in every market?",
        a: "Availability depends on the market and on AMANI's expansion priorities. Submit an inquiry and the team will confirm what is currently open for discussion.",
      },
    ],
  },
];

export const APPLICATION_STEPS = [
  { n: "01", title: "Submit Inquiry", body: "Send your details through the partnership form with a short description of your business." },
  { n: "02", title: "Initial Review", body: "Our team reviews the submission against the requirements of the relevant model and market." },
  { n: "03", title: "Business Discussion", body: "A direct conversation to understand your operations, capability and expectations." },
  { n: "04", title: "Commercial Evaluation", body: "Scope, structure, responsibilities and terms are examined together in detail." },
  { n: "05", title: "Partnership Decision", body: "A decision is taken by AMANI. Submission of an inquiry does not guarantee approval." },
];

/* ------------------------------ global vision ---------------------------- */

export type RoadmapStage = {
  year: string;
  title: string;
  regions: string[];
  narrative: string;
  lat: number;
  lon: number;
  label: string;
};

export const ROADMAP: RoadmapStage[] = [
  {
    year: "2026",
    title: "Foundation & Brand Development",
    regions: ["Pakistan"],
    narrative:
      "Consolidating the group's brand architecture, product foundations and operating structure in the home market.",
    lat: 31.5,
    lon: 74.3,
    label: "Pakistan",
  },
  {
    year: "2027",
    title: "Nationwide Distribution Expansion",
    regions: ["Pakistan"],
    narrative:
      "Extending distribution capability across Pakistan through authorized and virtual partnership models.",
    lat: 30.4,
    lon: 69.3,
    label: "Pakistan — nationwide",
  },
  {
    year: "2028",
    title: "GCC Market Expansion",
    regions: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    narrative:
      "A targeted regional expansion objective across the Gulf, subject to market evaluation and partnership readiness.",
    lat: 25.3,
    lon: 51.5,
    label: "GCC Region",
  },
  {
    year: "2029",
    title: "Asia-Pacific Market Development",
    regions: ["Malaysia", "Singapore", "Indonesia"],
    narrative:
      "Developing market entry and commercial relationships across Southeast Asia's established consumer economies.",
    lat: 3.1,
    lon: 101.7,
    label: "Southeast Asia",
  },
  {
    year: "2030",
    title: "Global Business Diversification",
    regions: ["United Kingdom", "Canada", "Further international markets"],
    narrative:
      "Broadening the group's international footprint and diversifying the portfolio into additional markets.",
    lat: 51.5,
    lon: -0.13,
    label: "Global Markets",
  },
];

export const REGIONS = [
  { id: "pk", name: "Pakistan", lat: 31.5, lon: 74.3, note: "Home market — foundation and nationwide distribution." },
  { id: "gcc", name: "GCC Region", lat: 25.3, lon: 51.5, note: "Planned 2028 expansion target across the Gulf." },
  { id: "sea", name: "Southeast Asia", lat: 3.1, lon: 101.7, note: "Planned 2029 market development target." },
  { id: "uk", name: "United Kingdom", lat: 51.5, lon: -0.13, note: "Planned 2030 diversification target." },
  { id: "ca", name: "Canada", lat: 45.4, lon: -75.7, note: "Planned 2030 diversification target." },
];

/* --------------------------- future horizons ----------------------------- */

export const FUTURE = [
  {
    id: "fragrances",
    n: "01",
    name: "AMANI Fragrances",
    image: "images/fragrance.jpg",
    alt: "Faceted unbranded glass forms with gold caps on black reflective surface",
    intro: "A potential entry into the fragrance category — an industry where brand identity and perceived quality carry the entire product.",
    vision: "To build a fragrance proposition with the same disciplined brand thinking applied to AMANI's consumer divisions.",
    direction: "Fragrance development, brand architecture and selective market introduction.",
    opportunity: "A category with strong emotional attachment, premium positioning potential and established distribution pathways.",
  },
  {
    id: "retail",
    n: "02",
    name: "AMANI Retail",
    image: null,
    alt: "",
    intro: "A potential retail format that would place AMANI brands and partner products directly in front of consumers.",
    vision: "Retail as the physical expression of the group — a controlled environment where quality is experienced first-hand.",
    direction: "Retail format development, merchandising standards and store experience design.",
    opportunity: "Direct consumer relationships, first-party market insight and a platform for future brand launches.",
  },
  {
    id: "properties",
    n: "03",
    name: "AMANI Properties",
    image: null,
    alt: "",
    intro: "A potential real estate vertical supporting the group's own operations and third-party commercial development.",
    vision: "Property as long-horizon value creation — built with the same architectural precision as the brand itself.",
    direction: "Commercial and mixed-use development, asset management and long-term investment.",
    opportunity: "Durable, tangible value that underpins the group's expansion across industries.",
  },
  {
    id: "healthcare",
    n: "04",
    name: "AMANI Healthcare",
    image: null,
    alt: "",
    intro: "An exploration of the healthcare category, where trust, consistency and standards matter above all.",
    vision: "To approach healthcare with the same commitment to quality and integrity that defines the group's consumer businesses.",
    direction: "Category assessment, partnership evaluation and regulatory groundwork.",
    opportunity: "A resilient, needs-driven category with long-term structural demand.",
  },
  {
    id: "beauty",
    n: "05",
    name: "AMANI Beauty & Personal Care",
    image: null,
    alt: "",
    intro: "A potential beauty and personal care portfolio built on refined formulation and premium presentation.",
    vision: "Everyday personal care treated as a design discipline — product, packaging and identity working as one.",
    direction: "Product category development, packaging design and brand extension.",
    opportunity: "High-frequency consumer categories with strong repeat purchase and brand loyalty.",
  },
  {
    id: "textiles",
    n: "06",
    name: "AMANI Home Textile Products",
    image: "images/textile.jpg",
    alt: "Heavy ivory linen fabric rippling in soft studio light against a black background",
    intro: "A potential home textile range drawing on material quality, craft and the comfort of everyday living.",
    vision: "Textiles that carry the AMANI standard into the home — material-first, quietly premium, made to last.",
    direction: "Home textile product development, material sourcing and retail partnership.",
    opportunity: "An established export and domestic category where quality differentiation is visible and defensible.",
  },
];

/* --------------------------------- values -------------------------------- */

export const VALUES = [
  { n: "01", name: "Quality", body: "A consistent standard applied to products, partners and processes — because a brand is only as strong as what reaches the customer." },
  { n: "02", name: "Integrity", body: "Transparent, structured and honest commercial relationships. Commitments are made carefully and honoured completely." },
  { n: "03", name: "Innovation", body: "Continuous improvement in product, presentation and route to market — progress measured in relevance, not novelty." },
  { n: "04", name: "Partnership", body: "Growth built with others. Every relationship is designed to be mutually beneficial and durable." },
  { n: "05", name: "Sustainable Growth", body: "Ambition balanced with discipline — expanding at the pace at which quality and capability can be sustained." },
];

export const DEFINES_US = [
  { n: "01", title: "Brand Thinking", body: "Building purposeful brands with clear identities and long-term relevance." },
  { n: "02", title: "Product Focus", body: "Prioritising consumer relevance, quality ambitions and consistency." },
  { n: "03", title: "Partnership Mindset", body: "Developing transparent, structured and mutually beneficial commercial relationships." },
  { n: "04", title: "Global Ambition", body: "Expanding strategically from domestic foundations toward international markets." },
];

/* ---------------------------------- FAQ ---------------------------------- */

export const FAQ_CATEGORIES = [
  {
    id: "about",
    name: "About AMANI",
    items: [
      { q: "What is AMANI GROUP OF INDUSTRIES?", a: "AMANI GROUP is a diversified business group built around quality-driven businesses, trusted partnerships and strategic expansion. Its ecosystem spans beverages, frozen foods, distribution and international trade, with further industries identified as future horizons." },
      { q: "Where is AMANI GROUP based?", a: "The group's head office is at Central Tower, Ground Floor, 90/B, Hali Road, Gulberg II, Lahore, Pakistan." },
      { q: "What does the group's brand promise mean?", a: "\u201cBUILDING BRANDS. CREATING POSSIBILITIES.\u201d expresses a simple idea: AMANI exists to build brands of lasting quality and to create commercial possibilities for the people and partners who work alongside it." },
    ],
  },
  {
    id: "divisions",
    name: "Business Divisions",
    items: [
      { q: "Which businesses are currently operating?", a: "AMANI Beverages and AMANI Frozen Foods are the group's core operating divisions, supported by distribution and international trade activity." },
      { q: "Are Fragrances, Retail, Properties, Healthcare, Beauty and Home Textiles available now?", a: "No. These are identified future horizons — areas the group is exploring. Their presence on this website does not establish current commercial availability, products or services." },
      { q: "Where can I find product information?", a: "Product portfolios are published from AMANI's own catalogue. Contact the relevant division through the inquiry forms and the team will share the current, verified range." },
    ],
  },
  {
    id: "authorized",
    name: "Authorized Distribution",
    items: [
      { q: "What is Authorized Distribution?", a: "An independent business partnership model for qualified partners who operate their own distribution business under an authorized arrangement with AMANI." },
      { q: "Is a specific territory or commercial term guaranteed?", a: "No. Territory scope, terms and responsibilities are discussed and documented during the commercial evaluation. Nothing on this website is a commercial commitment." },
      { q: "How long does the process take?", a: "The process moves through submission, initial review, business discussion, commercial evaluation and decision. The timeline depends on the market and the complexity of the arrangement." },
    ],
  },
  {
    id: "virtual",
    name: "Virtual Distribution",
    items: [
      { q: "What is Virtual Distribution?", a: "A company-operated distribution model in which AMANI leads the distribution function, designed to expand market reach through structured commercial collaboration." },
      { q: "How does it differ from Authorized Distribution?", a: "In the authorized model the partner runs their own distribution business. In the virtual model the distribution operation is run by AMANI, with the partner contributing market access and commercial collaboration." },
      { q: "Can I switch between the two models later?", a: "Any change of model would be a new commercial discussion and evaluation. Existing arrangements are not automatically converted." },
    ],
  },
  {
    id: "partnerships",
    name: "Partnerships",
    items: [
      { q: "What kinds of partnerships does AMANI consider?", a: "Distribution partnerships, strategic commercial relationships, business development opportunities, brand collaboration and international trade inquiries." },
      { q: "What should I include in a partnership inquiry?", a: "Your company details, market, existing business experience, the division you are interested in and a short description of what you would like to explore. Clearer submissions are easier to evaluate." },
      { q: "Does submitting an inquiry guarantee approval?", a: "No. Submission begins the review process. A partnership decision is taken by AMANI following the commercial evaluation." },
    ],
  },
  {
    id: "international",
    name: "International Opportunities",
    items: [
      { q: "Which international markets are planned?", a: "The published roadmap targets the GCC in 2028, Asia-Pacific in 2029 and wider global diversification in 2030. All are strategic targets, not confirmed operational presence." },
      { q: "Can I enquire about a market not yet listed?", a: "Yes. International trade inquiries are welcome for any market; the team will respond according to current priorities." },
    ],
  },
  {
    id: "general",
    name: "General Inquiries",
    items: [
      { q: "How do I contact AMANI GROUP?", a: "Call +92 345 2386877, email info@amanigroup.net, message us on WhatsApp, or use the contact form at /contact." },
      { q: "How is my information handled?", a: "Information submitted through AMANI's forms is used solely to review and respond to your inquiry. Please refer to the Privacy Policy for full detail." },
      { q: "Do you publish company statistics or reports?", a: "Only information confirmed by the company is published. Where a figure has not been verified, it is not shown on this website." },
    ],
  },
];

/* -------------------------------- insights ------------------------------- */

export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  body: { h?: string; p: string }[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "one-vision-multiple-industries",
    title: "One Vision. Multiple Industries.",
    category: "Corporate Note",
    date: "2026",
    readTime: "4 min read",
    excerpt:
      "Why AMANI GROUP is structured as an ecosystem rather than a collection of separate businesses — and what that means for partners.",
    featured: true,
    body: [
      { p: "AMANI GROUP was built around a simple ambition: creating meaningful opportunities through quality-driven businesses, trusted partnerships and strategic expansion." },
      { h: "An ecosystem, not a collection", p: "Beginning with consumer-focused industries, the group is developing an interconnected ecosystem spanning beverages, frozen foods, distribution and international trade. The businesses share standards, capability and ambition — which is what allows a partner working with one division to understand how the whole group operates." },
      { h: "Why structure matters commercially", p: "For a distribution partner, an ecosystem means access to a portfolio rather than a single line, and a counterpart with interests beyond any one transaction. For an international buyer, it means a group with the operational breadth to support a long-term relationship." },
      { p: "With an ambitious outlook toward future industries and international markets, AMANI aims to create lasting value through innovation, operational excellence and sustainable business relationships." },
    ],
  },
  {
    slug: "authorized-vs-virtual-distribution",
    title: "Authorized vs. Virtual Distribution: Two Pathways to Partnership",
    category: "Distribution",
    date: "2026",
    readTime: "5 min read",
    excerpt:
      "A clear explanation of the two distribution models AMANI offers, who each one suits, and what the application process involves.",
    body: [
      { p: "AMANI offers two distinct routes to market for partners. Both are structured, transparent and reviewed individually — but they place different responsibilities on each side." },
      { h: "Authorized Distribution", p: "The partner operates an independent distribution business under authorization from AMANI. The partner manages day-to-day market operations, service and local customer relationships, while AMANI provides product, brand and market support within an agreed commercial framework." },
      { h: "Virtual Distribution", p: "AMANI operates the distribution function directly. The partner contributes market access, customer engagement and commercial collaboration. This is a lighter operational entry point for businesses that bring market strength rather than distribution infrastructure." },
      { h: "Choosing between them", p: "The right model depends on your existing capability, the market you serve and the level of operational control you want to hold. Every application moves through submission, initial review, business discussion, commercial evaluation and a partnership decision." },
      { p: "No investment requirement, margin, territory or return is published, because none is fixed in advance. Terms are defined in discussion, in writing, before any commitment." },
    ],
  },
  {
    slug: "expansion-roadmap-2026-2030",
    title: "The 2026–2030 Expansion Roadmap",
    category: "Strategy",
    date: "2026",
    readTime: "4 min read",
    excerpt:
      "AMANI's published strategic targets from domestic foundation to global diversification — and how to read them.",
    body: [
      { p: "AMANI publishes a five-stage expansion roadmap. Every stage is a strategic target rather than a confirmed market operation, and the group communicates them so partners can see where the business is heading." },
      { h: "2026–2027: foundation at home", p: "The first two stages concentrate on brand development and nationwide distribution capability in Pakistan — the base from which every international stage is intended to follow." },
      { h: "2028: the GCC", p: "The Gulf region is the first international objective, selected for its consumer economies, trade connectivity and established appetite for quality consumer brands." },
      { h: "2029–2030: Asia-Pacific and beyond", p: "Southeast Asia follows in 2029, with broader diversification into the United Kingdom, Canada and further markets targeted for 2030." },
      { p: "Partners interested in any of these stages are encouraged to open a conversation early — market readiness, not calendar dates, determines when a market opens." },
    ],
  },
  {
    slug: "building-brands-creating-possibilities",
    title: "Building Brands, Creating Possibilities",
    category: "Brand",
    date: "2026",
    readTime: "3 min read",
    excerpt:
      "The brand philosophy behind AMANI — and the four principles that govern how the group develops products and partnerships.",
    body: [
      { p: "\u201cBUILDING BRANDS. CREATING POSSIBILITIES.\u201d is more than a line. It describes the two halves of how AMANI works: developing brands people choose, and creating the commercial conditions for partners to grow with them." },
      { h: "Quality before scale", p: "Products are developed with consumer relevance and consistency in mind. Scale follows quality — never the reverse." },
      { h: "Partnership before transaction", p: "Commercial relationships are structured to be transparent and mutually beneficial, with responsibilities defined before terms are agreed." },
      { h: "Ambition with discipline", p: "Expansion is pursued at the pace at which capability and quality can be sustained, from local foundations toward global horizons." },
    ],
  },
];

/* --------------------------------- forms --------------------------------- */

export const PARTNERSHIP_TYPES = [
  "Authorized Distribution",
  "Virtual Distribution",
  "Strategic Commercial Relationship",
  "Business Development",
  "Brand Collaboration",
  "International Trade",
  "General Corporate Inquiry",
];

export const DIVISION_OPTIONS = [
  "AMANI Beverages",
  "AMANI Frozen Foods",
  "Distribution",
  "Future Horizons",
  "International Trade",
  "Not division-specific",
];

export const INQUIRY_CATEGORIES = [
  "Distribution — Authorized",
  "Distribution — Virtual",
  "Product / Division Inquiry",
  "Partnership",
  "International Trade",
  "Media & General",
];

export const LEGAL = {
  privacy: [
    {
      h: "1. Information we collect",
      p: "AMANI GROUP collects information you provide directly through the forms on this website, including your name, company name, business email, phone number, country, city, partnership type, business division of interest, business experience and the content of your message. We also collect basic technical information such as browser type and the pages visited, where analytics are enabled.",
    },
    {
      h: "2. How form submissions are used",
      p: "Submissions are routed to the relevant internal team according to the inquiry category selected, so that your message is reviewed by the people best placed to respond. Providing information through a form does not create any business relationship or obligation on either side.",
    },
    {
      h: "3. Purpose of processing",
      p: "Information is used solely to review, route and respond to your inquiry; to evaluate potential partnerships; to maintain the security of this website; and to meet legal obligations. AMANI does not sell personal information.",
    },
    {
      h: "4. Data retention",
      p: "Inquiry records are retained only for as long as necessary to handle your request and to meet legitimate business or legal requirements, after which they are deleted or anonymised.",
    },
    {
      h: "5. Security",
      p: "Reasonable technical and organisational measures are applied to protect information transmitted through this website. No method of transmission over the internet is completely secure, and absolute security cannot be guaranteed.",
    },
    {
      h: "6. Third-party services",
      p: "This website may rely on third-party providers for hosting, map display and communications links (including email, telephone and WhatsApp). These providers process information under their own terms and privacy policies.",
    },
    {
      h: "7. Your rights",
      p: "You may request access to, correction of, or deletion of the personal information AMANI holds about you, subject to applicable law. You may also ask questions about how your information is handled at any time.",
    },
    {
      h: "8. Contact",
      p: "Questions about this policy may be directed to info@amanigroup.net or to AMANI GROUP OF INDUSTRIES, Central Tower, Ground Floor, 90/B, Hali Road, Gulberg II, Lahore, Pakistan.",
    },
    {
      h: "9. Review",
      p: "This policy is a working draft prepared for legal review prior to publication and should be approved by the company's legal advisors before it goes live.",
    },
  ],
  terms: [
    {
      h: "1. Website usage",
      p: "By using this website you agree to use it only for lawful purposes and in a way that does not infringe the rights of, or restrict the use of, this site by any other person.",
    },
    {
      h: "2. Intellectual property",
      p: "All content on this website — including the AMANI wordmark and emblem, copy, layout, photography, illustration and code — is the property of AMANI GROUP OF INDUSTRIES or its licensors and may not be reproduced without written permission.",
    },
    {
      h: "3. Information accuracy",
      p: "AMANI takes reasonable care to publish accurate information. Product details, business descriptions and expansion statements are provided for general information and may be updated without notice. No representation is made that all content is complete or current at all times.",
    },
    {
      h: "4. Business inquiries",
      p: "Submitting an inquiry through this website does not create a business relationship, does not constitute an offer, and does not guarantee a response, an approval or a partnership.",
    },
    {
      h: "5. Partnership disclaimers",
      p: "References to distribution models, future industries and international markets describe intentions and strategic targets. No investment requirement, margin, return, territory, exclusive right or commercial commitment is offered or implied by this website. All terms are defined only in a written commercial agreement signed by both parties.",
    },
    {
      h: "6. External links",
      p: "Links to third-party websites are provided for convenience. AMANI does not control and is not responsible for the content, policies or practices of any external site.",
    },
    {
      h: "7. Limitation of liability",
      p: "To the fullest extent permitted by law, AMANI GROUP OF INDUSTRIES excludes liability for any loss or damage arising from use of this website or reliance on its content. Nothing in these terms limits liability that cannot be limited by applicable law.",
    },
    {
      h: "8. Contact",
      p: "Questions regarding these terms may be sent to info@amanigroup.net.",
    },
    {
      h: "9. Review",
      p: "These terms are a working draft prepared for legal review prior to publication.",
    },
  ],
};
