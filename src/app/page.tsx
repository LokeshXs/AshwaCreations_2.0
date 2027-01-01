import type { Metadata } from "next";
import { Automations } from "@/components/home/automations";
import { HomeFaq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Proof } from "@/components/home/proof";
import { Solutions } from "@/components/home/solutions";
import { FinalCta } from "@/components/site/final-cta";
import { JsonLd, organizationId } from "@/components/site/json-ld";
import { site } from "@/lib/site";

/** The title and description are the site defaults, in layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const graph = [
  {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.png`,
    description:
      "AshwaCreations automates business workflows and builds custom software for growing businesses in India and worldwide.",
    email: site.email,
    sameAs: [site.xUrl],
  },
  {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": organizationId },
  },
];

export default function Home() {
  return (
    <>
      <JsonLd graph={graph} />
      <Hero />
      <Automations />
      <HowItWorks />
      <Solutions />
      <Proof />
      <HomeFaq />
      <FinalCta
        title={
          <>
            Pick one task. <br />
            We’ll make it run on its own.
          </>
        }
      >
        Book a free 30-minute call. You’ll leave with a clear first step, whether
        you work with us or not.
      </FinalCta>
    </>
  );
}
