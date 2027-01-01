import { cn } from "cn";
import {
  EyeOff,
  FileDown,
  FileSpreadsheet,
  Languages,
  MessageCircle,
  Pencil,
  Plus,
} from "lucide-react";
import type { ReactNode } from "react";
import { Beat, Reveal, Scene } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";

export function Setup() {
  return (
    <section
      id="setup"
      className="scroll-mt-4 bg-mist px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading
            title={<>Live in three steps. <br />Your team keeps its number.</>}
          >
            The bot gets its own WhatsApp number under your business account. Your
            staff keep using the number they have today.
          </SectionHeading>
        </Reveal>
        <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-14 lg:grid-cols-3 lg:gap-6">
          <Step
            tint="from-[#D3E9E8] to-[#EEF6EC]"
            title="Fill in one sheet"
            description="We give you an Excel template. Add each home with its code, area, BHK and price. Size, floor, deposit and photo links are optional."
          >
            <Template />
          </Step>
          <Step
            tint="from-[#E3F2C9] to-[#F5F9EA]"
            title="Check before it goes live"
            description="We import it for you. You see what will be added, changed and hidden, and nothing changes until you confirm."
          >
            <ImportPreview />
          </Step>
          <Step
            tint="from-[#D8E8E4] to-[#EEF4F2]"
            title="Clients start chatting"
            description="Share the new number on your listings, ads and website. The bot replies 24 hours a day, and you get your leads in a file every week."
          >
            <Live />
          </Step>
        </ol>
      </div>
    </section>
  );
}

function Step({
  title,
  description,
  tint,
  children,
}: {
  title: string;
  description: string;
  tint: string;
  children: ReactNode;
}) {
  return (
    <li>
      <Scene
        className={cn(
          "flex h-[270px] flex-col items-center justify-center gap-2.5 rounded-3xl bg-linear-to-b p-5 md:h-[320px] lg:p-4 xl:p-6",
          tint,
        )}
      >
        {children}
      </Scene>
      <h3 className="mt-[18px] px-1 text-xl font-semibold tracking-[-0.4px]">{title}</h3>
      <p className="mt-1.5 px-1 text-base/6 text-teal-mute">{description}</p>
    </li>
  );
}

const panel = "w-full max-w-[420px] rounded-[14px] bg-white p-4 shadow-[0_10px_26px_#2e4a521a]";

const columns = ["Listing code", "Sale or rent", "Home type", "City and area", "Bedrooms (BHK)", "Price or rent"];

function Template() {
  return (
    <div className={panel}>
      <p className="flex items-center gap-2 text-[13px] font-semibold">
        <FileSpreadsheet aria-hidden="true" className="size-4 text-olive" />
        listings-template.xlsx
      </p>
      <ul className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]/4 font-medium">
        {columns.map((name, index) => (
          <li key={name}>
            <Beat at={0.2 + index * 0.12 - index * index * 0.008} className="rounded-md bg-wash px-2 py-1.5">
              {name}
            </Beat>
          </li>
        ))}
      </ul>
    </div>
  );
}

const changes = [
  { icon: Plus, name: "Added", count: "12 homes" },
  { icon: Pencil, name: "Changed", count: "3 homes" },
  { icon: EyeOff, name: "Hidden", count: "2 homes" },
];

function ImportPreview() {
  return (
    <>
      <div className={panel}>
        <p className="pb-2 text-[13px] font-semibold">Import preview</p>
        <dl className="text-[13px]">
          {changes.map(({ icon: Icon, name, count }, index) => (
            <div key={name} className="flex justify-between border-t border-[#EEF2F1] py-[7px]">
              <dt className="flex items-center gap-1.5 text-teal-mute">
                <Icon aria-hidden="true" className="size-3.5" />
                {name}
              </dt>
              <dd className="font-semibold tabular-nums">
                <Beat at={0.25 + index * 0.22 - index * index * 0.02}>{count}</Beat>
              </dd>
            </div>
          ))}
        </dl>
        {/* A picture of a button, so it is not one. */}
        <Beat kind="pop" at={0.95} className="mt-1 rounded-full bg-teal py-2 text-center text-xs/4 font-semibold text-white">
          Confirm import
        </Beat>
      </div>
      <p className="w-full max-w-[420px] text-xs text-teal-mute">Sample counts</p>
    </>
  );
}

const abilities = [
  { icon: MessageCircle, text: "Replies day and night" },
  { icon: Languages, text: "English, Hindi, Hinglish" },
  { icon: FileDown, text: "Weekly leads file in Excel" },
];

function Live() {
  return (
    <div className={panel}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold">Skyline Realty · bot number</p>
        <Beat kind="pop" at={0.3} className="flex shrink-0 items-center gap-[5px] rounded-full bg-lime px-2 py-[3px] text-[10px] font-semibold">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-ink" />
          Live
        </Beat>
      </div>
      <ul className="text-[13px]">
        {abilities.map(({ icon: Icon, text }, index) => (
          <li key={text}>
            <Beat at={0.55 + index * 0.2 - index * index * 0.02} className="mt-3 flex items-center gap-2">
              <Icon aria-hidden="true" className="size-3.5 shrink-0 text-olive" />
              {text}
            </Beat>
          </li>
        ))}
      </ul>
    </div>
  );
}
