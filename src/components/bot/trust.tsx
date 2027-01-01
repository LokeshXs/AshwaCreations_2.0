import { Bot, Database, GitCompareArrows, LifeBuoy, Type } from "lucide-react";
import { Reveal } from "@/components/site/motion";

const promises = [
  {
    icon: Bot,
    title: "Says it’s an assistant",
    text: "Its first message introduces it as your agency’s automated assistant. It never pretends to be a person.",
  },
  {
    icon: Database,
    title: "Only your listings",
    text: "No invented homes, prices or details. If something isn’t in your sheet, it says so and offers your agent.",
  },
  {
    icon: GitCompareArrows,
    title: "Close matches, clearly marked",
    text: "With no exact match it says so, then suggests homes up to 10% over budget. It never swaps sale for rent.",
  },
  {
    icon: Type,
    title: "Text, in the client’s language",
    text: "It replies in English, Hindi or Hinglish, matching the client. Voice notes and photos get a polite request to type instead.",
  },
  {
    icon: LifeBuoy,
    title: "A plan for bad days",
    text: "If something breaks, clients get a short apology with your office number, and we’re alerted straight away.",
  },
];

export function Trust() {
  return (
    <section
      id="trust"
      className="scroll-mt-4 bg-[linear-gradient(-149deg,#2E4A52_18%,#1B3238_82%)] px-4 py-[72px] text-white md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto grid max-w-[1296px] gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] xl:gap-x-20">
        <Reveal>
          <h2 className="text-[36px]/[40px] font-semibold tracking-[-1.3px] md:text-[48px]/[52px] md:tracking-[-1.8px]">
            It never makes <br />
            things up.
          </h2>
          <p className="mt-5 text-[17px]/[26px] text-white/72 md:text-lg/7">
            Your clients are deciding where to live. The bot is built to be plain
            and honest with them, and to hand over when a person should take it
            from there.
          </p>
          <div className="mt-12 rounded-[20px] border border-white/15 bg-white/6 p-5 md:p-6">
            <h3 className="font-semibold">Goes straight to your agent</h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-[13px] font-medium">
              {["Booking visits", "Price negotiation", "Loan advice"].map((item) => (
                <li key={item} className="rounded-full bg-white/8 px-3 py-1.5">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-lime">Coming next: understanding voice notes.</p>
          </div>
        </Reveal>
        <ul className="border-t border-white/12">
          {promises.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 border-b border-white/12 py-6 md:gap-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime/12">
                <Icon aria-hidden="true" className="size-5 text-lime" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg/[26px] font-semibold tracking-[-0.4px] md:text-xl/[26px]">{title}</h3>
                <p className="mt-1.5 text-base/6 text-white/72">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
