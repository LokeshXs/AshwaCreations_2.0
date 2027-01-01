import { Faq, type Question } from "@/components/site/faq";

const questions: Question[] = [
  {
    question: "What can you automate in my business?",
    answer:
      "Work your team repeats with the same steps: orders and invoices, payment reminders, customer replies on WhatsApp, new leads, stock sheets and daily reports. If it isn’t a good fit, we’ll tell you on the call.",
  },
  {
    question: "Do I need to change the tools I use?",
    answer:
      "No. We connect to the tools you already use, such as WhatsApp, Gmail and Google Sheets, so your team keeps working the way it does now.",
  },
  {
    question: "How long does it take?",
    answer:
      "It depends on the workflow. You get a timeline with your written plan, before we start. For custom software, a first version typically takes 4–8 weeks.",
  },
  {
    question: "What does it cost?",
    answer:
      "It depends on what we build. After the free call you get a written plan and a quote, so you know the price before any work starts.",
  },
  {
    question: "What happens if something breaks after launch?",
    answer:
      "Tell us and we’ll look into it. New software comes with a free support period, and for automations your proposal sets out what’s covered. After that, you can choose an ongoing support plan.",
  },
  {
    question: "Will I own what you build?",
    answer:
      "Yes, for anything we build for you. Once the project is complete and paid for, you own 100% of the source code and project assets. Our ready-made products, such as the Real Estate Enquiry Bot, stay ours.",
  },
  {
    question: "Is my business information safe with you?",
    answer:
      "Yes. We’re happy to sign an NDA before you share any details about your business.",
  },
  {
    question: "Do you work with businesses outside India?",
    answer: "Yes. We work remotely with businesses in India and worldwide.",
  },
  {
    question: "Can you work with my existing team?",
    answer:
      "Yes. We can work alongside your team, or from designs and specifications you already have.",
  },
];

export function HomeFaq() {
  return (
    <Faq
      intro="The things business owners usually ask us before we start."
      questions={questions}
      aside={{
        title: "Still not sure?",
        text: "Tell us how your day runs. In 30 minutes we’ll tell you what’s worth automating, and what isn’t.",
      }}
    />
  );
}
