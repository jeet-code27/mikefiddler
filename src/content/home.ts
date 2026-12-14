// Homepage content. Sources:
// - "Mike Fiddler Website Content, Offers and SEO Pack" (Biz Box Story, Nov 25, 2026)
// - Client cleanup notes (Nov 2026): ETD title, discipline message, $479 / $149 pricing, 2026/2027 dates
// - Client edits (Nov 30, 2026): skills wording, program order, One-on-One most popular, ETD for brokers, $749 or 3 x $275
// - Testimonials and video titles verified against mikefiddler.com on Nov 26, 2026
// Keep every price and number here so a change happens in one place.

export const site = {
  name: "Mike Fiddler Training & Coaching",
  phone: "(860) 638-9816",
  phoneHref: "tel:+18606389816",
  email: "mike@mikefiddler.com",
  url: "https://www.mikefiddler.com",
  location: "Middletown, Connecticut",
  consultUrl: "https://calendly.com/mikefiddlercoaching/one-on-one-coaching",
  year: 2026,
};

// `lead` is shown as-is before the counting number; `to` animates up from 0.
export const proof = [
  { lead: "19 to ", to: 92, suffix: "", label: "closings in two years", who: "Frank Mellace, Century 21 Rauh & Johns" },
  { lead: "", to: 4, suffix: "x", label: "business growth", who: "Chris Valianti, RE/MAX Preferred, NJ" },
  { lead: "$", to: 15, suffix: "M", label: "closed volume in 2014", who: "Nick Christopher, Century 21 Rauh & Johns, NJ" },
  { lead: "", to: 86, suffix: "+", label: "free training videos", who: "From the Friday call and coaching sessions" },
];

export const disciplineSteps = [
  "A one-page plan",
  "Real appointments, every week",
  "Scripts said out loud",
  "A weekly check-in",
  "The top of your office",
];

export const learn = [
  {
    title: "Leads you don't pay for",
    body: "Build a referral base from the people you already know, plus a system for FSBOs and expired listings. My students learn how to add an extra two leads a week without a portal bill.",
  },
  {
    title: "A 15-minute listing presentation with a 90% success rate",
    body: "A presentation that answers the seller's real question: why you? Spoiler: it isn't your years of experience.",
  },
  {
    title: "A business plan based on systems, not hope",
    body: "Most agents \"hope\" their plan works. Mike will build a personal business plan with you that includes systems that actually help you close more business.",
  },
];

// Lindsey's words are from the doc Mike sent on Dec 1, 2026 (lindsey.docx). Keep them verbatim.
export const lindsey = {
  name: "Lindsey S Emanuel",
  org: "Lindsey Sarah Group",
  // The first three lines of her doc: two for the quote, the third leads to the full story.
  quote:
    "In February of 2020 I was a part time real estate agent, a part time waitress, a single mom with 2 daughters, and made roughly $30,000 a year. I had never heard of Mike Fiddler. This year, I’ll make almost $300,000 as a full time real estate agent.",
  teaser: "Learn how finding Mike Fiddler online, interviewing him, and hiring him changed my life.",
  story: [
    "Hiring Mike Fiddler was the best thing I could have done for my real estate business. Looking back at it now, I can also say it was the best thing I could have done for my daughters and myself. Of course I can also say it made me very nervous. Let me explain.",
    "One of the first things Mike and I worked on was my business plan. It included some simple, yet powerful systems to help me grow…and quickly. We also worked on building networks to help me find people who needed my services. Once I could see the results, I became a little less nervous.",
    "One of my goals was to build a home for me and my daughters. We closed and moved in this year! As the market becomes tougher, my business keeps growing.",
    "If you’re serious about growing your business so you can enjoy your life, contact Mike today. Don’t wait. Set up an interview and hear what he can do for you. Mike is not the guy to just tell you that what you’re doing is fine (even though you know it’s not). He’s the guy who will build a plan with you to help you reach your true goals. He’s the guy who will challenge you to be the best you can be. He’s the guy with a plan to help you raise your standards.",
  ],
};

export const testimonials = {
  more: [
    {
      quote:
        "I went from closing 19 deals to 44 the next year to 92 the year after and have been averaging about 80 closings a year since.",
      name: "Frank Mellace",
      org: "REALTOR, Century 21 Rauh & Johns",
    },
    {
      quote: "Mike has helped me increase my real estate business 4 fold in the past few years.",
      name: "Chris Valianti",
      org: "RE/MAX Preferred, NJ",
    },
    {
      quote:
        "From the time I met Mike as a brand new agent in 2008 until closing 15 Million in 2014, he's always been there to help.",
      name: "Nick Christopher",
      org: "REALTOR, Century 21 Rauh & Johns, NJ",
    },
    {
      quote:
        "A few years ago I shared a very personal goal with my Coach, Mike Fiddler, and I am thrilled to announce I hit it.",
      name: "Lee Gosney",
      org: "Hit her goal and retired",
    },
    {
      quote: "Mike Fiddler has been guiding me since 2006 and my business has flourished.",
      name: "Ray Malcolm",
      org: "Cornerstone Homes Plus",
    },
  ],
};

export type Program = {
  /** Path segment under /coaching-programs/. */
  slug: string;
  name: string;
  detail: string;
  /** Who the program is for, shown above the detail line. */
  audience?: string;
  /** Short status line, e.g. "Classes forming soon". */
  status?: string;
  price: string;
  priceNote?: string;
  bestFor: string;
  points: string[];
  cta: string;
  href: string;
  highlight?: boolean;
  badge?: string;
};

// Order and "Most popular" set by the client (Nov 30, 2026): Group left, One-on-One in the middle.
export const programs: Program[] = [
  {
    slug: "group-coaching",
    name: "Group Coaching",
    detail: "5 to 10 agents, for agents getting started or re-started. Weekly on Zoom for 45 to 60 minutes",
    price: "$149",
    priceNote: "a month",
    bestFor: "Agents who want weekly accountability",
    points: [
      "Scripts and techniques top producers use right now",
      "Your personal business plan",
      "Mike's accountability tracker",
    ],
    cta: "Book a free consult",
    href: site.consultUrl,
  },
  {
    slug: "one-on-one-coaching",
    name: "One-on-One Coaching",
    detail: "Weekly video calls that fit your schedule",
    price: "$479",
    priceNote: "a month",
    bestFor: "Producing agents ready to scale",
    highlight: true,
    badge: "Most popular",
    points: [
      "Mike's 15-minute listing presentation, built for you",
      "Language that shows you're worth a full commission",
      "A referral network and a network that sells your listings faster",
      "Mike's accountability tracker",
      "Your personal business plan for 2027",
      "And much, much more",
    ],
    cta: "Book a free consult",
    href: site.consultUrl,
  },
  {
    slug: "experience-the-difference",
    name: "Experience the Difference",
    audience: "For Broker/Owners who'd like to get more of their agents trained",
    detail: "9 sessions: eight one-hour weekly sessions plus a follow-up",
    status: "Classes forming soon",
    price: "$749",
    priceNote: "or 3 monthly payments of $275",
    bestFor: "Brokers who want their agents trained",
    points: [
      "Find sellers who want to list with you and price their home to sell",
      "Turn leads into appointments that end in more closings",
      "Know what to say, how to say it, and how to handle any objection",
      "Every session recorded on Zoom",
    ],
    cta: "Contact Mike for details",
    href: `mailto:${site.email}?subject=${encodeURIComponent("Experience the Difference classes")}`,
  },
];

export const videos = {
  discipline: { id: "12E5N0yYIyE", title: "Discipline" },
  // Mike's new intro video (Dec 2026), hosted on Cloudinary. Plays on the home and Why Mike heroes.
  // It replaced the old "Best Kept Secret in Real Estate" YouTube video (sJbkT-c5fno).
  hero: {
    src: "https://res.cloudinary.com/qwu7r26p/video/upload/v1796446771/hero-section.mp4",
    poster: "/images/hero-video-poster.webp",
    title: "A message from Mike Fiddler",
  },
  // Lindsey’s video testimonial (Dec 2026), a vertical 9:16 reel on Cloudinary. Shown with her written story.
  lindsey: {
    src: "https://res.cloudinary.com/qwu7r26p/video/upload/v1796732748/Mike_testimonial_ad_reel.mp4",
    poster: "/images/lindsey-video-poster.webp",
    title: "Lindsey S Emanuel on coaching with Mike Fiddler",
  },
  harper: [
    { id: "nHLkIEqwbUc", part: 1 },
    { id: "TW-5sOpxEhA", part: 2 },
    { id: "rc7ZDcZdsSU", part: 3 },
    { id: "DNIuGTkjJQQ", part: 4 },
    { id: "ULSeX3qzuxo", part: 5 },
  ],
  training: [
    { id: "lxDmVgXN9vs", title: "Prospecting with a Purpose" },
    { id: "4hqm6MRmVAU", title: "How to Host Your Appreciation Party to Increase Referrals" },
    { id: "gVwGumVTJg0", title: "How to Use a Buyer Broker Agreement to Increase Your Business" },
    { id: "IhGABUsC2QI", title: "Make These 3 Changes and Start Making More Money" },
    { id: "hBzMCWEsVvg", title: "3 Tips to Stay Ahead of a Shifting Market" },
    { id: "tYrOk4H4rOg", title: "3 Tips to Use and Overcome Failures" },
  ],
};

export const faqs = [
  {
    q: "What does a real estate coach do?",
    a: "A real estate coach helps agents set a business plan, practise scripts and listing presentations, and stay accountable each week so they book more appointments and close more deals.",
  },
  {
    q: "How much does coaching with Mike Fiddler cost?",
    a: "Group coaching is $149 a month and one-on-one coaching is $479 a month. Experience the Difference is $749 for all 9 sessions, or 3 monthly payments of $275.",
  },
  {
    q: "Can I get listings without buying leads?",
    a: "Yes. Most of Mike's students build listings from their sphere, referrals, FSBOs and expired listings, using scripts and a daily plan rather than paid lead portals.",
  },
  {
    q: "Is the Friday call really free?",
    a: "Yes. It runs every Friday at 9 AM Eastern on Zoom, and there is no sales pitch. Bring a question about your business.",
  },
  {
    q: "Do I need to be in Connecticut?",
    a: "No. All coaching runs on Zoom, and Mike coaches agents in several states, from New Jersey to Washington.",
  },
];

// /coaching-programs. Rows follow the program order above (Group, One-on-One, ETD). Prices are the client's (Nov 30, 2026),
// not the content pack's suggested ladder, which Mike has not approved.
export const compareRows: { label: string; values: [string, string, string] }[] = [
  {
    label: "Best for",
    values: ["Agents getting started or re-started", "Producing agents ready to scale", "Broker/Owners who want more of their agents trained"],
  },
  { label: "Format", values: ["5 to 10 agents, weekly on Zoom", "Weekly one-on-one video calls", "9 sessions: eight weekly plus a follow-up"] },
  { label: "Session length", values: ["45 to 60 minutes", "Fits your schedule", "One hour each"] },
  {
    label: "Includes",
    values: [
      "Scripts and techniques, your personal business plan, accountability tracker",
      "15-minute listing presentation, referral network, 2027 business plan, accountability tracker",
      "Motivated sellers, lead-to-appointment, objections, recorded sessions",
    ],
  },
  { label: "Price", values: ["$149 a month", "$479 a month", "$749, or 3 monthly payments of $275"] },
];

export const fitGuide = [
  {
    who: "You're new, or starting over",
    pick: "Group Coaching",
    why: "A weekly room of 5 to 10 agents, a plan, and someone checking your numbers. The lowest price to get started.",
  },
  {
    who: "You're producing and want to scale",
    pick: "One-on-One Coaching",
    why: "Mike builds your listing presentation and your 2027 business plan with you, on calls that fit your week.",
  },
  {
    who: "You run an office",
    pick: "Experience the Difference",
    why: "Nine sessions that train your agents in the same systems, so more of your team lists and closes.",
  },
];

export const programFaqs = [
  {
    q: "How much does a real estate coach cost?",
    a: "With Mike, group coaching is $149 a month, one-on-one coaching is $479 a month, and Experience the Difference is $749, or 3 monthly payments of $275. Every price is on this page.",
  },
  {
    q: "Is real estate coaching worth it?",
    a: "It's worth it if you'll do the work. Coaching gives you a plan, scripts and someone checking your numbers each week, which is usually what separates agents who stall from agents who grow.",
  },
  {
    q: "Can new agents join?",
    a: "Yes. Group Coaching is built for agents getting started or re-started. Mike started with less than 6 months in the business himself.",
  },
  {
    q: "Do I need to be in Connecticut?",
    a: "No. All coaching runs on Zoom, and Mike coaches agents in several states.",
  },
  {
    q: "Which program should I pick?",
    a: "Book a free 30-minute consult. Mike will ask about your last 12 months and your goal, and tell you honestly which program makes sense, or whether you need one at all.",
  },
];
