export type CoachingPoint = {
  label: string;
  text: string;
};

export type PriceCell = {
  amount: string;
  cap: string;
};

export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "60% 50%": which part of the photo stays in frame when it is cropped. */
  position?: string;
};

export type Service = {
  id: string;
  title: string;
  /**
   * Optional real photo for this service. Put the file in public/images and set
   * e.g. photo: { src: "/images/guiding-day.jpg", alt: "..." }. Without a photo
   * the card is text only.
   */
  photo?: Photo;
  paragraphs: string[];
  points: CoachingPoint[];
  pricing:
    | { kind: "grid"; cells: PriceCell[] }
    | { kind: "single"; amount: string; cap: string; note?: string }
    | { kind: "list"; caption: string; rows: { label: string; amount: string }[] }
    | { kind: "contact"; amount: string };
  cta: {
    label: string;
    href: string;
  };
  /** Optional smaller text link under the main button. */
  secondary?: {
    label: string;
    href: string;
    /** Opens in a new tab (PDFs and other sites). */
    external?: boolean;
  };
};

/** Every booking button opens the intake form with the service preselected. */
export const START = (service: string) => `/start/?service=${service}`;

export const SITE = {
  title: "Prusik — Training.",
  description:
    "Prusik — training from Leipers Fork, TN. Guiding and project days, personal coaching, falling and commitment clinics, and corporate and group programs.",
  wordmark: "Prusik",
  subtitle: "Training",
  email: "prusikguide@gmail.com",
};

export const HERO = {
    headline: "Find your edge.",
  /** One plain line under the headline: what this is, for whom. */
  subhead: "Mental game and technique coaching for climbers.",
  /**
   * Optional full-width hero photo (wide, landscape; put the file in
   * public/images). Without it the hero is a solid dark panel.
   */
  photo: {
    src: "/images/hero-climber.jpg",
    alt: "A climber in a red top working an orange limestone wall above a green canyon",
  } as Photo | undefined,
};

/** One line under the hero: the skill of reading your own signals and deciding when to push or back off (the About line, in plainer terms). */
export const PULL_QUOTE = "Tools to understand your limits, and know when to push and when to rest.";

export const NAV = [
  { href: "#offer", label: "What I offer" },
  { href: "#about", label: "About" },
] as const;

/** "What I offer" strip under the hero. `id` is a section id or a service id. */
export const OFFER = [
  { id: "clinics", title: "Falling & Commitment Clinics", line: "Rock Warrior’s Way group clinics and private sessions." },
  { id: "guiding-project", title: "Guiding & Project Days", line: "A day on rock with me, at any level." },
  { id: "personal-coaching", title: "Personal Coaching", line: "Monthly coaching built around your goals." },
  { id: "corporate", title: "Corporate & Group", line: "Programs for teams and retreats." },
] as const;

export const SERVICES: Service[] = [
  {
    id: "guiding-project",
    title: "Guiding & Project Days",
    photo: {
      src: "/images/service-guiding-day.jpg",
      position: "42% 50%",
      alt: "A climber in a white helmet and pink shirt on a sandstone wall, seen from below with gear on the harness",
    },
    paragraphs: [
      "A day on rock with me, planned around you. Guided days work at any level. Project days are for the route you’re working.",
    ],
    points: [
      {
        label: "Guided day",
        text: "I plan the day and guide you, and bring the kit if you need it.",
      },
      {
        label: "Project day",
        text: "We work your actual project: technique, falling on purpose, and the mental tools to commit.",
      },
    ],
    pricing: {
      kind: "list",
      caption: "Price for 1 / 2 climbers. Half-day up to 3 hrs, full day up to 6 hrs.",
      rows: [
        { label: "Guided half-day", amount: "$300 / $400" },
        { label: "Guided full day", amount: "$500 / $650" },
        { label: "Project day", amount: "$625 / $800" },
      ],
    },
    cta: {
      label: "Book a day",
      href: START("guiding-project"),
    },
  },
  {
    id: "personal-coaching",
    title: "Personal Coaching",
    photo: {
      src: "/images/service-coaching.jpg",
      position: "64% 50%",
      alt: "A climber in a blue shirt and helmet looking over her shoulder while reaching for a hold on an orange wall",
    },
    paragraphs: [
      "Ongoing coaching to bring you the tools to stay committed and to be more intentional with your training. We start with your goals, then I build the plan and adjust it as you go.",
    ],
    points: [
      {
        label: "2 live calls a month",
        text: "Video calls on the 1st and 3rd Tuesday. We review what happened and set what to work on next.",
      },
      {
        label: "Video review",
        text: "Send me your attempts. I find the pattern and name what to train next.",
      },
      {
        label: "Technique, falling, mental game",
        text: "Intentional movement, falling practice, and where to focus your attention when it counts.",
      },
      {
        label: "Training log",
        text: "Log your sessions and I review your log metrics with you: attempts, hardest sends, falls, and how your sessions felt.",
      },
    ],
    pricing: {
      kind: "single",
      amount: "$200",
      cap: "per month · cancel anytime",
      note: "Includes training-log access.",
    },
    cta: {
      label: "Free intro call",
      href: START("personal-coaching"),
    },
    secondary: {
      label: "See a sample climber report (PDF)",
      href: "/sample-climber-report.pdf",
      external: true,
    },
  },
  {
    id: "corporate",
    title: "Corporate & Group Programs",
    paragraphs: [
      "Programs for teams, nonprofits, and retreats, built around your group and what you want out of it.",
    ],
    points: [
      {
        label: "Scoped to the group",
        text: "Built around your people, not a stock program.",
      },
      {
        label: "One point of contact",
        text: "You talk to me, not a sales team.",
      },
    ],
    pricing: { kind: "contact", amount: "Contact for pricing" },
    cta: {
      label: "Tell me about your group",
      href: START("corporate"),
    },
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  place?: string;
};

/**
 * Real client quotes only, with the client's permission. While this list is
 * empty the testimonials section is not rendered. Example entry:
 * { quote: "…", name: "First L.", place: "Nashville, TN" }
 */
export const TESTIMONIALS: Testimonial[] = [];

export const CLOSING = {
  heading: "Not sure where to start?",
  text: "A free 15-minute call. Tell me what you’re working on and I’ll tell you what I’d do.",
  cta: "Book a free intro call",
  href: START("intro"),
};

/** Where the intake form sends people after they submit. */
export const CAL_URL = "https://cal.com/john-campbell-fxgqfb/15min";

export const ABOUT = {
  name: "John Campbell",
  role: "Founder, Guiding & Coaching",
  paragraphs: [
    "Climbing has taught me how to work with my stress, my fears, my ego, at the crags and in every other part of my life.",
    "Finding that edge, where I can know when to push myself and when to let myself back off, has empowered me to fall in love with the process as I work towards my goals. I want to share that with as many people as I can.",
    "I started out as a performance coach for athletes, then climbing pulled me in and I started coaching climbers instead. What I found was the same thing I want for you: real empowerment under stress.",
    "Now I bring it all together, exercise science, the mental game, and technique training, to help you find your edge and work with it, not against it.",
  ],
  photo: {
    src: "/images/john-campbell.jpg",
    alt: "John Campbell smiling in a cap and glasses with a coiled rope over his shoulder",
    width: 363,
    height: 342,
  },
  location: "Based in Leipers Fork, TN.",
  credentialsLabel: "Credentials",
  credentials: [
    "B.S. Exercise Science, Psychology",
    "AMGA SPI",
    "WFA",
    "RWW Trainer",
  ],
  book: {
    text: "Tell me what you want to work on. I read it before we talk so the call is useful.",
    cta: "Get started",
    href: START("intro"),
  },
};

export const FOOTER = {
  legal: "Prusik — a DBA of Straydog Labs LLC · Leipers Fork, TN",
  email: "prusikguide@gmail.com",
  mailto: "mailto:prusikguide@gmail.com",
};

/**
 * Intake form (app/start). Submissions go to Formspree and are emailed to you.
 * This is the same Formspree endpoint as the participant onboarding form; create
 * a separate Formspree form for the website and paste its URL here to keep them apart.
 */
export const INTAKE = {
  endpoint: "https://formspree.io/f/mrpgzejn",
  services: [
    { id: "intro", label: "Not sure yet, talk it through" },
    { id: "guiding-project", label: "Guiding or project day" },
    { id: "personal-coaching", label: "Personal Coaching" },
    { id: "private-clinic", label: "Private falling and commitment session (outdoors)" },
    { id: "host-clinic", label: "Host a clinic at my gym" },
    { id: "corporate", label: "Corporate & group program" },
    { id: "rrg-may", label: "Red River Gorge clinic, May 19 to 23, 2027" },
    { id: "rrg-nov", label: "Red River Gorge clinic, November 10 to 14, 2027" },
  ],
};
