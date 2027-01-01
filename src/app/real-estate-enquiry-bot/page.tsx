import type { Metadata } from "next";
import { BotFaq } from "@/components/bot/faq";
import { BotHero } from "@/components/bot/hero";
import { Pilot } from "@/components/bot/pilot";
import { Setup } from "@/components/bot/setup";
import { Trust } from "@/components/bot/trust";
import { WhatItDoes } from "@/components/bot/what-it-does";
import { FinalCta } from "@/components/site/final-cta";
import { JsonLd, organizationId } from "@/components/site/json-ld";
import { botPath, site } from "@/lib/site";

const name = "Real Estate Enquiry Bot";
const title = "WhatsApp Bot for Real Estate Agencies";
const description =
  "A WhatsApp bot for real estate agencies in India. It answers clients from your own listings in English, Hindi or Hinglish, saves leads and alerts your agent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: botPath },
  openGraph: { title: name, description, url: botPath, siteName: site.name, type: "website" },
};

const graph = [
  {
    "@type": "Service",
    "@id": `${site.url}${botPath}#service`,
    name,
    serviceType: title,
    description,
    url: `${site.url}${botPath}`,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "BusinessAudience", audienceType: "Real estate agencies" },
    provider: { "@type": "Organization", "@id": organizationId, name: site.name, url: site.url },
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${botPath}` },
    ],
  },
];

export default function RealEstateEnquiryBotPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <BotHero />
      <WhatItDoes />
      <Setup />
      <Trust />
      <Pilot />
      <BotFaq />
      <FinalCta
        title={
          <>
            Never leave a property <br className="max-md:hidden" />
            enquiry waiting again.
          </>
        }
      >
        We’re looking for our first pilot agency. Book a free{" "}
        <span className="whitespace-nowrap">30-minute</span> call and we’ll walk you through the bot.
      </FinalCta>
    </>
  );
}
