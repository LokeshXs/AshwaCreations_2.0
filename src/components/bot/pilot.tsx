import { cn } from "cn";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";

const targets = [
  ["Chats handled correctly", "At least 90%"],
  ["Invented homes, prices or details", "Zero"],
  ["Alerts your agent found useful", "7 in 10"],
];

const leads = [
  { name: "Rahul Verma", wants: "2BHK, Baner, ₹50L", last: "Mon", alerted: true },
  { name: "Sneha Kulkarni", wants: "3BHK rent, Wakad", last: "Tue", alerted: false },
  { name: "Imran Shaikh", wants: "Villa, Hinjawadi", last: "Thu", alerted: true },
  { name: "Pooja Nair", wants: "1BHK rent, Aundh", last: "Sat", alerted: false },
];

export function Pilot() {
  return (
    <section
      id="pilot"
      className="scroll-mt-4 bg-white px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading title={<>A 4-week pilot, <br />judged on real chats.</>}>
            We’re starting with one agency. Every week we read 50 random chats and
            ask your agent if the alerts helped. These are the bars it has to
            clear.
          </SectionHeading>
        </Reveal>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:mt-14 md:gap-6 lg:grid-cols-[minmax(0,560fr)_minmax(0,712fr)]">
          <div className="flex flex-col justify-center rounded-[28px] border bg-mist px-5 pt-2 pb-6 md:px-8 md:pt-4 md:pb-7">
            <dl>
              {targets.map(([name, target]) => (
                <div key={name} className="flex items-center justify-between gap-4 border-b py-6 last:border-b-0">
                  <dt className="text-base font-medium md:text-[17px]">{name}</dt>
                  <dd className="shrink-0 text-2xl font-semibold tracking-[-0.6px] tabular-nums md:text-[26px]">{target}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm/[21px] text-teal-mute">
              Hit all three and we add voice notes. Miss one and we fix the bot
              first.
            </p>
          </div>

          <div className="rounded-[28px] bg-linear-to-b from-[#E3F2C9] to-[#F5F9EA] p-4 pt-6 md:p-7">
            <h3 className="text-xl font-semibold tracking-[-0.4px]">Your leads, every week</h3>
            <p className="mt-1.5 text-[15px]/[23px] text-teal-mute">
              An Excel file with every lead the bot saved, and whether your agent
              was alerted.
            </p>
            {/* On phones, "wants" and "last message" move under the name. */}
            <div className="mt-4 overflow-hidden rounded-[14px] bg-white shadow-[0_10px_26px_#2e4a521a] sm:py-1.5">
              <table className="w-full text-left text-[13px]">
                <caption className="sr-only">Sample weekly leads file</caption>
                <thead className="text-teal-mute max-sm:sr-only">
                  <tr className="border-b border-[#EEF2F1]">
                    {["Name", "Wants", "Last message", "Agent alerted"].map((name) => (
                      <th key={name} scope="col" className="px-4 py-2.5 font-semibold">{name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.name} className="max-sm:border-b max-sm:border-[#EEF2F1] max-sm:last:border-b-0">
                      <th scope="row" className="px-4 py-2.5 font-semibold max-sm:text-sm">
                        {lead.name}
                        <span className="mt-0.5 block text-[13px] font-normal text-teal-mute sm:hidden">
                          {lead.wants} · {lead.last}
                        </span>
                      </th>
                      <td className="px-4 py-2.5 max-sm:hidden">{lead.wants}</td>
                      <td className="px-4 py-2.5 max-sm:hidden">{lead.last}</td>
                      <td className="px-4 py-2.5 max-sm:text-right">
                        <span
                          className={cn(
                            "inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap max-sm:px-2.5 max-sm:py-1",
                            lead.alerted ? "bg-lime" : "bg-[#EEF2F1]",
                          )}
                        >
                          <span className="max-sm:hidden">{lead.alerted ? "Yes" : "No"}</span>
                          <span className="sm:hidden">{lead.alerted ? "Agent alerted" : "No alert"}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs/[17px] text-teal-mute">
              Sample rows · the real file also has phone numbers and the listings
              each client asked about
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
