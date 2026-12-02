// Single program pages (/coaching-programs/[slug]). Sources: the content pack sections 6.2 to 6.4, rewritten with the
// client's own prices and positioning (Nov 30, 2026). Left out on purpose until Mike approves them: the pack's
// suggested prices, guarantees, founding-cohort and graduate rates, cohort dates, group chat and text access.
import { lindsey, programs, site, testimonials, type Program } from "@/content/home";

type Fact = { label: string; value: string };
type Step = { title: string; body: string };
type Quote = { quote: string; name: string; org: string };

export type ProgramPageData = {
  program: Program;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  image: { src: string; alt: string; width: number; height: number; position?: string };
  facts: Fact[];
  whoTitle: string;
  who: string[];
  /** The section that makes each page its own: a call's running order, deliverables, or the curriculum. */
  feature: { kind: "call" | "build" | "timeline"; title: string; intro: string; steps: Step[]; note?: string };
  commit?: { title: string; items: string[] };
  quote: Quote;
  faqs: { q: string; a: string }[];
  secondary: { label: string; href: string };
};

const bySlug = (slug: string) => {
  const p = programs.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown program ${slug}`);
  return p;
};
const story = (name: string): Quote => {
  const t = testimonials.more.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown testimonial ${name}`);
  return t;
};

export const programPages: Record<string, ProgramPageData> = {
  "group-coaching": {
    program: bySlug("group-coaching"),
    seoTitle: "Real Estate Group Coaching on Zoom | Mike Fiddler",
    seoDescription:
      "Weekly group coaching for real estate agents getting started or re-started: 5 to 10 agents on Zoom, scripts, techniques and a personal business plan. $149 a month.",
    h1: "Weekly coaching with agents who are working as hard as you",
    lead: "Group Coaching is 5 to 10 agents on Zoom every week for 45 to 60 minutes. You review your numbers, practise scripts, solve the deal that's stuck, and keep each other honest.",
    image: {
      src: "/images/group-coaching.webp",
      alt: "Mike Fiddler leading a small-group coaching session with real estate agents around a conference table",
      width: 1200,
      height: 896,
      position: "50% 35%",
    },
    facts: [
      { label: "Group size", value: "5 to 10 agents" },
      { label: "Every week", value: "45 to 60 minutes" },
      { label: "Where", value: "Live on Zoom" },
      { label: "Price", value: "$149 a month" },
    ],
    whoTitle: "For agents getting started or re-started",
    who: [
      "Newer agents who want a plan before bad habits set in",
      "Agents coming back to the business after time away",
      "Anyone who does better with a weekly check-in and a room that expects them to show up",
    ],
    feature: {
      kind: "call",
      title: "What happens on every call",
      intro: "The same four things, every week. That's what makes it work.",
      steps: [
        { title: "Review your numbers", body: "Where you stand against your plan this week, said out loud to the group." },
        { title: "Practise scripts", body: "The scripts top producers use right now, said out loud until they sound like you." },
        { title: "Solve the deal that's stuck", body: "Bring the listing, the buyer or the objection you can't crack. The group works it with Mike." },
        { title: "Keep each other honest", body: "You leave with a commitment for the week, and the group asks about it next time." },
      ],
    },
    quote: story("Chris Valianti"),
    faqs: [
      { q: "How many agents are in a group?", a: "5 to 10 agents, so everyone gets time on every call." },
      { q: "How long is each session?", a: "45 to 60 minutes, once a week, live on Zoom." },
      {
        q: "Is Group Coaching right for new agents?",
        a: "Yes. It's built for agents getting started or re-started. Mike started with less than 6 months in the business himself.",
      },
      { q: "How much does Group Coaching cost?", a: "$149 a month." },
      { q: "Can I move to One-on-One later?", a: "Yes. You can move to One-on-One Coaching at any time. Talk to Mike about it on your next call." },
    ],
    secondary: { label: "Compare programs", href: "/coaching-programs#compare" },
  },

  "one-on-one-coaching": {
    program: bySlug("one-on-one-coaching"),
    seoTitle: "One-on-One Real Estate Coaching with Mike Fiddler",
    seoDescription:
      "Private real estate coaching: weekly video calls with Mike, a 15-minute listing presentation, your 2027 business plan, a referral network and an accountability tracker. $479 a month.",
    h1: "One-on-one coaching for agents ready for their best year",
    lead: "Private coaching is you and Mike, every week. Together you build your 15-minute listing presentation, map your referral network, and track the numbers that predict your income.",
    image: {
      src: "/images/mike-office.webp",
      alt: "Mike Fiddler on a one-on-one coaching video call",
      width: 640,
      height: 322,
      position: "50% 40%",
    },
    facts: [
      { label: "Format", value: "Weekly video calls" },
      { label: "Schedule", value: "Fits your week" },
      { label: "Coach", value: "Mike, one-on-one" },
      { label: "Price", value: "$479 a month" },
    ],
    whoTitle: "For producing agents ready to scale",
    who: [
      "You're closing deals and want a bigger year without working every evening",
      "You want your listing presentation built around you, not a script off the internet",
      "You want someone who knows your numbers checking them every week",
    ],
    feature: {
      kind: "build",
      title: "What you build with Mike",
      intro: "Mike takes a small number of private clients, so each one gets his full attention. Here's what you walk away with.",
      steps: [
        { title: "A 15-minute listing presentation", body: "Built for you and rehearsed until it's yours. Mike's presentation has a 90% success rate." },
        { title: "Your business plan for 2027", body: "A personal plan with systems that actually help you close more business." },
        { title: "A referral network", body: "Plus a network that helps your listings sell faster." },
        { title: "Language for a full commission", body: "What to say so sellers see why you're worth it." },
        { title: "Mike's accountability tracker", body: "The weekly numbers that predict your income, checked on every call." },
        { title: "And much, much more", body: "Every week you bring the deal, the objection or the decision in front of you." },
      ],
    },
    quote: { quote: lindsey.quote, name: lindsey.name, org: lindsey.org },
    faqs: [
      {
        q: "What happens on a one-on-one call?",
        a: "You and Mike go over your numbers, work on whatever is in front of you that week, and build the pieces of your business: your listing presentation, your plan and your referral network.",
      },
      {
        q: "How is it different from Group Coaching?",
        a: "Every minute is about your business. Your listing presentation is built around you, and the call fits your schedule.",
      },
      { q: "How much does One-on-One Coaching cost?", a: "$479 a month." },
      { q: "Do I need to be in Connecticut?", a: "No. Calls are on video, and Mike coaches agents in several states." },
    ],
    secondary: { label: "Compare programs", href: "/coaching-programs#compare" },
  },

  "experience-the-difference": {
    program: bySlug("experience-the-difference"),
    seoTitle: "Experience the Difference: Real Estate Agent Training for Brokers | Mike Fiddler",
    seoDescription:
      "Nine live sessions that train your agents to find motivated sellers, turn leads into appointments and handle objections. For Broker/Owners. $749 or 3 monthly payments of $275.",
    h1: "Eight weeks to a listing business you can run on one page",
    lead: "Experience the Difference is eight one-hour weekly sessions plus a follow-up, in a group small enough that Mike knows every agent's numbers by week two.",
    image: {
      src: "/images/experience-the-difference.webp",
      alt: "Mike Fiddler leading an interactive real estate training workshop with a small group of agents",
      width: 1200,
      height: 896,
      position: "50% 35%",
    },
    facts: [
      { label: "Sessions", value: "9 in total" },
      { label: "Each session", value: "One hour, weekly" },
      { label: "Recorded", value: "Every session on Zoom" },
      { label: "Price", value: "$749, or 3 × $275" },
    ],
    whoTitle: "For Broker/Owners who'd like to get more of their agents trained",
    who: [
      "Offices where a few agents carry most of the listings",
      "Agents who closed fewer deals than they wanted this year",
      "Newer agents who need a plan and a lead system early",
    ],
    feature: {
      kind: "timeline",
      title: "What the nine sessions cover",
      intro: "Each step builds on the one before it, so agents leave with a working system, not a binder.",
      steps: [
        { title: "Weeks 1 to 2: Your plan", body: "Build a one-page business plan and work out how many real appointments the goal takes." },
        { title: "Weeks 3 to 4: Finding motivated sellers", body: "The CORE network, FSBOs, expireds and “hidden” listings." },
        {
          title: "Weeks 5 to 6: Leads to appointments",
          body: "Scripts for sellers and buyers, practised live, and the buyer broker agreement conversation.",
        },
        {
          title: "Weeks 7 to 8: Objections and motivation",
          body: "The top seller objections with role play, and a daily routine agents keep after the program ends.",
        },
        { title: "Follow-up session", body: "Review the numbers and set the next 90 days." },
      ],
    },
    commit: {
      title: "What each agent commits to",
      items: ["Attend every session live", "Complete the weekly tracker", "Practise scripts out loud between sessions"],
    },
    quote: story("Nick Christopher"),
    faqs: [
      {
        q: "Who is Experience the Difference for?",
        a: "Broker/Owners who'd like to get more of their agents trained, and agents who want a reset and a plan.",
      },
      { q: "How many sessions are there?", a: "Nine: eight one-hour weekly sessions plus a follow-up. Every session is recorded on Zoom." },
      { q: "How much does it cost?", a: "$749, or 3 monthly payments of $275." },
      { q: "When does the next class start?", a: "Classes are forming soon. Contact Mike for the next start date." },
    ],
    secondary: { label: "Book a free consult", href: site.consultUrl },
  },
};
