import type { Metadata } from "next";
import { Bullets, Detail, Email, LegalDocument, type LegalSection } from "@/components/legal/legal-document";
import { legalPages, legalRobots } from "@/lib/legal";
import { site } from "@/lib/site";

const { title, intro } = legalPages["/terms"];

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: "/terms" },
  robots: legalRobots,
  openGraph: {
    title,
    description: intro,
    url: "/terms",
    siteName: site.name,
    type: "website",
    images: "/opengraph-image.jpg",
  },
};

const sections: LegalSection[] = [
  {
    id: "about-these-terms",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms cover your use of this website and the basics of working with
          AshwaCreations. “We” means <Detail name="businessName" />,{" "}
          <Detail name="businessAddress" />.
        </p>
        <p>
          Each project also has its own written proposal or agreement. If the two say
          different things, the signed agreement applies.
        </p>
      </>
    ),
  },
  {
    id: "using-this-website",
    title: "Using this website",
    body: (
      <>
        <p>
          You’re welcome to browse and share this site. Please don’t try to break it,
          get into parts that aren’t public, or use it to send spam.
        </p>
        <p>
          What you read here is general information. It isn’t advice about your
          specific business.
        </p>
      </>
    ),
  },
  {
    id: "calls-and-proposals",
    title: "Free calls and proposals",
    body: (
      <p>
        The 30-minute call is free, and neither of us has to go further. Work starts
        when you accept a written proposal that sets out the scope, timeline and
        price.
      </p>
    ),
  },
  {
    id: "what-we-need",
    title: "What we need from you",
    body: (
      <>
        <p>To keep to the timeline, we need:</p>
        <Bullets
          items={[
            "Access to the tools and accounts the work depends on",
            "Content, examples and answers when we ask for them",
            "One person who can approve the work",
          ]}
        />
        <p>
          If these arrive late, the delivery date may move, and we’ll tell you when it
          does. Only share accounts and information you have the right to share.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    title: "Fees and payment",
    body: (
      <>
        <p>
          Your proposal sets out the price, currency and payment dates. Taxes are
          added where they apply. Invoices are due within{" "}
          <Detail name="invoicesDue" />. If one is overdue, we may pause work after
          letting you know.
        </p>
        <p>
          Hosting, WhatsApp message charges and software subscriptions are paid by
          you, unless the proposal says otherwise.
        </p>
      </>
    ),
  },
  {
    id: "cancellation",
    title: "Changes and cancellation",
    body: (
      <>
        <p>
          If you need something outside the agreed scope, we’ll give you a price in
          writing before we start on it.
        </p>
        <p>
          Either of us can end a project with <Detail name="cancelNotice" /> written
          notice. You pay for the work done up to that date, and we hand over
          everything you’ve paid for.
        </p>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Who owns the work",
    body: (
      <>
        <p>
          Once the project is complete and paid for, you own 100% of the source code
          and project assets we made for you. Open-source and third-party parts keep
          their own licences.
        </p>
        <p>
          Our ready-made products, such as the Real Estate Enquiry Bot, stay ours. You
          use them under their own agreement.
        </p>
        <p>
          <Detail name="portfolio" />
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Support after launch",
    body: (
      <>
        <p>
          Some projects include a free support period for bug fixes and small
          adjustments:
        </p>
        <Bullets
          items={[
            "MVP: 15 days",
            "Full product build: 1 month",
            "Automations and custom solutions: as set out in your proposal",
          ]}
        />
        <p>After that, you can choose an ongoing support plan.</p>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: (
      <p>
        We keep your business information private and use it only for your project.
        We’re happy to sign an NDA before you share the details.
      </p>
    ),
  },
  {
    id: "other-services",
    title: "Services we don’t control",
    body: (
      <>
        <p>
          Automations rely on services such as WhatsApp and Google Sheets. These can
          change or go down, and we aren’t responsible when that happens.
        </p>
        <p>
          You’re responsible for having permission to message your customers, and for
          following the rules of the services you use.
        </p>
      </>
    ),
  },
  {
    id: "our-responsibility",
    title: "Our responsibility to you",
    body: (
      <>
        <p>
          We’ll do the work with reasonable care and skill. We can’t promise a
          particular business result.
        </p>
        <p>
          As far as the law allows, we aren’t responsible for lost profits or indirect
          losses, and our total liability for a project is limited to{" "}
          <Detail name="liabilityLimit" />. Nothing here limits liability that can’t
          legally be limited.
        </p>
      </>
    ),
  },
  {
    id: "terms-contact",
    title: "Law, changes and contact",
    body: (
      <>
        <p>
          If we change these terms, we’ll update the date at the top. Changes don’t
          affect an agreement you’ve already signed.
        </p>
        <p>
          Questions: <Email />.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      summary={[
        "The first call is free. Nobody is committed until you accept a written proposal.",
        "You own the source code and project assets once the project is complete and paid for.",
        "MVPs and full product builds include free support after launch.",
        "If your signed agreement says something different, the agreement applies.",
      ]}
      sections={sections}
      other="/privacy"
    />
  );
}
