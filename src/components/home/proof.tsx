import { ArrowUpRight, Quote } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import beatclub from "@/assets/projects/1beatclub.jpg";
import colorsIndia from "@/assets/projects/colorsindia.jpg";
import gdinvest from "@/assets/projects/gdinvest.jpg";
import petDreams from "@/assets/projects/hellopetdreams.jpg";
import shubhamColor from "@/assets/projects/shubhamcolor.jpg";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";

const testimonials = [
  {
    quote:
      "AshwaCreations handled the entire process efficiently from design and development to deployment while ensuring the website was fast, responsive, and easy for our customers to navigate.",
    name: "Shubham",
    role: "Founder, Shubham Industries",
    initials: "SH",
  },
  {
    quote:
      "Lokesh has developed a website for my online agency and exceeded all expectations. He demonstrated remarkable professionalism, technical proficiency, and exemplary communication skills.",
    name: "Aleksandrs",
    role: "Founder, Webta",
    initials: "AL",
  },
  {
    quote:
      "Thanks to Lokesh, our investment consultancy now has a sleek and professional website that perfectly captures our services.",
    name: "Akash Garg",
    role: "Founder, Anupaat Nivesh",
    initials: "AG",
  },
];

const projects: { name: string; about: string; href: string; image: StaticImageData }[] = [
  { name: "Shubham Color", about: "Corporate site for a dye manufacturer", href: "https://shubhamcolor.com/", image: shubhamColor },
  { name: "Hello Pet Dreams", about: "AI pet art platform", href: "https://hellopetdreams.com/", image: petDreams },
  { name: "Colors India", about: "Corporate site for a dye exporter", href: "https://colorsindiaindustries.com/", image: colorsIndia },
  { name: "1BeatClub", about: "Our own collaborative music app", href: "https://1beatclub.in/", image: beatclub },
];

const frame = "block rounded-[20px] border bg-wash p-[7px]";
const shot =
  "h-auto w-full transition-[scale] duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const arrow =
  "size-[15px] shrink-0 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export function Proof() {
  return (
    <section
      id="work"
      className="scroll-mt-4 bg-white px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading title={<>Founders already trust us <br className="max-md:hidden" />with their software.</>}>
            Before automation, we designed and built websites and platforms for
            these businesses. Here’s what they say.
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 md:mt-[72px] lg:grid-cols-2 lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,660px)] xl:gap-16">
          <figure>
            <Quote aria-hidden="true" className="size-9 text-[#8DB83A]" />
            <blockquote className="mt-5 text-2xl/8 font-medium tracking-[-0.6px] text-pretty md:mt-8 xl:text-[32px]/[42px] xl:tracking-[-0.8px]">
              He understood our vision clearly and transformed our ideas into a
              modern, professional, and highly functional website for GDInvest.
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5 md:mt-8">
              <span aria-hidden="true" className="grid size-[52px] place-items-center rounded-full bg-lime font-semibold">GG</span>
              <span>
                <span className="block text-[17px] font-semibold">Gagandeep Goyal</span>
                <span className="block text-[15px] text-teal-mute">CTO, GDInvest</span>
              </span>
            </figcaption>
          </figure>
          <Reveal>
            <a
              href="https://gdinvest.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block rounded-[20px] focus-ring"
            >
              <span className={frame}>
                <span className="block overflow-hidden rounded-[13px]">
                  <Image src={gdinvest} alt="GDInvest website home page" sizes="(min-width: 1024px) 644px, 100vw" placeholder="blur" className={shot} />
                </span>
              </span>
              <span className="mt-3.5 flex items-center justify-between px-1.5 text-sm">
                <span className="font-medium text-teal-mute">GDInvest · investment platform</span>
                <span className="flex items-center gap-1 font-semibold">
                  gdinvest.in
                  <ArrowUpRight aria-hidden="true" className={arrow} />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-10 border-t pt-10 md:mt-[72px] md:grid-cols-3 md:gap-8 md:pt-12 xl:gap-14">
          {testimonials.map((item) => (
            <figure key={item.name} className="flex flex-col justify-between gap-6">
              <blockquote className="text-[17px]/[26px] text-pretty xl:text-lg/7">“{item.quote}”</blockquote>
              <figcaption className="flex items-center gap-3.5">
                <span aria-hidden="true" className="grid size-[42px] shrink-0 place-items-center rounded-full bg-leaf text-sm font-semibold">{item.initials}</span>
                <span>
                  <span className="block text-[15px] font-semibold">{item.name}</span>
                  <span className="block text-[13px] text-teal-mute">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mt-14 text-2xl font-semibold tracking-[-0.6px] md:mt-[72px]">More of our work</h3>
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {projects.map((project) => (
            <li key={project.name} className="w-[300px] shrink-0 snap-start lg:w-auto">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-[20px] focus-ring [--focus-offset:-3px]"
              >
                <span className={frame}>
                  <span className="block overflow-hidden rounded-[13px]">
                    <Image src={project.image} alt="" sizes="300px" placeholder="blur" className={shot} />
                  </span>
                </span>
                <span className="mt-3.5 flex items-center gap-1.5 px-1 font-semibold">
                  {project.name}
                  <ArrowUpRight aria-hidden="true" className={`${arrow} text-teal-mute`} />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
                <span className="mt-0.5 block px-1 text-sm text-teal-mute">{project.about}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
