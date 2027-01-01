/**
 * FILL IN BEFORE LAUNCH, then have a lawyer review both pages.
 *
 * Anything still in [brackets] is not confirmed. The pages highlight it, and
 * both stay out of search engines until no brackets are left in this list.
 * Where a bracket holds a suggestion, such as [30 days], keep or change it and
 * remove the brackets.
 */
export const legal = {
  // Both pages
  launchDate: "01-01-2027",
  businessName: "AshwaCreations",
  businessAddress: "Bhiwadi, Rajasthan - India - 301019",

  // Privacy
  analytics: "Google Analytics",
  hostingProvider: "Vercel",
  emailProvider: "Zoho",
  transferSafeguards: "[Describe the safeguards for international transfers.]",
  keepEnquiries: "12 Months",
  keepLogs: "30 Days",
  answerWithin: "30 Days",
  privacyContact: "Lokesh Singh",

  // Terms
  invoicesDue: "15 Days",
  cancelNotice: "14 Days",
  portfolio: "We may show finished work in our portfolio, unless you ask us not to.",
  liabilityLimit: "the fees you paid for it",
};

export type LegalDetail = keyof typeof legal;

export const isUnconfirmed = (value: string) => value.startsWith("[");

export const legalReady = !Object.values(legal).some(isUnconfirmed);

/** Keeps unfinished legal pages out of search results. */
export const legalRobots = legalReady ? undefined : { index: false, follow: true };

export const legalPages = {
  "/privacy": {
    title: "Privacy Policy",
    tab: "Privacy Policy",
    intro:
      "What we collect when you visit this site or contact us, why we need it, and how to have it removed.",
  },
  "/terms": {
    title: "Terms",
    tab: "Terms",
    intro:
      "The basics of using this site and working with us. Your project will also have its own written agreement.",
  },
} as const;

export type LegalPath = keyof typeof legalPages;
