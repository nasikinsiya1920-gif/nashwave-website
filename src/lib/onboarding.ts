/**
 * Client onboarding questionnaires, shown at /onboarding/<slug> and emailed as a Word document by
 * /api/onboarding. To add a client: copy the entry in `questionnaires`, change its slug and text.
 *
 * Every `id` is the key an answer is saved and sent under: keep ids unique within a client and don't
 * change them while a client is filling in the form. Question numbers are worked out from the order.
 * This repository is public: keep prices and private client details out of this file.
 */

export type Question = { id: string; text: string; priority?: boolean };
export type Section = { title: string; note?: string; questions: Question[] };
export type Statement = { id: string; topic: string; text: string };

export type Questionnaire = {
  slug: string;
  client: string;
  person: string;
  greeting: string;
  intro: string;
  tips: string[];
  understood: { title: string; note: string; statements: Statement[] };
  sections: Section[];
  checklist: { title: string; note: string; items: { id: string; text: string }[] };
};

/** Longest answer accepted for one question (checked in the form and by the API). */
export const MAX_ANSWER = 5000;

export const onboardingUi = {
  label: "Onboarding",
  priorityLegend: "Marked questions come first. We need these before we start work.",
  priorityTag: "Answer first",
  yes: "Yes, correct",
  change: "Needs a change",
  changeLabel: "What should we change?",
  answerPlaceholder: "Your answer",
  progress: (done: number, total: number) => `${done} of ${total} answered`,
  priorityProgress: (left: number) =>
    left === 0
      ? "All priority questions done"
      : `${left} priority ${left === 1 ? "question" : "questions"} left`,
  filesLink: "Link to your files, if you have one (Google Drive, Dropbox)",
  yourName: "Your name",
  saved: "Your answers are saved on this device as you type.",
  sendTitle: "Ready to send?",
  sendNote:
    "You can send now and come back later. Open this page on the same device, add more, and send again.",
  priorityWarning: (left: number) =>
    `${left} priority ${left === 1 ? "question is" : "questions are"} still blank. You can send anyway.`,
  jump: "Go to the first one",
  send: "Send my answers",
  sending: "Sending…",
  resend: "Send updated answers",
  empty: "Please answer at least one question before sending.",
  sentTitle: "Thank you. Your answers have reached us.",
  sentCopy: "We will read them and get back to you. To change anything, edit it above and send again.",
  error:
    "Sorry, that didn't send. Your answers are still saved on this device. Please try again, or write to us at",
  honeypot: "Leave this empty",
  voiceNote: "Prefer to talk? Send voice notes with the question number.",
};

export const questionnaires: Questionnaire[] = [
  {
    slug: "nana-sales",
    client: "Nana Sales",
    person: "Parvez Khan",
    greeting: "Parvez ji, tell us about Nana Sales",
    intro:
      "Your note gave us a clear vision. These questions fill in what we need to turn it into a logo, a website and content that homeowners trust.",
    tips: [
      "Short, honest answers are best. Rough numbers are fine.",
      "Answer in English, Hindi or Marathi.",
      "If you don't know or would rather not say, leave it blank.",
    ],
    understood: {
      title: "What we have understood",
      note: "This is our reading of your note. Tell us if we got it right.",
      statements: [
        { id: "u-ambition", topic: "Ambition", text: "Become one of the most trusted destinations for tiles, sanitaryware and building materials" },
        { id: "u-area", topic: "Area", text: "Vasai, Virar, Nalasopara and Palghar" },
        { id: "u-audience", topic: "Main audience", text: "Homeowners building or renovating their own home" },
        { id: "u-known-for", topic: "Known for", text: "Trust, quality, genuine guidance, variety and the showroom experience" },
        { id: "u-not-known-for", topic: "Not known for", text: "Being just a shop with competitive prices" },
        { id: "u-content", topic: "Role of content", text: "Build trust and educate first, sell second" },
        { id: "u-languages", topic: "Languages", text: "Marathi, Hindi/Hinglish and English" },
        { id: "u-success", topic: "Real measure of success", text: "Enquiries, showroom visits and retail sales, ahead of followers or viral reels" },
        { id: "u-test", topic: "Test for every post", text: "Why should a customer trust Nana Sales with their dream home?" },
      ],
    },
    sections: [
      {
        title: "The business and where it is going",
        questions: [
          { id: "sales-split", priority: true, text: "Roughly what share of sales comes from homeowners today, and what share from contractors, builders and dealers? What split do you want a year from now?" },
          { id: "brand-name", priority: true, text: "You are growing retail, but the name on Instagram and in the showroom says “Wholesale”. Should the new logo say Nana Sales, or Nana Sales Wholesale?" },
          { id: "origin", text: "Where does the name “Nana” come from, and what happened on 16 April 2006?" },
          { id: "monthly", text: "In a normal month, about how many walk-ins, enquiries and homeowner orders do you get?" },
          { id: "results", priority: true, text: "Six months from now, which three results would make you say this was worth it?" },
        ],
      },
      {
        title: "Your customers",
        questions: [
          { id: "last-three", priority: true, text: "Think of the last three homeowners who bought from you. What were they building or renovating, what did they spend, and who made the final decision?" },
          { id: "influencers", text: "Who influences the choice most: family, architect, contractor or tile fitter?" },
          { id: "time-to-order", text: "How long does it usually take from first visit to order, and how many visits?" },
          { id: "worries", priority: true, text: "What do homeowners ask or worry about most before they buy?" },
          { id: "competitors", text: "When a customer buys somewhere else, where do they go and why?" },
          { id: "areas", text: "Which areas do most homeowners come from now, and where do you want more from?" },
        ],
      },
      {
        title: "Products and services",
        questions: [
          { id: "categories", priority: true, text: "Which three categories should we lead with for homeowners? Consider both demand and margin." },
          { id: "brands", text: "Which brands do you stock, and do any of them have rules about using their name or logo?" },
          { id: "spend", text: "What does a homeowner typically spend on one bathroom, and on flooring for a 2BHK? Can we show prices publicly?" },
          { id: "services", text: "What do you help with beyond the product: measuring, design advice, delivery, fitting, breakage, returning extra boxes?" },
        ],
      },
      {
        title: "Trust and philosophy",
        note: "These answers become your strongest content, so real stories help more than general statements.",
        questions: [
          { id: "gave-up-sale", priority: true, text: "Tell us about a time you gave up a sale, or lost money, to do right by a customer." },
          { id: "promise", priority: true, text: "What do you promise every customer that you can prove?" },
          { id: "remembered-home", text: "Which customer’s home do you still remember, and why?" },
          { id: "mistakes", text: "What mistakes do homeowners commonly make when buying tiles or bath fittings?" },
          { id: "complaint", text: "Tell us about a complaint and how you settled it." },
          { id: "five-customers", text: "Which five customers might let us film their home or share their experience?" },
        ],
      },
      {
        title: "Logo, branding and website",
        questions: [
          { id: "keep", priority: true, text: "What must stay from today’s brand: the colours, the showroom look, the line “Ghar banana aur sajana, toh Nana mein aana!”?" },
          { id: "three-words", text: "Which three words should people use for Nana Sales, and which three should they never use?" },
          { id: "admire", text: "Name three brands you admire, from any industry, and what you like about each." },
          { id: "website-job", priority: true, text: "What is the website’s main job: show the collection, bring enquiries, guide people to the showroom, or build credibility? Pick one, then a second." },
        ],
      },
      {
        title: "Content and channels",
        questions: [
          { id: "on-camera", priority: true, text: "Are you comfortable on camera? In which language, and how many hours a month can you give us? Who else on your team could appear?" },
          { id: "main-language", text: "Which language do most homeowners speak in the showroom? Should that be our main content language?" },
          { id: "linkedin", text: "Who should LinkedIn reach: architects, interior designers, builders, or someone else?" },
          { id: "past-posts", text: "Which of your past posts did you like, which did you dislike, and which brought customers in?" },
          { id: "never-post", text: "Is there anything we should never post about or show?" },
        ],
      },
      {
        title: "Enquiries and showroom visits",
        note: "Content can bring people to you. This section covers what happens next.",
        questions: [
          { id: "who-replies", priority: true, text: "Who replies to DMs, WhatsApp messages and calls, and how quickly?" },
          { id: "how-heard", priority: true, text: "Can your counter team ask every new customer “How did you hear about us?” and note the answer?" },
          { id: "follow-up", text: "When someone visits but doesn’t buy, does anyone follow up? How?" },
          { id: "ads", text: "Do you plan to spend on paid ads? If yes, roughly how much a month?" },
        ],
      },
      {
        title: "Working together",
        questions: [
          { id: "approval", priority: true, text: "Who gives final approval on content, and how soon can we expect a reply?" },
          { id: "contact", text: "Who is our day-to-day contact at the showroom for shoots, stock and product details?" },
          { id: "past-agency", text: "If you have worked with an agency or freelancer before, what went well and what didn’t?" },
          { id: "dates", text: "Which dates matter in 2027: new collections, offers, events, your 21st anniversary on 16 April 2027?" },
          { id: "anything-else", text: "What haven’t we asked that we should know?" },
        ],
      },
    ],
    checklist: {
      title: "Things to share with us",
      note: "Tick what you have ready. Please don’t type any passwords here. We will ask for access separately.",
      items: [
        { id: "c-logo", text: "Current logo files and any brand material" },
        { id: "c-photos", text: "Photos and videos of the showroom, products and team" },
        { id: "c-old-photos", text: "Old photos from 2006 and the early years" },
        { id: "c-catalogues", text: "Product catalogues and the list of brands you stock" },
        { id: "c-reviews", text: "Customer photos, reviews and testimonials, with their permission to use them" },
        { id: "c-accounts", text: "Name of the person who manages Instagram, Facebook and Google Business Profile" },
        { id: "c-domain", text: "Website domain details, if you already own one" },
        { id: "c-details", text: "Showroom timings, address, and the phone and WhatsApp numbers to publish" },
      ],
    },
  },
];

export const getQuestionnaire = (slug: string) =>
  questionnaires.find((q) => q.slug === slug);

/** Answers by id. Statements hold "yes" or "change" (the correction is under `<id>-note`); ticked items hold "yes". */
export type Answers = Record<string, string>;

/** Every key the form may send for a client; the API ignores anything else. */
export const answerKeys = (q: Questionnaire) => [
  "name-of-person",
  "files-link",
  ...q.understood.statements.flatMap((s) => [s.id, `${s.id}-note`]),
  ...q.sections.flatMap((s) => s.questions.map((x) => x.id)),
  ...q.checklist.items.map((i) => i.id),
];

/** All questions in order, with the number shown on the page and in the document. */
export const numbered = (q: Questionnaire) =>
  q.sections
    .flatMap((s) => s.questions)
    .map((question, i) => ({ ...question, number: i + 1 }));
