import { Faq, type Question } from "@/components/site/faq";

/** Answers follow the bot's product doc (version 1). Keep them in step with it. */
const questions: Question[] = [
  {
    question: "Does it use my existing WhatsApp number?",
    answer:
      "No. The bot gets a new number registered under your own Meta business account. Your staff keep the number they use today.",
  },
  {
    question: "Which languages does it speak?",
    answer:
      "English, Hindi and Hinglish. It replies in the language your client writes in.",
  },
  {
    question: "Can it understand voice notes or photos?",
    answer:
      "Not yet. It asks the client to type their question instead. Voice notes are the first thing we plan to add after the pilot. It can send photos of your homes when a client asks to see one.",
  },
  {
    question: "How do I update my listings?",
    answer:
      "Send us your updated sheet and we import it again. You see what will be added, changed and hidden before anything goes live. Homes missing from the new sheet are hidden from clients, not erased.",
  },
  {
    question: "Will it book site visits?",
    answer:
      "No. When a client wants a visit, the bot alerts your agent with their name, number and the home they asked about. Your agent arranges the time with them.",
  },
  {
    question: "What if a client messages at night?",
    answer:
      "The bot replies 24 hours a day. If the client needs a person, it tells them when your agent will be in touch, and alerts your agent when your office hours start.",
  },
  {
    question: "Does it work for shops, offices or plots?",
    answer:
      "Not in this version. It covers flats, houses and villas in India, for sale or rent.",
  },
  {
    question: "What happens to client chats?",
    answer:
      "Chats and leads are stored, so the bot remembers returning clients and you get your weekly leads file. We’ll agree with you how long they are kept, and how they are deleted, before real clients use the bot.",
  },
];

export function BotFaq() {
  return (
    <Faq
      intro="What agencies usually ask before trying the bot."
      questions={questions}
      aside={{
        title: "Want to be our pilot agency?",
        text: "We’re starting with one agency in India. Tell us about your listings and how clients reach you today.",
      }}
    />
  );
}
