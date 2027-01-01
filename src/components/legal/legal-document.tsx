import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { isUnconfirmed, legal, type LegalDetail, type LegalPath, legalPages } from "@/lib/legal";
import { site } from "@/lib/site";
import { Contents } from "./contents";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalDocument({
  summary,
  sections,
  other,
}: {
  summary: ReactNode[];
  sections: LegalSection[];
  other: LegalPath;
}) {
  return (
    <div className="bg-white px-4 pt-6 pb-10 md:px-10 lg:pt-[72px] xl:px-[72px]">
      <div className="mx-auto flex max-w-[1296px] flex-col gap-8 lg:flex-row lg:gap-16 xl:gap-[120px]">
        <Contents entries={sections.map(({ id, title }) => ({ id, title }))} />
        <div className="flex min-w-0 max-w-[680px] flex-col gap-10 text-base/[26px] break-words text-[#2C444B] md:gap-12 md:text-[17px]/[27px]">
          <section aria-labelledby="short-version" className="rounded-[20px] bg-[#F1F8EA] p-5 md:p-7">
            <h2 id="short-version" className="text-xl font-semibold tracking-[-0.4px] text-teal-ink md:text-[22px]">
              The short version
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {summary.map((point, index) => (
                <li key={index} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-[18px] shrink-0 text-teal" />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {sections.map(({ id, title, body }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-28 flex-col gap-3.5">
              <h2 id={`${id}-title`} className="text-2xl/[31px] font-semibold tracking-[-0.6px] text-teal-ink md:text-[26px]/[33px]">
                {index + 1}. {title}
              </h2>
              {body}
            </section>
          ))}

          <Link
            href={other}
            className="group flex h-11 items-center gap-2 self-start rounded-lg text-[17px] font-semibold text-teal-ink focus-ring"
          >
            Read our {legalPages[other].title}
            <ArrowRight
              aria-hidden="true"
              className="size-[18px] text-teal transition-[translate] duration-200 ease-out group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/** A value from src/lib/legal.ts, highlighted until it is confirmed. */
export function Detail({ name }: { name: LegalDetail }) {
  const value = legal[name];
  return isUnconfirmed(value) ? (
    <mark className="rounded-[4px] bg-[#FFE58A] box-decoration-clone px-1 text-teal-ink">{value}</mark>
  ) : (
    value
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <li key={index} className="relative pl-5 before:absolute before:top-2.5 before:left-0 before:size-1.5 before:rounded-full before:bg-teal">
          {item}
        </li>
      ))}
    </ul>
  );
}

const inlineLink =
  "rounded-sm underline decoration-teal/35 underline-offset-4 focus-ring transition-[text-decoration-color] duration-150 hover:decoration-teal";

export function Email() {
  return <a href={`mailto:${site.email}`} translate="no" className={inlineLink}>{site.email}</a>;
}
