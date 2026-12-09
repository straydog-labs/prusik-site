/**
 * Red River Gorge clinic page content (app/rrg-clinic).
 * Set `payUrl` to the Stripe Payment Link when it exists. While it is empty the
 * button falls back to an email so nothing on the page is a dead end.
 */
export const CLINIC = {
  payUrl: "",
  /** Optional photo for the home-page dates card: { src: "/images/rrg.jpg", alt: "…" } */
  photo: {
    src: "/images/clinic-fall.jpg",
    alt: "A climber in a red shirt mid-fall, the rope running taut to the last bolt",
  } as { src: string; alt: string } | undefined,
  title: "Falling & Commitment Clinic",
  place: "Red River Gorge, Kentucky",
  dates: "May 19 to 23 and November 10 to 14, 2027",
  intro:
    "Five days on the part of climbing that strength and technique don’t fix: what happens in your head when the stakes are real. A small group, real practice, and honest conversation about the risk you’re taking.",
  topicsLabel: "What we’ll work on",
  topics: [
    {
      label: "Falling",
      text: "Structured practice that builds a calm, repeatable response, from short falls to falls on real routes.",
    },
    {
      label: "Dynamic belaying",
      text: "How you and your partner share the job of keeping you safe.",
    },
    {
      label: "Stopping and deciding",
      text: "How to rest, reset, and choose the risk that’s right for you.",
    },
    {
      label: "Commitment",
      text: "Staying present and moving decisively when it counts.",
    },
    {
      label: "Coaching your partner",
      text: "Focused prompts that help a partner refocus on the task.",
    },
    {
      label: "Mental tools for stress and fear",
      text: "Breath, attention, and relaxation techniques you can use on any route.",
    },
    {
      label: "Application",
      text: "Putting it together on routes at the edge of your ability.",
    },
  ],
  whoLabel: "Who it’s for",
  who: "Climbers who already lead and want to climb with less fear and more commitment.",
  needLabel: "What you need",
  need: [
    "Comfortable leading 5.10, with the lead experience to match.",
    "Roped-climbing basics: belaying, anchors, rappelling. We don’t teach those.",
    "Your own gear.",
    "Age 18 or older.",
  ],
  detailsLabel: "The details",
  details: [
    "Small group: minimum 4 climbers, up to 6.",
    "Lodging and food are not included.",
    "After you register, you’ll receive the waiver and intake form.",
  ],
  price: "$1,750",
  priceCap: "per person · paid in full to reserve your spot",
  refundLabel: "Refunds",
  refund:
    "Full refund up to 6 weeks before the start date. After that, non-refundable unless your spot is refilled. If fewer than 4 climbers are registered 6 weeks out, everyone is refunded in full.",
  risk: "Climbing involves real risk. You decide what you’re ready for at every step.",
  led: "Led by John Campbell · AMGA SPI · WFA · RWW Trainer",
  email: "prusikguide@gmail.com",
};

/**
 * Red River Gorge sessions. `registerUrl` is the registration link (Stripe or other);
 * until it is set, the Register button opens the intake form for that session.
 */
export const RRG_SESSIONS = [
  {
    id: "rrg-may",
    dates: "May 19 to 23, 2027",
    days: "Wednesday to Sunday",
    price: "$1,750",
    registerUrl: "https://buy.stripe.com/fZu4gy5NQc6XgxbbFf5Rm00",
  },
  {
    id: "rrg-nov",
    dates: "November 10 to 14, 2027",
    days: "Wednesday to Sunday",
    price: "$1,750",
    registerUrl: "https://buy.stripe.com/6oU7sKekm8UL4Ot5gR5Rm01",
  },
];

/**
 * Falling & Commitment clinics section on the home page (components/Clinics.tsx).
 * Onsight prices are deliberately not shown: the gym sets them, they are not John's rate.
 */
export const FALLING = {
  eyebrow: "Clinics",
  title: "Falling & Commitment Clinics",
  lede: "Falling, movement, and resting exercises, then apply them on a challenging route. Leave with a method that helps keep you accountable for the risk decisions you make.",
  benefits: [
    "Fall intentionally and measure the quality of the fall and belay.",
    "Understand how to make better risk decisions based on your experience.",
    "Redirect attention to commit fully.",
  ],
  upcomingLabel: "Upcoming",
  private: {
    title: "Private sessions, outdoors",
    text: "At your crag, up to 4 climbers. Travel and lodging extra.",
    cta: "Ask about a private session",
    service: "private-clinic",
  },
  host: {
    title: "Run a gym?",
    text: "Host a clinic for your members.",
    cta: "Host a clinic",
    service: "host-clinic",
  },
};

export const ONSIGHT = {
  place: "Onsight Rock Gym · Knoxville, TN",
  time: "10 AM – 3 PM",
  needs: "Need: 6 months climbing and a clean 5.9 in the gym.",
  registerUrl:
    "https://app.rockgympro.com/b/widget/?a=offering&offering_guid=f4df649c30224377a0a560627dfbe996&random=6ac7dd2061711&iframeid=&mode=p",
  cta: "Register at Onsight",
  help: "Opens Onsight’s registration page. Scroll down to the calendar, pick your date, then choose members or non-members.",
  dates: ["Sat, Jan 2", "Sun, Jan 3", "Sat, Jan 23", "Sun, Jan 24"],
};
