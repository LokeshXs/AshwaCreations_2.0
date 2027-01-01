import { cacheLife } from "next/cache";
import Link from "next/link";
import { botPath, navLinks, site } from "@/lib/site";
import { Logo } from "./logo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "What we automate", href: "/#automate" },
      ...navLinks.filter((link) => link.label !== "Contact"),
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Real Estate Enquiry Bot", href: botPath },
      { label: "Custom software", href: "/#custom-software" },
      { label: "Custom solutions", href: "/#custom-solutions" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a free call", href: site.bookingUrl },
      { label: site.email, href: `mailto:${site.email}` },
      { label: "X (Twitter)", href: site.xUrl },
    ],
  },
];

const linkClass =
  "rounded-sm text-teal-mute focus-ring transition-[color] duration-150 hover:text-teal-ink";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="bg-white px-4 pt-12 pb-10 md:px-10 lg:px-20 lg:pt-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="flex max-w-[360px] flex-col items-start gap-4">
            <Link href="/" aria-label="AshwaCreations home" className="rounded-full focus-ring">
              <Logo className="text-[21px]" />
            </Link>
            <p className="text-[15px]/[23px] text-teal-mute">
              Automation and software for growing businesses, in India and
              worldwide.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-9 sm:flex sm:gap-12 sm:whitespace-nowrap xl:gap-[72px]"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold">{column.title}</h2>
                <ul className="mt-3.5 flex flex-col gap-3.5 text-[15px]/5">
                  {column.links.map(({ label, href }) => (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link href={href} className={linkClass}>
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          {...(href.startsWith("http") && {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          })}
                          className={linkClass}
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col-reverse justify-between gap-3 border-t pt-6 text-[13px] text-teal-mute sm:flex-row lg:mt-14">
          <p>
            © <CurrentYear /> AshwaCreations. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className={linkClass}>Privacy</Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>Terms</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
