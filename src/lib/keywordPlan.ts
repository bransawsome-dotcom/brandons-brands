// Monthly keyword plan from the competitor keyword research (the "Competitor Keyword Research" doc).
// The Monday blog draft for a week listed here targets that week's keyword; other weeks use the normal theme rotation.
// The monthly keyword task adds the next month's weeks here. weekOf = the Monday the draft is written (YYYY-MM-DD).

export type KeywordWeek = {
  weekOf: string;
  keyword: string; // main search phrase to rank for
  topic: string; // what the post is about
  link: string; // the site page the post should send readers to
};

export const keywordPlan: KeywordWeek[] = [
  {
    weekOf: "2026-10-12",
    keyword: "windup watch fair 2026",
    topic: "Windup Watch Fair NYC, Oct 16–18, 2026 at Center415: what it is, which microbrands to see, tips for visiting (free entry), and why it's the best microbrand show for New Jersey and New York collectors",
    link: "/events",
  },
  {
    weekOf: "2026-10-19",
    keyword: "inexpensive mechanical watches",
    topic: "Why your first mechanical watch can cost under $500: what you get from an affordable automatic, and a few standout picks",
    link: "/learn/affordable-mechanical-watches",
  },
  {
    weekOf: "2026-10-26",
    keyword: "how much is my watch worth",
    topic: "How much is my watch worth? The things that set a watch's resale value (model, condition, box and papers, service history, market demand) and how to track it",
    link: "/watch-value-tracker",
  },
  {
    weekOf: "2026-11-02",
    keyword: "seiko turtle",
    topic: "The Seiko Turtle: the history of the cushion-case diver and how to choose between today's versions",
    link: "/learn/affordable-mechanical-watches",
  },
  {
    weekOf: "2026-11-09",
    keyword: "best watches under 200",
    topic: "Watch gifts under $200: fun, tough, easy-to-love watches that make great stocking stuffers, and how to pick one for someone else",
    link: "/learn/best-watches-by-budget",
  },
  {
    weekOf: "2026-11-16",
    keyword: "watch gift ideas",
    topic: "Holiday watch gift ideas at every budget: how to find out their style and size quietly, safe choices, engraving, and ordering in time for the holidays",
    link: "/learn/buying-a-watch-as-a-gift",
  },
  {
    weekOf: "2026-11-23",
    keyword: "best watches under 1000",
    topic: "Microbrand watches as gifts: why a small independent maker's diver, GMT or field watch under $1,000 is a thoughtful present, and why to order early (small batches sell out)",
    link: "/learn/best-microbrand-watches-under-1000",
  },
  {
    weekOf: "2026-11-30",
    keyword: "how to buy a pre-owned watch",
    topic: "Shopping pre-owned this holiday season: how to buy a pre-owned watch safely (seller reputation, box and papers, service history, condition, returns)",
    link: "/learn/buying-pre-owned-watches-safely",
  },
  {
    weekOf: "2026-12-07",
    keyword: "watch gift ideas",
    topic: "Watch gift ideas by personality: what to give the diver fan, the dress-watch fan, the traveler and the first-time watch wearer, and how to find out their size quietly",
    link: "/learn/buying-a-watch-as-a-gift",
  },
  {
    weekOf: "2026-12-14",
    keyword: "last minute watch gifts",
    topic: "Last-minute watch gifts that still arrive in time: checking shipping cutoffs, buying in person at a local jeweler or authorized dealer, in-store pickup, and the printed-photo-in-a-card trick",
    link: "/learn/buying-a-watch-as-a-gift",
  },
  {
    weekOf: "2026-12-21",
    keyword: "gifts for watch lovers",
    topic: "Stocking stuffers for watch lovers who already have a collection: a new strap (and how to find their lug width), a spring bar tool, a watch roll or box, a winder, or tickets to a watch fair",
    link: "/learn/watch-straps-and-bracelets-explained",
  },
  {
    weekOf: "2026-12-28",
    keyword: "how to set an automatic watch",
    topic: "Got a new watch for the holidays? How to set and wind an automatic, set the date safely, get the bracelet sized, keep the box and papers, and add it to your free collection tracker",
    link: "/learn/how-to-set-and-wind-your-watch",
  },
  {
    weekOf: "2027-01-04",
    keyword: "how to start a watch collection",
    topic: "New year, new collection: how to start a watch collection (or give yours a direction) with simple goals for 2027, the three-watch collection, saving for one great piece, and tracking what you own",
    link: "/learn/how-to-start-a-watch-collection",
  },
  {
    weekOf: "2027-01-11",
    keyword: "how to care for your watch",
    topic: "Caring for a new watch: everyday habits that keep it looking good (water resistance, magnets, knocks), cleaning a bracelet, storage, and when a mechanical watch needs servicing",
    link: "/learn/how-to-care-for-your-watch",
  },
  {
    weekOf: "2027-01-18",
    keyword: "watches and wonders 2027",
    topic: "Watches and Wonders 2027 (April 5–11, Geneva): what the fair is, the public weekend April 9–11, the brands joining for the first time, and how to follow the new releases from home",
    link: "/learn/watches-and-wonders-2027",
  },
  {
    weekOf: "2027-01-25",
    keyword: "best watch brands",
    topic: "The best watch brands at every price, including the microbrands big lists skip: how to find a brand that fits your budget and style",
    link: "/learn/best-watches-by-budget",
  },
];

// The plan entry for the week containing this date, if any.
export function keywordForDate(d = new Date()): KeywordWeek | null {
  const day = 24 * 3600 * 1000;
  return (
    keywordPlan.find((k) => {
      const start = Date.parse(`${k.weekOf}T00:00:00-05:00`);
      return d.getTime() >= start - day && d.getTime() < start + 6 * day;
    }) ?? null
  );
}
