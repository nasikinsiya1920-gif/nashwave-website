// All site copy lives here so it can be edited without touching layout code.
// Anything marked "TODO" is still a placeholder: see README.md → "Still to fill in".
// Placeholders are hidden on the site: sample testimonials (placeholder: true), "[TODO: …]" legal
// paragraphs, empty links/images/categories.

/* ------------------------------------------------------------------ */
/* Site-wide details                                                   */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Nashwave",
  url: "https://nashwavetech.com",
  // Search result title and description for the homepage (keep the title under ~60 characters and
  // the description under ~160, or Google cuts them off).
  title: "Branding, Social Media & Websites, Mumbai & Virar | Nashwave",
  description:
    "Logo design, social media, websites and custom web apps for small businesses from Mumbai to Virar: Mira Road, Bhayandar, Vasai, Nalasopara. From ₹10,000.",
  /**
   * Where the business is, for Google (local search, structured data) and the homepage heading.
   * Check these are right: they decide which local searches the site shows up for.
   */
  city: "Virar",
  region: "Maharashtra",
  country: "India",
  countryCode: "IN",
  /** Office address: shown in the enquiry section and footer (linked to Google Maps) and given to Google. */
  address: {
    street: "11, Unique Rashmi Shopping Centre, Agashi Road",
    locality: "Virar West",
    postalCode: "401303",
  },
  /** Short name for the area we serve, used in titles and headings. */
  serviceArea: "Mumbai & Virar",
  /** Every area along the way (Western line), for Google's "areas served" and the "Where are you based?" answer. */
  areasServed: [
    "Mumbai",
    "Andheri",
    "Goregaon",
    "Malad",
    "Kandivali",
    "Borivali",
    "Dahisar",
    "Mira Road",
    "Bhayandar",
    "Naigaon",
    "Vasai",
    "Nalasopara",
    "Virar",
  ],
  tagline: "Turn the Tide. Move the Business.",
  email: "sales@nashwavetech.com",
  /** TODO: full profile URLs. Any link left empty is hidden everywhere on the site. */
  social: {
    linkedin: "",
    instagram: "https://www.instagram.com/nashwave.tech/",
    youtube: "",
  },
  /**
   * TODO: the showreel. A YouTube or Vimeo link, or a direct video file URL (e.g. "/assets/reel.mp4").
   * While empty, the "Showreel footage coming soon" placeholder is shown instead.
   */
  showreelUrl: "",
  /** Default share image used by every page unless the page sets its own. */
  shareImage: "/assets/nashwave-ocean.jpg",
  /** Google Tag Manager container. GA4 is set up inside GTM. Empty = no tracking scripts load. */
  gtmId: "GTM-TPBMVP8C",
};

/**
 * Directors people can call or WhatsApp directly. Shown in the contact section, the footer
 * and the closing call to action. First names only, as shown on the site.
 * - email: direct address · phone: as displayed · tel: digits and + only, for tap-to-call · whatsapp: digits only, for wa.me links
 */
export const contacts = [
  {
    name: "Zainab",
    role: "Social Media Strategist",
    email: "social@nashwavetech.com",
    phone: "+91 90290 43014",
    tel: "+919029043014",
    whatsapp: "919029043014",
  },
  {
    name: "Insiya",
    role: "Design Consultant",
    email: "design@nashwavetech.com",
    phone: "+91 90042 16877",
    tel: "+919004216877",
    whatsapp: "919004216877",
  },
];

/** The office address on one line, and a Google Maps link to it. */
export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.region} ${site.address.postalCode}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const addressLabel = "Visit us";

export type DirectContact = (typeof contacts)[number];

/**
 * "Chat with us": every chat button on the site opens WhatsApp with Insiya, with a message
 * filled in for where it was tapped (`chatLink("a website")` → "…I'd like to know more about a website").
 */
export const chat = {
  label: "Chat with us",
  floatingLabel: "Chat with us on WhatsApp",
  short: "Chat",
  person: "Insiya",
  whatsapp: "919004216877",
  hello: "Hi Insiya, I'm on the Nashwave website",
  /** Shown next to the chat button in the enquiry section. */
  note: "Prefer WhatsApp? Chat with Insiya directly.",
};
export const chatLink = (topic?: string) =>
  `https://wa.me/${chat.whatsapp}?text=${encodeURIComponent(
    topic ? `${chat.hello} and I'd like to know more about ${topic}.` : `${chat.hello}.`,
  ).replace(/'/g, "%27")}`;

export const firstName = (person: DirectContact) => person.name.split(" ")[0];

/** Pre-filled WhatsApp chat link, e.g. "Hi Zainab, I'm reaching out from the Nashwave website". */
export const whatsappLink = (person: DirectContact) =>
  `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
    `Hi ${firstName(person)}, I'm reaching out from the Nashwave website`,
  ).replace(/'/g, "%27")}`;

/** Labels used around the director contacts. */
export const contactPeople = {
  heading: "Talk to us directly",
  whatsapp: "WhatsApp",
  callLabel: "Call",
  emailLabel: "Email",
  whatsappLabel: "WhatsApp",
  ctaPrefix: "Or call",
};

export const socialLinks = [
  { name: "LinkedIn", href: site.social.linkedin },
  { name: "Instagram", href: site.social.instagram },
  { name: "YouTube", href: site.social.youtube },
].filter((link) => link.href !== "");

/* ------------------------------------------------------------------ */
/* Routes & navigation (used by Header, Footer, sitemap and links)     */
/* ------------------------------------------------------------------ */

export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  products: "/products",
  contact: "/contact",
  contactFor: (slug: string) => `/contact?service=${slug}`,
  privacy: "/privacy",
  terms: "/terms",
};

/** Main navigation. `match` is the path prefix that marks the item as the active page. */
export const navLinks = [
  { name: "About", href: routes.about, match: routes.about },
  { name: "Services", href: routes.services, match: routes.services },
  { name: "Products", href: routes.products, match: routes.products },
];

export const footerNav = {
  servicesTitle: "Services",
  companyTitle: "Company",
  connectTitle: "Connect",
  company: [
    { name: "About", href: routes.about },
    { name: "Products", href: routes.products },
    { name: "Contact", href: routes.contact },
  ],
  blurb:
    "Your digital growth partner: logo and branding, social media, websites and custom web apps, from one team.",
  rights: "Nashwave. All rights reserved.",
  privacy: "Privacy",
  terms: "Terms",
};

/** Small interface strings shared across components. */
export const ui = {
  /** Main call to action everywhere: leads to the enquiry form. */
  enquire: "Enquire now",
  mobileContact: "Contact",
  openNav: "Open menu",
  closeNav: "Close menu",
  homeLogoLabel: "Nashwave home",
  learnMore: "See what's included →",
  learnMoreLabel: "Learn more about",
  breadcrumbHome: "Home",
  breadcrumbServices: "Services",
  breadcrumbLabel: "Breadcrumb",
  prevQuote: "Previous quote",
  nextQuote: "Next quote",
  placeholderTag: "Placeholder",
  sampleTestimonial: "Sample testimonial — replace before launch",
  sampleClients: "Sample client names — replace before launch",
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services = [
  {
    slug: "logo-branding",
    number: "01",
    title: "Logo & Branding",
    copy: "A logo, colours, fonts and a voice that make your business instantly recognisable, and give it a personality your customers connect with.",
    includes: [
      "Logo design",
      "Brand colours and fonts",
      "Brand voice and key messages",
      "Brand guidelines",
      "Visiting cards, packaging and print",
      "Brochures, catalogues and presentations",
    ],
  },
  {
    slug: "social-media",
    number: "02",
    title: "Social Media",
    copy: "We plan, shoot, design and post content that builds your presence online, grows your following and turns followers into customers.",
    includes: [
      "Instagram, Facebook and LinkedIn pages",
      "Monthly content plan",
      "Posts, reels and photo or video shoots",
      "Captions and hashtags",
      "Replying to comments and messages",
      "Monthly results report",
    ],
  },
  {
    slug: "websites",
    number: "03",
    title: "Website Building",
    copy: "Fast, mobile-friendly websites that explain what you do in seconds, show your work and turn visitors into enquiries.",
    includes: [
      "Business websites",
      "Landing pages for offers and launches",
      "Online catalogues",
      "Enquiry and WhatsApp buttons",
      "Google search basics",
      "Domain, hosting and business email setup",
    ],
  },
  {
    slug: "custom-web-apps",
    number: "04",
    title: "Custom Web Apps & More",
    copy: "Custom web apps built around how your business works, plus upgrades and integrations for the digital tools and web apps you already use. We automate the spreadsheets, paperwork and repeated work, so your business runs smoothly and you save time every day.",
    includes: [
      "Custom web apps for your business",
      "Upgrades and integrations for the tools you already use",
      "Quotes, orders, stock and billing tools",
      "Automatic reminders, emails and WhatsApp messages",
      "Dashboards and reports",
      "Ready products like our Glass Optimizer",
    ],
  },
];

export type Service = (typeof services)[number];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */
/* Why us, clients, testimonials, case studies                         */
/* ------------------------------------------------------------------ */

/** The homepage shows the first 3; /about shows all 6. */
export const reasons = [
  {
    title: "One team for everything.",
    copy: "Logo, social media, website and custom web apps from one team, so your brand looks and sounds the same everywhere.",
  },
  {
    title: "We make you recognisable.",
    copy: "Every logo, post and page builds one clear personality that customers remember and come back to.",
  },
  {
    title: "Built for growing businesses.",
    copy: "We work with shop owners, manufacturers, founders and speakers, and size the work to your stage and budget.",
  },
  {
    title: "Plain talk, clear updates.",
    copy: "No jargon. You always know what we are doing, when it will be ready and what it is achieving.",
  },
  {
    title: "Results you can see.",
    copy: "More enquiries, more followers, smoother operations: we track the numbers that matter to your business.",
  },
  {
    title: "We build tools too.",
    copy: "When spreadsheets and paperwork slow you down, we build simple apps that save hours, like our Glass Optimizer.",
  },
];

export const steps = [
  {
    title: "Discover",
    eyebrow: "We listen first",
    copy: "A conversation about your business, your customers, your goals and what is holding you back.",
  },
  {
    title: "Plan",
    eyebrow: "A clear plan",
    copy: "We decide together what you need first (brand, social media, website or tools) and agree the timeline.",
  },
  {
    title: "Create",
    eyebrow: "We build it",
    copy: "We design your brand, produce your content and build your website or app, sharing progress as we go.",
  },
  {
    title: "Launch",
    eyebrow: "Go live",
    copy: "Everything goes live together, so your brand looks and sounds the same on every channel.",
  },
  {
    title: "Grow",
    eyebrow: "Keep improving",
    copy: "We track enquiries, followers and results, and keep improving every month.",
  },
];

/**
 * TODO: real client names (or swap for logo images later).
 * While `clientsArePlaceholder` is true, the logo strip is labelled as sample content.
 */
export const clients = [
  "NORTH/CO",
  "KINETIC",
  "ALTURA",
  "MORROW",
  "FOLD",
  "VERA",
  "METRIC",
  "AFTER",
];
export const clientsArePlaceholder = true;

/**
 * TODO: real testimonials. Set `placeholder: false` on each one once it is a genuine, approved quote;
 * until then it is shown with a "Sample testimonial" label.
 */
export const quotes = [
  {
    text: "Nashwave gave us more than a campaign. They gave the whole business a clearer sense of where to go next.",
    author: "Client name",
    role: "Marketing Director, Company",
    placeholder: true,
  },
  {
    text: "They work like part of the team—commercially sharp, creatively brave and always accountable to the result.",
    author: "Client name",
    role: "Founder, Company",
    placeholder: true,
  },
  {
    text: "Strategy, content and technology finally moved in the same direction. That changed the pace of our growth.",
    author: "Client name",
    role: "Chief Growth Officer, Company",
    placeholder: true,
  },
];

/* ------------------------------------------------------------------ */
/* Products (/products): what we've built and run, grouped by service  */
/* ------------------------------------------------------------------ */

export type ProductItem = {
  name: string;
  /** Public address, shown and linked as "Visit". Leave empty to hide the link. */
  url: string;
  /** Short label for the address, e.g. "essarsons.com" or "@handle". */
  urlLabel: string;
  /** Text for the main button (defaults to "Visit <urlLabel>"). */
  visitLabel?: string;
  description: string;
  tags: string[];
  /** Screenshots under /public. desktop: 1440×900, phone: 585×996. */
  images: { desktop?: string; phone?: string; gallery?: string[] };
  /** Extra buttons, e.g. a free trial. */
  ctas?: { label: string; href: string }[];
};

export type ProductCategory = {
  /** Anchor id, e.g. "website-design" → /products#website-design */
  id: string;
  title: string;
  intro: string;
  /** Slug of the related service page. */
  service: string;
  /** "showcase": browser + phone mockups. "profiles": social profile cards. "gallery": brand images. */
  layout: "showcase" | "profiles" | "gallery";
  /** A category with no items is hidden everywhere on the page. */
  items: ProductItem[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "website-design",
    title: "Website design",
    intro:
      "Websites that explain what a business does in seconds and turn visitors into enquiries.",
    service: "websites",
    layout: "showcase",
    items: [
      {
        name: "Essar Sons Group",
        url: "https://essarsons.com",
        urlLabel: "essarsons.com",
        description:
          "A multi-page website for a group of glass, aluminium and construction businesses established 40 years ago: each division and firm, real project stories, client logos, and enquiries sent straight to the team by email.",
        tags: ["Website design", "Development", "Enquiry forms"],
        images: {
          desktop: "/assets/products/essarsons-desktop.webp",
          phone: "/assets/products/essarsons-phone.webp",
        },
      },
    ],
  },
  {
    id: "web-apps",
    title: "Web apps",
    intro:
      "We build custom web apps around how a business really works. Glass Optimizer is one of them: our own product for glass shops.",
    service: "custom-web-apps",
    layout: "showcase",
    items: [
      {
        name: "Glass Optimizer",
        url: "https://optimizer.nashwavetech.com",
        urlLabel: "optimizer.nashwavetech.com",
        description:
          "A sheet-cutting optimiser for glass processors. Enter the sheet and piece sizes and it works out the exact cutting layout with the least wastage, with yield, offcuts, Excel export and printable piece labels.",
        tags: ["Web app", "SaaS", "Free 5-day trial"],
        images: {
          desktop: "/assets/products/optimizer-desktop.webp",
          phone: "/assets/products/optimizer-phone.webp",
        },
        visitLabel: "Start a free 5-day trial",
      },
    ],
  },
  {
    id: "social-media",
    title: "Social media",
    intro: "Pages we plan, shoot, post and manage every day for our clients.",
    service: "social-media",
    layout: "profiles",
    // TODO: add Radhika's and Sneha's Instagram pages (name, @handle, profile URL, profile screenshot).
    items: [],
  },
  {
    id: "branding",
    title: "Branding",
    intro:
      "Logos and brand identities, with the colours, fonts and rules that keep them consistent everywhere.",
    service: "logo-branding",
    layout: "gallery",
    // TODO: add the SR branding project (images from the brand guideline under /public/assets/products/).
    items: [],
  },
];

/** Categories that have something to show (empty ones are hidden). */
export const liveProductCategories = productCategories.filter(
  (c) => c.items.length > 0,
);

/* ------------------------------------------------------------------ */
/* Section copy                                                        */
/* ------------------------------------------------------------------ */

export const heroSection = {
  // The homepage's main heading (h1) for search engines: what we do and where.
  eyebrow: "Branding · Social Media · Websites · Custom Web Apps · Mumbai to Virar",
  cursorWords: [
    "Branding",
    "Social media",
    "Websites",
    "Digital tools",
    "Growth",
    "Branding",
    "Social media",
    "Websites",
  ],
};

export const taglineSection = {
  line1: "Turn the Tide.",
  line2: "Move the Business",
  intro:
    "Nashwave is a digital growth partner for founders and business owners. We build your brand, run your social media, create your website and set up the digital tools that keep your business running smoothly.",
  primaryCta: "Enquire now",
};

export const showreelSection = {
  label: "In Motion",
  title: "See the work move.",
  intro:
    "Strategy, content, campaigns and digital products, all in one flow. Here is Nashwave in sixty seconds.",
  playLabel: "Play Nashwave showreel",
  playButton: "Play reel",
  previewAlt: "Nashwave showreel preview",
  kineticWords: ["Create.", "Connect.", "Convert.", "Grow."],
  footerLine: "Media. Marketing. Digital. One team, one wave.",
  watchFull: "Watch full reel →",
  dialogLabel: "Nashwave showreel",
  close: "Close showreel",
  comingSoonTitle: "Showreel footage coming soon.",
  comingSoonNote:
    "Replace this placeholder with the final 45–60 second production reel.",
};

/**
 * The looping film near the end of the homepage, above the final call to action (60 s with sound, 10.7 MB).
 * Files live in public/assets/video/. While both sources are empty the section is hidden.
 * Keep each file under 25 MB (Cloudflare's per-file limit); ~10 MB loads well on phones.
 * The MP4 (H.264 + AAC) plays in every current browser, so no WebM is needed for this one.
 */
export const featureVideo = {
  webm: "",
  // Videos are linked via /video/<file> (byte-range route for Safari), files live in public/assets/video/.
  mp4: "/video/nashwave-film.mp4",
  poster: "/assets/video/nashwave-film-poster.webp",
  label: "Nashwave video",
  playSound: "Play sound",
  soundOff: "Sound off",
  playVideo: "Play video",
};

export const aboutSection = {
  label: "Who we are",
  titleLine1: "Your digital",
  titleLine2: "growth ",
  titleEmphasis: "partner.",
  intro:
    "We turn your business into a brand people recognise and remember, with a clear look, a consistent voice and a personality your customers connect with. Then we give it what it needs to grow online: social media, a website, and digital tools that keep the business running smoothly.",
  imageAlt: "Layered white floor with a flowing wave texture",
  povTag: "Our goal",
  povLead: "Your business deserves to be known.",
  povAccent: "We make sure it is.",
};

export const servicesSection = {
  label: "What we do",
  // Shown as two lines.
  title: ["Four services.", "One growth partner."],
  /** /services page heading (h1): names the services, which is what people search for. */
  pageTitle: ["Branding, social media,", "websites & web apps."],
  intro:
    "Logo design and branding, social media management, website design and custom web app development from Mumbai to Virar: everything your business needs to look professional, get noticed online and run smoothly, from one team.",
  allLink: "See all services",
};

/**
 * Stacked service cards (homepage + /services): one card per service, in `services` order. Each card
 * sticks as you scroll and the next one slides over it, leaving the covered card's tab (number +
 * `tab` name) visible. Copy comes from the Nashwave services brochure.
 * theme: card colours — "coral" | "sand" | "plum" | "white". image: optional (hidden on phones).
 */
export const serviceStack = {
  explore: "Explore",
  exploreLabel: (title: string) => `Explore ${title}`,
  cards: [
    {
      slug: "logo-branding",
      tab: "Branding",
      theme: "coral",
      title: ["Brand Building", "and Design"],
      lead: "",
      listTitle: "What we'll do for you",
      list: [
        "Brand strategy and positioning",
        "Logo design and visual identities",
        "Brand collaterals and applications",
        "Brand guidelines",
      ],
      platforms: [] as string[],
      aimsTitle: "We are here to",
      aims: [
        "Make you stand out in your market",
        "Make you look consistent across every touchpoint",
        "Build trust with your audience",
        "Build a clear brand story for you",
      ],
      image: "/assets/services/branding-v2.webp",
      imageSize: [802, 1266],
      imageFit: "cover",
      imageAlt:
        "Woman thinking, surrounded by sketched ideas, with a plum-to-coral wave",
    },
    {
      slug: "social-media",
      tab: "Social Media",
      theme: "sand",
      title: ["Social Media", "Management"],
      lead: "Your audience is out there. Let's reach out to them!",
      listTitle: "What we'll do for you",
      list: [
        "Social media strategy and planning",
        "Video production and creative design",
        "Profile management and optimisation",
        "Content creation and copywriting",
      ],
      platforms: ["Instagram", "LinkedIn", "YouTube", "Substack"],
      aimsTitle: "",
      aims: [] as string[],
      image: "/assets/services/social-media-v2.webp",
      imageSize: [1398, 810],
      imageFit: "contain",
      imageAlt:
        "Instagram posts for a café, a fashion shoot and an interior studio",
    },
    {
      slug: "websites",
      tab: "Website Design",
      theme: "plum",
      title: ["Website Design", "and Development"],
      lead: "",
      listTitle: "What we'll do for you",
      list: [
        "Mobile responsive design",
        "Direct contact and lead generation",
        "Custom website design",
        "UI/UX design for all assets",
        "Content integration",
      ],
      platforms: [] as string[],
      aimsTitle: "A website that helps you",
      aims: [
        "Convert leads into clients",
        "Convert your brand into an experience",
        "Make a mark even in your absence",
      ],
      image: "",
      imageSize: [0, 0],
      imageFit: "cover",
      imageAlt: "",
    },
    {
      slug: "custom-web-apps",
      tab: "Web Apps",
      theme: "white",
      title: ["Web Apps", "Customisation"],
      lead: "",
      listTitle: "What we'll do for you",
      list: [
        "Custom web apps",
        "Automated systems",
        "Performance dashboards",
        "CRM and integrated workflows",
      ],
      platforms: [] as string[],
      aimsTitle: "It is all about",
      aims: [
        "Making growth easier to manage",
        "Creating dependable systems",
        "Making better decisions with data and insights",
      ],
      image: "/assets/services/web-apps-v2.webp",
      imageSize: [832, 699],
      imageFit: "cover",
      imageAlt:
        "Computer screen showing growth charts, with a plum-to-coral wave",
    },
  ],
};

export const audienceSection = {
  label: "Who we work with",
  // Shown as two lines.
  title: ["Built for people", "building something."],
  intro:
    "You don't need to be a big company to have a strong brand. If you run it, own it or are starting it, we can help.",
  items: [
    {
      title: "Small industrialists and manufacturers",
      copy: "Show buyers and dealers a professional face online, and replace paperwork with simple digital tools.",
    },
    {
      title: "Shop and showroom owners",
      copy: "Get found nearby, show your products on Instagram and your website, and turn walk-ins into regulars.",
    },
    {
      title: "Women founders",
      copy: "Build a brand that reflects you, and an online presence that keeps growing while you run everything else.",
    },
    {
      title: "Coaches and motivational speakers",
      copy: "Turn your voice into a recognisable personal brand, with content and a website that bring you more clients and stages.",
    },
    {
      title: "Startup founders",
      copy: "Launch with a clear brand, a website that converts and the systems to scale from day one.",
    },
    {
      title: "Feeling stuck?",
      copy: "Sales have flattened, or you don't know where to start online. We'll find your next opportunity and build it with you.",
    },
  ],
  cta: "Talk to us about your business",
  /** Screen-reader text for the horizontal section's progress, e.g. "Card 2 of 6". */
  progressLabel: (n: number, total: number) => `Card ${n} of ${total}`,
};

export const whyUsSection = {
  label: "Why Nashwave",
  titleLead: "One team for your brand,",
  titleAccent: "your socials, your website and your web apps.",
  intro:
    "Most businesses juggle a designer, a social media freelancer, a web developer and an IT person. With us it is one team, one plan and one point of contact.",
  extension:
    "You focus on running the business. We make sure it is seen, remembered and running smoothly online.",
};

export const clientsSection = {
  label: "Trusted By",
  title: "Brands that chose to move with us.",
};

/**
 * Homepage "Our work" carousel: one slide per project, big image + short text.
 * `image`: a collage under /public/assets/work/. Without an image, the slide shows a branded tile
 * with the handle and platforms. TODO: add profile screenshots/collages for the social pages.
 */
/**
 * "Our work" projects. The homepage carousel shows all of them; each service page shows the ones
 * whose `services` list includes its slug. `href` empty = no link. A slide with no `image` shows a
 * branded tile with its handle and platforms. Collages live in public/assets/work/ (1600×1000).
 */
export type WorkItem = {
  category: string;
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  image: string;
  handle: string;
  platforms: string[];
  services: string[];
};

const workItems: WorkItem[] = [
  {
    category: "Website design",
    title: "Essar Sons Group",
    text: "A multi-page website for a 40-year-old group of glass, aluminium and construction businesses.",
    href: "https://essarsons.com",
    linkLabel: "Visit essarsons.com",
    image: "/assets/work/essarsons-collage.webp",
    handle: "",
    platforms: [],
    services: ["websites"],
  },
  {
    category: "Social media",
    title: "Coach Radhika Dhawan",
    text: "We manage her Instagram and LinkedIn pages: content plan, posts, reels and captions.",
    href: "https://www.instagram.com/coachradhikadhawan/",
    linkLabel: "View on Instagram",
    image: "/assets/work/radhika-collage.webp",
    handle: "@coachradhikadhawan",
    platforms: ["Instagram", "LinkedIn"],
    services: ["social-media"],
  },
  {
    category: "Social media",
    title: "Sneha Decodes",
    text: "We manage her Instagram page: content plan, posts, reels and captions.",
    href: "https://www.instagram.com/sneha_decodes/",
    linkLabel: "View on Instagram",
    image: "/assets/work/sneha-collage.webp",
    handle: "@sneha_decodes",
    platforms: ["Instagram"],
    services: ["social-media"],
  },
  {
    category: "Logo & branding",
    title: "Maya Interiors Studio",
    text: "A warm, earthy identity for an interiors studio: logo, cut-out logo, colour palette, typography, arch pattern and social posts.",
    href: "",
    linkLabel: "",
    image: "/assets/work/maya-collage.webp",
    handle: "",
    platforms: [],
    services: ["logo-branding"],
  },
  {
    category: "Logo & branding",
    title: "Jeanie",
    text: "A playful brand for a premium kids' denim label: logo, colours, secondary logo styles, signage, packaging and merchandise.",
    href: "",
    linkLabel: "",
    image: "/assets/work/jeanie-collage.webp",
    handle: "",
    platforms: [],
    services: ["logo-branding"],
  },
  {
    category: "Custom web app",
    title: "CleverCut glass optimiser",
    text: "Our own cutting optimiser for glass businesses: best layouts, glass stock, offcuts and branded quotations, in the browser.",
    href: "https://optimizer.nashwavetech.com",
    linkLabel: "Visit optimizer.nashwavetech.com",
    image: "/assets/work/clevercut-collage.webp",
    handle: "",
    platforms: [],
    services: ["custom-web-apps"],
  },
];

export const workSection = {
  label: "Our work",
  // Shown as two lines.
  title: ["Work we are", "proud of."],
  intro: "A few of the brands we design, build and grow.",
  prev: "Previous project",
  next: "Next project",
  slideLabel: (n: number, total: number) => `Project ${n} of ${total}`,
  /** Image description for search engines (the picture itself is decorative for screen readers). */
  imageAlt: (title: string, category: string) => `${title}: ${category} project by Nashwave`,
  items: workItems,
  /** Service pages: heading above that service's projects. */
  serviceTitle: ["Our work.", ""],
  serviceIntro: "Real projects for real businesses.",
};

/** Projects for one service page (by service slug). */
export const workFor = (slug: string) =>
  workItems.filter((w) => w.services.includes(slug));

/**
 * Our star product, shown on the homepage after "Our work". Video: vertical 9:16 intro film
 * (public/assets/video/clevercut-intro.mp4, linked via /video/…).
 */
export const clevercutSection = {
  label: "Our star product",
  eyebrow: "For glass shop owners",
  title: ["Smart Glass Optimiser.", "CleverCut."],
  intro:
    "Every sheet of glass costs money, and every bad cut wastes it. CleverCut works out the best cutting layout for every order, so you get more pieces from each sheet and less glass ends up as waste.",
  features: [
    "Compares several layouts and picks the most efficient one",
    "Keeps your glass stock and offcuts in one place, ready to reuse",
    "Quotations with your company logo, shared in a click",
    "Works in the browser: nothing to install",
    "Ready for CNC cutting machines",
  ],
  stat: "50+",
  statLabel: "glass businesses already benefitting",
  cta: "Start your free trial today",
  ctaNote: "5 days free · No payment needed",
  ctaHref: "https://optimizer.nashwavetech.com",
  video: "/video/clevercut-intro.mp4",
  poster: "/assets/video/clevercut-poster.webp",
  videoLabel: "CleverCut intro video",
  playSound: "Play sound",
  soundOff: "Sound off",
  playVideo: "Play video",
};

/**
 * Brand video: full width, right after the "Turn the Tide" band on the homepage
 * (Nashwave Brand Film V3, 87 s with sound, re-encoded to 16.9 MB). Empty mp4 = hidden.
 */
export const brandVideo = {
  webm: "",
  mp4: "/video/nashwave-brand-film.mp4",
  poster: "/assets/video/nashwave-brand-film-poster.webp",
  label: "Nashwave brand video",
  playSound: "Play sound",
  soundOff: "Sound off",
  playVideo: "Play video",
};

/**
 * Calm wave sound for the homepage hero: on by default and quiet (starts on the visitor's first
 * tap, click or key press, since browsers block sound before that), fading out as the hero scrolls
 * away. `waves-calm.mp3` is a generated stand-in loop: replace it with the final sound file
 * (keep it quietly mixed). Empty = no sound.
 */
export const heroSound = {
  src: "/assets/audio/waves-calm.mp3",
};

export const productsPage = {
  label: "Our Products",
  // Shown as two lines.
  title: ["Real work for", "real businesses."],
  intro:
    "Websites, web apps, social media pages and brands we have designed, built and run, grouped by service.",
  jumpLabel: "Jump to",
  visit: "Visit",
  serviceLink: "About this service",
  gallerySuffix: "brand guideline",
};

export const contactSection = {
  label: "Let's Talk",
  titleLine1: "Tell us about",
  titleLine2: "your business.",
  intro:
    "Leave your name, number and a few words about your business. We will call you back within one working day.",
  sentTag: "Enquiry received",
  sentTitle: "Thanks. We'll call you soon.",
  sentCopy: "Expect a call from us within one working day.",
  fields: {
    name: "Name",
    phone: "Phone number",
    business: "Business details",
    businessHint: "Your business name, what you do and what you need help with",
  },
  honeypot: "Don't fill this out:",
  submit: "Enquire now",
  sending: "Sending…",
  error: "Something went wrong. Please try again or email us at",
  asideTitle: "Get in touch",
  cardLine: "Branding, social media, websites and custom web apps. One team.",
};

/**
 * Homepage "Starter plans", above the film at the end. Prices in Indian rupees; `from` shows
 * "Starting from" above the price, `period` sits under it (e.g. "per month"). Each plan's button leads to the enquiry form.
 */
export const starterPlans = {
  label: "Starter plans",
  title: ["Simple plans", "to get started."],
  intro: "Clear starting prices for each service. Tell us what you need and we will confirm the final quote.",
  plans: [
    {
      slug: "logo-branding",
      name: "Logo & Branding",
      tag: "Starter pack",
      from: true,
      price: "₹10,000",
      period: "",
      includes: ["Logo design", "Colour palette and fonts", "Brand basics to use everywhere"],
    },
    {
      slug: "social-media",
      name: "Social Media",
      tag: "Instagram",
      from: true,
      price: "₹20,000",
      period: "per month",
      includes: ["Content plan and posts", "Videography for your content", "Video editing and reels"],
    },
    {
      slug: "websites",
      name: "Website Design",
      tag: "5-page static website",
      from: true,
      price: "₹12,000",
      period: "",
      includes: ["Static website, 5 pages", "Works on every phone", "Enquiry form and WhatsApp button"],
    },
    {
      slug: "custom-web-apps",
      name: "Custom App Development",
      tag: "Built around your business",
      from: true,
      price: "₹20,000",
      period: "",
      includes: ["Quotes, stock, orders or CRM", "Dashboards for your numbers", "Works in the browser"],
    },
  ],
  /** Service pages show only that service's plan, under this heading. */
  serviceLabel: "Starter package",
  serviceTitle: ["Start from here."],
  serviceIntro:
    "A clear starting price for this service. Tell us about your business and we will confirm the final quote for your scope of work.",
  fromLabel: "Starting from",
  cta: "Enquire now",
  note: "*Prices are subject to the actual scope of work.",
};

export const finalCtaSection = {
  label: "Ready to grow?",
  titleLine1: "Let's make your business",
  titleLine2: "a brand people remember.",
  intro:
    "Tell us where you are today. We will show you the next steps for your brand, your social media, your website and your web apps.",
  cta: "Enquire now",
  emailPrefix: "Or write to us at",
};

/**
 * Questions people search for, answered on the homepage (and given to Google as FAQ structured data).
 * Each service page has its own in `servicePages[slug].faqs`.
 */
export const faqSection = {
  label: "Questions",
  title: ["Questions we", "often get."],
  items: [
    {
      q: "How much does logo design and branding cost?",
      a: "Our logo and branding starter pack starts from ₹10,000. Every price depends on the actual scope of work, and we confirm it before we begin.",
    },
    {
      q: "How much does a website cost?",
      a: "A 5-page static website starts from ₹12,000, with call and WhatsApp buttons and an enquiry form. Bigger websites are quoted on their scope.",
    },
    {
      q: "What does social media management cost?",
      a: "Our Instagram plan starts from ₹20,000 per month and includes videography for your content and video editing.",
    },
    {
      q: "Do you build custom software for businesses?",
      a: "Yes. We build custom web apps for quotations, stock, orders, CRM and dashboards, starting from ₹20,000. Our own CleverCut glass optimiser is used by more than 50 glass businesses.",
    },
    {
      q: "Who do you work with?",
      a: "Founders and business owners: shop owners, small manufacturers, women founders, coaches and speakers, and startups.",
    },
    {
      q: "Where are you based?",
      a: "Our office is at 11, Unique Rashmi Shopping Centre, Agashi Road, Virar West. We work with businesses all the way from Mumbai to Virar, including Borivali, Dahisar, Mira Road, Bhayandar, Naigaon, Vasai and Nalasopara, and over calls and WhatsApp wherever you are.",
    },
  ],
};

/**
 * Service page content, by slug: the opening statement and call to action, then an end-to-end
 * showcase picture (public/assets/services/…) with the parts it shows.
 */
export const servicePages: Record<
  string,
  {
    /** Search result title (shown as is, keep under ~60 characters) and description (under ~160). */
    seoTitle: string;
    seoDescription: string;
    /** The page's main heading (h1) for search: the service and the city, shown above the statement. */
    heading: string;
    /** "Chat with us" message: "…I'd like to know more about <chatTopic>." */
    chatTopic: string;
    /** Common questions, shown on the page and given to Google as FAQ structured data. */
    faqs: { q: string; a: string }[];
    statement: string;
    body: string;
    cta: string;
    showcase: {
      title: string;
      image: string;
      width: number;
      height: number;
      alt: string;
      parts: string[];
    };
  }
> = {
  "logo-branding": {
    seoTitle: "Logo Design & Branding in Mumbai & Virar | From ₹10,000",
    seoDescription:
      "Logo design and brand identity for small businesses and startups from Mumbai to Virar: logo, colours, fonts and brand guidelines. Starting from ₹10,000.",
    heading: "Logo design & branding in Mumbai & Virar",
    chatTopic: "logo design and branding",
    faqs: [
      {
        q: "How much does logo design cost?",
        a: "Our logo and branding starter pack starts from ₹10,000. The final price depends on the actual scope of work, and we confirm it before we begin.",
      },
      {
        q: "What do I get with logo and branding?",
        a: "A logo, brand colours and fonts, your brand voice and key messages, and brand guidelines that show how to use them. We also design visiting cards, packaging, brochures and presentations.",
      },
      {
        q: "Who is logo and branding for?",
        a: "Founders, shop owners, small manufacturers, coaches and startups who want their business to look professional and be recognised everywhere it appears.",
      },
    ],
    statement: "A logo is more than a visual. It's your identity.",
    body: "Your logo represents your business in places you can't reach: on a signboard, a package, a phone screen or a visiting card left on someone's desk. It gives your brand its character, and it will go with you a long way, so it's worth getting right.",
    cta: "Get your logo today. Talk to us",
    showcase: {
      title: "Branding is more than a logo.",
      image: "/assets/services/branding-showcase.webp",
      width: 3219,
      height: 1020,
      alt: "Brand boards for Maya Interiors and Jeanie: logos, cut-out logo, colour palettes, typography, patterns and secondary logo styles",
      parts: [
        "Logo",
        "Logo variations",
        "Colour palette",
        "Typography",
        "Patterns and illustrations",
        "Brand guidelines",
      ],
    },
  },
  "social-media": {
    seoTitle: "Social Media Management in Mumbai & Virar | Nashwave",
    seoDescription:
      "Instagram management from Mumbai to Virar: content plans, posts, reels, videography and editing for coaches and small businesses. From ₹20,000/month.",
    heading: "Social media management in Mumbai & Virar",
    chatTopic: "social media management",
    faqs: [
      {
        q: "How much does social media management cost?",
        a: "Our Instagram plan starts from ₹20,000 per month, including videography for your content and video editing. The final price depends on the actual scope of work.",
      },
      {
        q: "Which platforms do you manage?",
        a: "Instagram, LinkedIn, YouTube and Substack. We plan the content, create the posts and reels, write the captions and manage your profiles.",
      },
      {
        q: "Do you shoot and edit videos?",
        a: "Yes. Videography for your content and video editing are part of our social media plans, so your reels and posts are ready to go.",
      },
    ],
    statement: "Your customers are already scrolling. Be what they stop for.",
    body: "Social media is where people discover you, check you out and decide whether to trust you, every single day. Show up consistently, with content that looks and sounds like you, and followers turn into customers.",
    cta: "Grow your social media. Talk to us",
    showcase: {
      title: "Content that sounds like you.",
      image: "/assets/services/social-showcase.webp",
      width: 1904,
      height: 1240,
      alt: "Instagram posts we designed for Coach Radhika Dhawan and Sneha Decodes",
      parts: [
        "Content plan",
        "Posts and carousels",
        "Reels and video",
        "Captions and copy",
        "Profile set-up",
        "Monthly reports",
      ],
    },
  },
  websites: {
    seoTitle: "Website Design in Mumbai & Virar | From ₹12,000",
    seoDescription:
      "Mobile-friendly website design for small businesses from Mumbai to Virar. 5-page static websites from ₹12,000, with WhatsApp and enquiry buttons built in.",
    heading: "Website design & development in Mumbai & Virar",
    chatTopic: "a website for my business",
    faqs: [
      {
        q: "How much does a website cost?",
        a: "A 5-page static website starts from ₹12,000. Bigger websites are quoted on their scope of work, and we confirm the price before we begin.",
      },
      {
        q: "Will my website work on phones?",
        a: "Yes. Every website we build is designed for phones first, so it looks right and loads fast on any screen.",
      },
      {
        q: "Can customers call or WhatsApp me from the website?",
        a: "Yes. We add call and WhatsApp buttons and an enquiry form, so a visit turns into an enquiry in one tap.",
      },
    ],
    statement: "Your website is the shop that never closes.",
    body: "It's the first place people check before they call you, and it keeps working while you sleep. A clear, fast website explains what you do in seconds and turns that visit into an enquiry.",
    cta: "Get your website built. Talk to us",
    showcase: {
      title: "Built for every screen.",
      image: "/assets/services/website-showcase.webp",
      width: 2061,
      height: 980,
      alt: "The Essar Sons Group website on desktop and on a phone",
      parts: [
        "Custom design",
        "Mobile-friendly pages",
        "Call and WhatsApp buttons",
        "Enquiry forms",
        "Google search basics",
        "Domain and hosting",
      ],
    },
  },
  "custom-web-apps": {
    seoTitle: "Custom Web App Development in Mumbai & Virar | Nashwave",
    seoDescription:
      "Custom web apps, dashboards, CRM and automation for growing businesses from Mumbai to Virar and across India, built around how you work. Starting from ₹20,000.",
    heading: "Custom web app development in Mumbai & Virar",
    chatTopic: "a custom web app",
    faqs: [
      {
        q: "How much does a custom web app cost?",
        a: "Custom app development starts from ₹20,000. The final price depends on what the app needs to do, and we confirm it before we begin.",
      },
      {
        q: "What kind of apps do you build?",
        a: "Apps for quotations, stock, orders, CRM and dashboards. One example is CleverCut, our glass cutting optimiser, used by more than 50 glass businesses.",
      },
      {
        q: "Do I need to install anything?",
        a: "No. Our apps work in the browser, on a computer or a phone, so your team just logs in.",
      },
    ],
    statement: "Run your business on software built around you.",
    body: "Spreadsheets, paperwork and WhatsApp threads can only take a business so far. A custom web app puts your quotes, stock, orders and numbers in one place, built around the way you actually work.",
    cta: "Build your web app. Talk to us",
    showcase: {
      title: "Everything in one place.",
      image: "/assets/services/webapps-showcase.webp",
      width: 2770,
      height: 980,
      alt: "Screens from CleverCut: cutting layouts, glass stock, offcut store, quotations and CNC integration",
      parts: [
        "Custom web apps",
        "Automated systems",
        "Performance dashboards",
        "Quotations and stock",
        "CRM and workflows",
        "Machine integration",
      ],
    },
  },
};

export const serviceDetail = {
  includesLabel: "Our services",
  includesTitle: "What's included.",
  showcaseLabel: "What it can include",
  otherLabel: "More ways we help",
  otherTitle: "Other services.",
  ctaLabel: "Enquire now",
};

export const notFoundPage = {
  label: "404",
  title: "This page doesn't exist.",
  copy: "The link may be broken or the page may have moved. Try one of these instead.",
  links: [
    { name: "Back to home", href: routes.home },
    { name: "Our services", href: routes.services },
    { name: "Enquire now", href: routes.contact },
  ],
};

/* ------------------------------------------------------------------ */
/* Page metadata (title, description, share image)                     */
/* ------------------------------------------------------------------ */

export const pageMeta = {
  about: {
    title: "About",
    description:
      "Nashwave is a digital growth partner that turns businesses into recognisable brands, with branding, social media, websites and custom web apps from one team.",
    image: "/assets/nashwave-white-wave-floor.png",
  },
  services: {
    title: "Services",
    /** Search result title, shown as is. */
    seoTitle: "Branding, Social Media & Website Services | Nashwave",
    description:
      "Logo design, social media management, website design and custom web apps from Mumbai to Virar, from one team. Plans from ₹10,000 for small businesses.",
    image: "/assets/nashwave-ocean.jpg",
  },
  products: {
    title: "Products",
    description:
      "Websites, web apps, social pages and brands designed, built and run by Nashwave, including Essar Sons Group and Glass Optimizer.",
    image: "/assets/products/essarsons-desktop.webp",
  },
  contact: {
    title: "Contact",
    description:
      "Tell us about your business and where you want to grow. We reply within one working day with clear next steps.",
    image: "/assets/nashwave-ocean.jpg",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Nashwave collects, uses and protects personal information.",
    image: "/assets/nashwave-ocean.jpg",
  },
  terms: {
    title: "Terms of Use",
    description: "The terms that apply when you use the Nashwave website.",
    image: "/assets/nashwave-ocean.jpg",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for doesn't exist or has moved.",
  },
};

/* ------------------------------------------------------------------ */
/* Legal pages                                                         */
/* ------------------------------------------------------------------ */

/*
 * ⚠️ LEGAL REVIEW REQUIRED ⚠️
 * The privacy and terms text below is a generic starting template, NOT legal advice.
 * Have it reviewed (and completed) by a qualified lawyer before launch.
 */
export const legal = {
  /** TODO: registered legal entity name, e.g. "Nashwave Ltd". Empty = "Nashwave" is used. */
  entityName: "",
  /** Business address, shown in the contact details of the privacy and terms pages. */
  address: "11, Unique Rashmi Shopping Centre, Agashi Road, Virar West, Maharashtra 401303",
  /** TODO: date these policies take effect, e.g. "1 January 2027". Empty = the line is hidden. */
  effectiveDate: "",
  label: "Legal",
  effectiveLabel: "Effective date",
  /** Optional banner at the top of both legal pages (e.g. while a draft is being reviewed). Empty = hidden. */
  reviewNote: "",
};
/** "Nashwave Ltd ("Nashwave", "we", "us")" once the entity name is set, else "Nashwave ("we", "us")". */
const legalParty = legal.entityName
  ? `${legal.entityName} ("Nashwave", "we", "us")`
  : `Nashwave ("we", "us")`;
const legalContact = `${[legal.entityName || site.name, legal.address].filter(Boolean).join(", ")}. Email: ${site.email}.`;

export const privacyPage = {
  title: "Privacy Policy",
  intro: `This policy explains how ${legalParty} handles personal information collected through this website.`,
  sections: [
    {
      heading: "Information we collect",
      body: [
        "When you use our contact form we collect the details you provide: your name, email, business name, the services you are interested in and your message.",
        "Our hosting provider may also record standard technical information such as IP address, browser type and the pages you visit.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "We use the information you send us to reply to your enquiry and to discuss a potential project with you.",
        "We use Google Analytics, loaded through Google Tag Manager, to understand how visitors find and use the site (for example which pages are visited and whether the contact form is sent). It uses cookies and collects information such as your approximate location, device, browser and the pages you view. You can block these cookies in your browser settings or with Google's opt-out add-on.",
      ],
    },
    {
      heading: "Sharing your information",
      body: [
        "Our website is hosted by Cloudflare, form submissions are delivered to us by email through Resend, and visit statistics are processed by Google (Google Analytics and Google Tag Manager), all on our behalf. We do not sell your personal information.",
        "[TODO: list any other processors or third parties.]",
      ],
    },
    {
      heading: "How long we keep it",
      body: ["[TODO: state how long enquiries and related data are retained.]"],
    },
    {
      heading: "Your rights",
      body: [
        `You can ask us to access, correct or delete the personal information we hold about you by emailing ${site.email}.`,
        "[TODO: add the rights that apply in your jurisdiction and how to complain to the relevant authority.]",
      ],
    },
    {
      heading: "Contact",
      body: [legalContact],
    },
  ],
};

export const termsPage = {
  title: "Terms of Use",
  intro: `These terms apply to your use of this website, operated by ${legalParty}. By using the site you agree to them.`,
  sections: [
    {
      heading: "Use of the website",
      body: [
        "You may browse and share this website for personal and business information purposes. Please do not misuse it or attempt to disrupt it.",
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        "The content, branding and design of this website belong to Nashwave or its licensors unless stated otherwise.",
      ],
    },
    {
      heading: "No professional advice",
      body: [
        "Information on this website is general. Any project work is governed by a separate written agreement.",
      ],
    },
    {
      heading: "Limitation of liability",
      body: ["[TODO: liability wording to be provided by your lawyer.]"],
    },
    {
      heading: "Governing law",
      body: ["[TODO: governing law and jurisdiction.]"],
    },
    {
      heading: "Contact",
      body: [legalContact],
    },
  ],
};
