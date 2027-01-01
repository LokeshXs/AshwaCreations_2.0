import type { Metadata } from "next";
import { Bullets, Detail, Email, LegalDocument, type LegalSection } from "@/components/legal/legal-document";
import { legalPages, legalRobots } from "@/lib/legal";
import { site } from "@/lib/site";

const { title, intro } = legalPages["/privacy"];

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: "/privacy" },
  robots: legalRobots,
  openGraph: {
    title,
    description: intro,
    url: "/privacy",
    siteName: site.name,
    type: "website",
    images: "/opengraph-image.jpg",
  },
};

const collected = [
  {
    when: "Book a call",
    what: "Your name, email, chosen time and anything you add to the booking form",
    why: "Hold the call and prepare for it",
  },
  {
    when: "Email us",
    what: "Your name, email address and what you send us",
    why: "Reply, and keep track of what we agreed",
  },
  {
    when: "Visit this site",
    what: "IP address, browser type and pages requested, in our hosting logs",
    why: "Keep the site running and secure",
  },
  {
    when: "Become a client",
    what: "Billing details, project files and the account access you give us",
    why: "Do the work, invoice you and meet tax rules",
  },
];

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          AshwaCreations is an automation and software studio based in India. In
          this policy, “we” means <Detail name="businessName" />,{" "}
          <Detail name="businessAddress" />.
        </p>
        <p>
          This policy covers this website and the emails and calls you have with us. If we build or run an automation for your business, the agreement we
          sign with you covers the customer information it handles.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <Collected />
        <p>
          We don’t ask for sensitive information, such as health details or
          identity documents. Please don’t send it to us.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: (
      <>
        <p>
          This site doesn’t use advertising cookies. <Detail name="analytics" /> If
          we add a tool that needs your consent, we’ll ask before it runs.
        </p>
        <p>
          Cal.com may set its own cookies when you use it. Its own policy covers
          that.
        </p>
      </>
    ),
  },
  {
    id: "why-we-can-use-it",
    title: "Why we can use it",
    body: (
      <>
        <p>
          We use your information because you asked us to, for example to reply or
          book a call; because we need it to carry out a contract with you; because
          the law requires it, as with tax records; or because we have a fair
          business reason, such as keeping the site secure.
        </p>
        <p>Where we rely on your consent, you can withdraw it at any time.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We don’t sell your information. We share it only with the services and
          people that help us work:
        </p>
        <Bullets
          items={[
            "Cal.com, for booking calls",
            <><Detail name="hostingProvider" />, for running this website</>,
            <><Detail name="emailProvider" />, for email</>,
            "Accountants, advisers or authorities, when the work or the law requires it",
          ]}
        />
        <p>
          Some of these companies store information outside your country.{" "}
          <Detail name="transferSafeguards" />
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <Bullets
        items={[
          <>Enquiries that don’t become projects: <Detail name="keepEnquiries" /> after our last message</>,
          "Client records: for the length of the project, then as long as tax and accounting law requires",
          <>Hosting logs: <Detail name="keepLogs" /></>,
        ]}
      />
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You can ask us to:</p>
        <Bullets
          items={[
            "Show you the information we hold about you",
            "Correct anything that’s wrong",
            "Delete it, or stop using it",
            "Send you a copy in a common file format",
          ]}
        />
        <p>
          Email <Email /> and we’ll answer within <Detail name="answerWithin" />. We
          may need to check that it’s you first.
        </p>
        <p>You can also complain to the data protection authority where you live.</p>
      </>
    ),
  },
  {
    id: "keeping-it-safe",
    title: "Keeping it safe",
    body: (
      <p>
        Only the people who need your information can see it. No system is completely
        secure, so if a breach affects you, we’ll tell you and the relevant authority
        as the law requires.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This site is for businesses. We don’t knowingly collect information from
        anyone under&nbsp;18.
      </p>
    ),
  },
  {
    id: "privacy-contact",
    title: "Changes and contact",
    body: (
      <>
        <p>
          If we change this policy, we’ll update the date at the top. If the change
          is a big one, we’ll tell current clients directly.
        </p>
        <p>
          Questions or requests: <Email />.{" "}
          <Detail name="privacyContact" />
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      summary={[
        "We collect what you give us when you book a call or email us, plus basic hosting logs.",
        "We use it to reply to you, do the work and keep the site running.",
        "We don’t sell it.",
        <>You can ask to see, correct or delete it at any time. Email <Email />.</>,
      ]}
      sections={sections}
      other="/terms"
    />
  );
}

/** A table where there is room for three columns, a list on phones. */
function Collected() {
  return (
    <>
      <table className="w-full table-fixed border-t border-input text-left text-[15px]/[23px] max-sm:hidden">
        <thead className="text-sm text-[#48636C]">
          <tr className="border-b border-input">
            <th scope="col" className="w-[174px] py-3 pr-6 font-semibold">When you</th>
            <th scope="col" className="py-3 pr-6 font-semibold">We collect</th>
            <th scope="col" className="py-3 font-semibold">So we can</th>
          </tr>
        </thead>
        <tbody className="align-top">
          {collected.map(({ when, what, why }) => (
            <tr key={when} className="border-b border-input">
              <th scope="row" className="py-4 pr-6 font-semibold text-teal-ink">{when}</th>
              <td className="py-4 pr-6">{what}</td>
              <td className="py-4">{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="border-t border-input sm:hidden">
        {collected.map(({ when, what, why }) => (
          <li key={when} className="border-b border-input py-4">
            <h3 className="font-semibold text-teal-ink">{when}</h3>
            <p className="mt-1">{what}</p>
            <p className="mt-1 text-[15px]/[23px] text-[#48636C]">
              So we can {why[0].toLowerCase() + why.slice(1)}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
