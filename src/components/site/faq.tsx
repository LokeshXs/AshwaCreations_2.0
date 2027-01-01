import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookCallLink } from "./button-link";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

export type Question = { question: string; answer: string };

export function Faq({
  intro,
  questions,
  aside,
}: {
  intro: string;
  questions: Question[];
  aside: { title: string; text: string };
}) {
  return (
    <section
      id="faq"
      className="scroll-mt-4 bg-mist px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto grid max-w-[1296px] gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] xl:gap-x-24">
        <Reveal>
          <SectionHeading title={<>Questions, <br className="max-lg:hidden" />answered.</>}>
            {intro}
          </SectionHeading>
        </Reveal>
        <Accordion
          // Keeps closed answers in the page, for search engines and find-in-page.
          hiddenUntilFound
          defaultValue={[questions[0].question]}
          className="border-t border-[#dce6e2] lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="self-start rounded-[20px] border bg-white p-6">
          <h3 className="text-lg font-semibold">{aside.title}</h3>
          <p className="mt-3 text-[15px]/[23px] text-teal-mute">
            {aside.text}
          </p>
          <BookCallLink className="mt-4 max-sm:w-full" />
        </div>
      </div>
    </section>
  );
}
