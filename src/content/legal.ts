import { site } from "@/content/home";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  effectiveDate: string;
  intro: string;
  otherPage: { label: string; href: string };
  sections: LegalSection[];
};

const EFFECTIVE_DATE = "December 9, 2026";
const LEGAL_ENTITY = "Mike Fiddler";
const MAILING_ADDRESS = site.location;
const GOVERNING_STATE = "Connecticut";

export const privacyPolicy: LegalDocument = {
  slug: "/privacy-policy",
  title: "Privacy Policy",
  seoTitle: "Privacy Policy | Mike Fiddler Training & Coaching",
  seoDescription:
    "How Mike Fiddler Training & Coaching collects, uses, shares, and protects your personal information when you visit mikefiddler.com or join our coaching programs.",
  effectiveDate: EFFECTIVE_DATE,
  intro: `This Privacy Policy explains how ${LEGAL_ENTITY} (doing business as Mike Fiddler Coaching) ("we," "us," or "our") collects, uses and shares personal information when you visit mikefiddler.com (the "Site"), book a call, attend a training, listen to our podcast, or join one of our coaching programs (together, the "Services").`,
  otherPage: { label: "Read Terms & Conditions", href: "/terms" },
  sections: [
    {
      id: "information-we-collect",
      title: "1. Information we collect",
      blocks: [
        { type: "h3", text: "Information you give us" },
        {
          type: "ul",
          items: [
            "Contact details: name, email address, phone number.",
            "Professional details: brokerage, market or city, years in real estate, goals, and anything else you share in a form, survey or call.",
            "Booking details: dates, times and notes you enter when you schedule a call through Calendly.",
            "Payment details: billing name and address. Card numbers are entered directly with our third-party payment processor. We do not see or store your full card number.",
            "Messages: anything you send us by email, text, social media or the contact form.",
          ],
        },
        { type: "h3", text: "Information collected automatically" },
        {
          type: "ul",
          items: [
            "Device and usage data: IP address, browser type, device type, pages viewed, links clicked, referring site, and time spent on the Site.",
            "Cookies, pixels and similar tools: see section 4.",
          ],
        },
        { type: "h3", text: "Information from others" },
        {
          type: "p",
          text: "If you respond to one of our ads or follow us on Facebook, Instagram, LinkedIn or YouTube, those platforms may share limited information with us, such as aggregated ad performance or the details you submit through a lead form on their platform.",
        },
      ],
    },
    {
      id: "how-we-use-information",
      title: "2. How we use your information",
      blocks: [
        {
          type: "ul",
          items: [
            "To schedule and run coaching sessions, trainings, group calls and the Friday virtual breakfast.",
            "To process payments and manage memberships.",
            "To answer questions and send service messages, such as booking confirmations and Zoom links.",
            "To send training content, podcast episodes and offers, if you have opted in (you can unsubscribe at any time).",
            "To measure and improve the Site and our ads.",
            "To protect the Site, prevent fraud, and meet legal obligations.",
          ],
        },
      ],
    },
    {
      id: "how-we-share-information",
      title: "3. How we share your information",
      blocks: [
        {
          type: "p",
          text: "We do not sell your personal information. We share it only with service providers who help us run the business, and only as much as they need. These include:",
        },
        {
          type: "ul",
          items: [
            "Calendly (scheduling) and Zoom (video sessions).",
            "Our third-party payment processor (payments).",
            "Our email service provider (email newsletters and updates).",
            "Our website host and analytics providers, such as Google Analytics.",
            "Advertising platforms, including Meta (Facebook and Instagram), LinkedIn and Google, for ad measurement and audiences (see section 4).",
          ],
        },
        {
          type: "p",
          text: "We may also share information if the law requires it, to protect our rights or someone's safety, or as part of a sale or transfer of the business.",
        },
      ],
    },
    {
      id: "cookies-analytics-advertising",
      title: "4. Cookies, analytics and advertising",
      blocks: [
        {
          type: "p",
          text: "The Site may use cookies and tracking tools, such as Google Analytics, the Meta Pixel and the LinkedIn Insight Tag. These tools tell us which pages people visit and whether our ads lead to sign-ups, and they let us show ads to people who have visited the Site. The platforms that run them may combine this data with what they already know about you under their own privacy policies.",
        },
        { type: "p", text: "You can control these tools by:" },
        {
          type: "ul",
          items: [
            "Blocking or deleting cookies in your browser settings.",
            "Installing the Google Analytics opt-out add-on (tools.google.com/dlpage/gaoptout).",
            "Adjusting your ad preferences in your Facebook, Instagram, LinkedIn and Google account settings.",
            "Using the Digital Advertising Alliance opt-out at optout.aboutads.info.",
          ],
        },
        {
          type: "p",
          text: 'Some browsers send a "Do Not Track" signal. There is no common standard for responding to it, so the Site does not change its behavior when it receives one. We do honor Global Privacy Control signals where state law requires it.',
        },
        {
          type: "p",
          text: "Videos embedded from YouTube may set their own cookies when you play them.",
        },
      ],
    },
    {
      id: "email-and-text-messages",
      title: "5. Email and text messages",
      blocks: [
        {
          type: "p",
          text: "If you give us your email address, we may send you training content, podcast updates and offers. Every marketing email has an unsubscribe link.",
        },
        {
          type: "p",
          text: "If you give us your mobile number and agree to receive texts, we may send appointment reminders and program updates. Message and data rates may apply. Reply STOP to opt out or HELP for help. Agreeing to texts is never a condition of buying anything. We do not share mobile numbers or text-messaging consent with third parties for their own marketing.",
        },
      ],
    },
    {
      id: "session-recordings",
      title: "6. Session recordings",
      blocks: [
        {
          type: "p",
          text: "Group coaching calls and trainings may be recorded so members can watch them later. We will tell you at the start of any recorded session. If you prefer not to appear, you can turn off your camera, change your display name, or use the chat instead. Recordings are shared only with members of that program and are not posted publicly without your permission.",
        },
      ],
    },
    {
      id: "data-retention",
      title: "7. How long we keep information",
      blocks: [
        {
          type: "p",
          text: "We keep personal information for as long as you are a member or subscriber, and afterward only as long as needed for tax, accounting and legal purposes or to resolve disputes. Session recordings are kept for 12 months.",
        },
      ],
    },
    {
      id: "data-security",
      title: "8. How we protect information",
      blocks: [
        {
          type: "p",
          text: "We use reputable service providers, secure (HTTPS) connections and limited access to protect your information. No website or online service is completely secure, so we cannot guarantee absolute security.",
        },
      ],
    },
    {
      id: "your-choices-and-rights",
      title: "9. Your choices and rights",
      blocks: [
        { type: "p", text: "You can ask us to:" },
        {
          type: "ul",
          items: [
            "Tell you what personal information we hold about you.",
            "Correct information that is wrong.",
            "Delete your information, unless we need to keep it for legal reasons.",
            "Stop using your information for targeted advertising.",
          ],
        },
        {
          type: "p",
          text: `Residents of some states, including California, Connecticut, Colorado, Virginia and others, have these rights under state law. We extend them to everyone. Email ${site.email} with your request. We may need to confirm your identity first, and we will respond within 45 days. We will not treat you differently for making a request.`,
        },
      ],
    },
    {
      id: "children",
      title: "10. Children",
      blocks: [
        {
          type: "p",
          text: "The Services are for real estate professionals and are not directed to anyone under 18. We do not knowingly collect information from children under 13. If you believe a child has given us information, contact us and we will delete it.",
        },
      ],
    },
    {
      id: "visitors-outside-us",
      title: "11. Visitors outside the United States",
      blocks: [
        {
          type: "p",
          text: "We are based in the United States and our service providers store data here. If you use the Site from another country, your information will be transferred to and processed in the United States.",
        },
      ],
    },
    {
      id: "links-to-other-sites",
      title: "12. Links to other sites",
      blocks: [
        {
          type: "p",
          text: "The Site links to other sites and platforms, such as YouTube, podcast apps and social networks. Their privacy practices are their own, and we encourage you to read their policies.",
        },
      ],
    },
    {
      id: "changes-to-policy",
      title: "13. Changes to this policy",
      blocks: [
        {
          type: "p",
          text: 'We may update this policy from time to time. When we do, we will change the "Last updated" date above. If the changes are significant, we will notify subscribers by email.',
        },
      ],
    },
    {
      id: "contact-us",
      title: "14. Contact us",
      blocks: [
        {
          type: "p",
          text: `${LEGAL_ENTITY} (doing business as Mike Fiddler Coaching) — ${MAILING_ADDRESS}`,
        },
        {
          type: "p",
          text: `Email: ${site.email} | Phone: ${site.phone}`,
        },
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  slug: "/terms",
  title: "Terms & Conditions",
  seoTitle: "Terms & Conditions | Mike Fiddler Training & Coaching",
  seoDescription:
    "Terms and conditions for using mikefiddler.com and joining Mike Fiddler Training & Coaching programs, group calls, and trainings.",
  effectiveDate: EFFECTIVE_DATE,
  intro: `These Terms & Conditions ("Terms") are an agreement between you and ${LEGAL_ENTITY} (doing business as Mike Fiddler Coaching) ("we," "us," or "our"). They apply when you use mikefiddler.com (the "Site") or buy or join any coaching program, training, group call, or other service we offer (the "Services"). By using the Site or the Services, you agree to these Terms. If you do not agree, please do not use them.`,
  otherPage: { label: "Read Privacy Policy", href: "/privacy-policy" },
  sections: [
    {
      id: "who-can-use",
      title: "1. Who can use the Services",
      blocks: [
        {
          type: "p",
          text: "You must be at least 18 years old and able to enter into a binding contract. The Services are designed for licensed real estate agents, brokers and people preparing to enter real estate.",
        },
      ],
    },
    {
      id: "the-services",
      title: "2. The Services",
      blocks: [
        {
          type: "p",
          text: "Our current programs, formats and prices are described on the Site. They include one-on-one coaching, group coaching held by Zoom, the Experience The Difference training program, weekly trainings, the free Friday virtual breakfast, and free videos and podcast episodes. We may change, add or discontinue programs at any time. Changes will not affect a program you have already paid for during the period you paid for.",
        },
      ],
    },
    {
      id: "booking-and-attendance",
      title: "3. Booking and attendance",
      blocks: [
        {
          type: "ul",
          items: [
            "Calls are scheduled through Calendly. You will receive a confirmation and video link by email.",
            "To reschedule a one-on-one session, please give at least 24 hours' notice. Sessions missed without notice may be counted as used.",
            "Group sessions run on a set schedule. Missed group sessions are not refunded or made up, but recordings may be available.",
            "Times are listed in Eastern Time unless stated otherwise.",
          ],
        },
      ],
    },
    {
      id: "payment-and-billing",
      title: "4. Payment and billing",
      blocks: [
        {
          type: "ul",
          items: [
            "Prices are in US dollars and are shown on the Site or in your enrollment confirmation.",
            "Payments are processed by our third-party payment processor. By giving us a payment method, you authorize us to charge it for the program you chose.",
            "Monthly plans (one-on-one coaching, group coaching, and the monthly payment option for Experience The Difference) renew automatically each month on the same date and are charged to your payment method until you cancel.",
            "If you choose the monthly payment option for a fixed-length program, you agree to pay every installment, even if you stop attending.",
            "If a payment fails, we may pause your access until it is resolved.",
            "We will give at least 30 days' notice before raising the price of an existing monthly plan.",
          ],
        },
      ],
    },
    {
      id: "cancellation-and-refunds",
      title: "5. Cancellation and refunds",
      blocks: [
        {
          type: "ul",
          items: [
            `Monthly coaching plans: cancel at any time by emailing ${site.email} at least 7 days before your next billing date. You keep access until the end of the month you paid for. We do not refund partial months.`,
            "Experience The Difference (paid in full): you may request a full refund within 7 days of purchase if you have attended no more than one session. After that, payments are non-refundable.",
            "Free sessions and events cost nothing and require no cancellation.",
          ],
        },
      ],
    },
    {
      id: "no-guarantee-of-results",
      title: "6. No guarantee of results",
      blocks: [
        {
          type: "p",
          text: "Coaching is education and accountability. Your results depend on your own effort, market conditions, your brokerage, and many factors outside our control. We do not promise or guarantee any specific number of listings, closings, commissions or income. Any results, testimonials or examples shared on the Site, in ads, on the podcast or in sessions are individual experiences and are not typical or guaranteed outcomes.",
        },
      ],
    },
    {
      id: "not-legal-tax-financial-advice",
      title: "7. Not legal, tax or financial advice",
      blocks: [
        {
          type: "p",
          text: "The Services provide general business and sales coaching. They are not legal, tax, accounting, financial or brokerage advice. You are responsible for following the real estate license laws of your state, the rules of your brokerage and MLS, fair housing laws, and any rules on advertising, calling, texting or emailing prospects. Check with your broker or a qualified professional before acting on anything specific to your situation.",
        },
      ],
    },
    {
      id: "conduct-in-group-sessions",
      title: "8. Conduct in group sessions",
      blocks: [
        { type: "p", text: "Group sessions work because members share openly. By joining, you agree to:" },
        {
          type: "ul",
          items: [
            "Treat other members and coaches with respect. Harassment, discrimination and abusive language are not allowed.",
            "Keep what other members share in confidence and not repeat it outside the group.",
            "Not record, screenshot or share sessions or other members' information without permission.",
            "Not use the group to sell, recruit for another brokerage or company, or send unsolicited offers to other members.",
          ],
        },
        {
          type: "p",
          text: "We may remove anyone who breaks these rules from a session or program. If we remove you for a serious or repeated breach, no refund is owed.",
        },
      ],
    },
    {
      id: "recordings",
      title: "9. Recordings",
      blocks: [
        {
          type: "p",
          text: "We may record group sessions and trainings and make them available to members. By attending a recorded session, you agree that your name, image, voice and comments may appear in the recording for that use. You can keep your camera off or use the chat if you prefer. We will ask your permission before using any recording publicly, such as on YouTube or the podcast.",
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "10. Intellectual property",
      blocks: [
        {
          type: "p",
          text: "All content on the Site and in the Services, including videos, scripts, worksheets, templates, slides, recordings, podcast episodes, logos and the Mike Fiddler name, belongs to us or our licensors. We give you a personal, non-transferable right to use program materials for your own real estate business while you are a member. You may not copy, resell, share your login, post, or teach the materials to others without our written permission.",
        },
      ],
    },
    {
      id: "testimonials",
      title: "11. Testimonials and content you share",
      blocks: [
        {
          type: "p",
          text: "If you send us feedback or a testimonial, you allow us to use it, along with your first name, last initial, market and photo, in marketing, unless you tell us not to. Testimonials will reflect your honest experience, and we will not edit them in a way that changes their meaning. You can ask us to remove your testimonial at any time.",
        },
      ],
    },
    {
      id: "guest-appearances",
      title: "12. Guest appearances",
      blocks: [
        {
          type: "p",
          text: "If you appear as a guest on the podcast or a video, you agree that we may record, edit, publish and promote the episode on any platform, and use your name, likeness and bio to promote it. Any separate guest agreement will control if it conflicts with this section.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "13. Third-party services and links",
      blocks: [
        {
          type: "p",
          text: "The Services rely on third-party tools such as Zoom, Calendly and our third-party payment processor, and the Site links to other sites. We are not responsible for their availability, content or practices. Your use of them is governed by their own terms.",
        },
      ],
    },
    {
      id: "disclaimers",
      title: "14. Disclaimers",
      blocks: [
        {
          type: "p",
          text: 'The Site and Services are provided "as is" and "as available." To the fullest extent the law allows, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We do not promise the Site will be uninterrupted or error-free.',
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: "15. Limitation of liability",
      blocks: [
        {
          type: "p",
          text: "To the fullest extent the law allows, we will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits, commissions, income or data, arising from your use of the Site or Services. Our total liability for any claim relating to the Site or Services will not exceed the amount you paid us in the three months before the claim arose.",
        },
      ],
    },
    {
      id: "indemnification",
      title: "16. Indemnification",
      blocks: [
        {
          type: "p",
          text: "You agree to defend and hold us harmless from claims, losses and costs (including reasonable attorneys' fees) arising from your breach of these Terms, your misuse of the Services, or your real estate business activities.",
        },
      ],
    },
    {
      id: "ending-these-terms",
      title: "17. Ending these Terms",
      blocks: [
        {
          type: "p",
          text: "You may stop using the Services at any time, subject to section 5. We may suspend or end your access if you break these Terms or fail to pay. Sections 6, 7 and 10 through 19 continue after your access ends.",
        },
      ],
    },
    {
      id: "governing-law-and-disputes",
      title: "18. Governing law and disputes",
      blocks: [
        {
          type: "p",
          text: `These Terms are governed by the laws of the State of ${GOVERNING_STATE}, without regard to its conflict-of-law rules. Before filing any claim, you agree to contact us at ${site.email} and try to resolve it informally for at least 30 days. If it is not resolved, the claim will be brought only in the state or federal courts located in ${GOVERNING_STATE}, except that either party may bring a qualifying claim in small claims court.`,
        },
      ],
    },
    {
      id: "general",
      title: "19. General",
      blocks: [
        {
          type: "ul",
          items: [
            "If any part of these Terms is found unenforceable, the rest stays in effect.",
            "Our failure to enforce a term is not a waiver of it.",
            "You may not transfer these Terms to anyone else. We may transfer them as part of a sale or reorganization of the business.",
            "These Terms, the Privacy Policy and any enrollment confirmation are the entire agreement between us about the Services.",
          ],
        },
      ],
    },
    {
      id: "changes-to-terms",
      title: "20. Changes to these Terms",
      blocks: [
        {
          type: "p",
          text: 'We may update these Terms from time to time and will post the new version with a new "Last updated" date. If the changes are significant, we will notify active members by email at least 14 days before they take effect. Continuing to use the Services after that means you accept the updated Terms.',
        },
      ],
    },
    {
      id: "contact-us",
      title: "21. Contact us",
      blocks: [
        {
          type: "p",
          text: `${LEGAL_ENTITY} (doing business as Mike Fiddler Coaching) — ${MAILING_ADDRESS}`,
        },
        {
          type: "p",
          text: `Email: ${site.email} | Phone: ${site.phone}`,
        },
      ],
    },
  ],
};
