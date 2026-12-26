import Image from "next/image";
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME } from "@/data/site";

const navLinks = [
  { label: "Build", href: "#what-we-build" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-canvas text-espresso">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 pt-4 pb-10 md:flex-row md:items-center md:justify-between md:px-12 md:pt-2 md:pb-12 lg:px-16 xl:px-20">
        {/* Brand mark + quiet copyright */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href="#top"
            className="inline-flex min-h-[40px] w-fit items-center gap-2.5 transition-opacity hover:opacity-85 md:min-h-0"
          >
            <Image src="/assets/logo.svg" alt="" width={22} height={22} />
            <span className="font-display text-[12px] font-bold tracking-brand text-espresso uppercase">
              {SITE_NAME}
            </span>
          </a>
          <span className="font-body text-caption text-taupe">
            © 2026 · {SITE_LOCATION}
          </span>
        </div>

        {/* Minimal horizontal navigation */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 md:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[40px] items-center font-body text-badge tracking-nav-caps text-terracotta uppercase transition-colors hover:text-coral md:min-h-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Direct email */}
        <a
          href={`mailto:${SITE_EMAIL}`}
          className="inline-flex min-h-[40px] w-fit items-center font-body text-body-sm text-terracotta transition-colors hover:text-espresso md:min-h-0"
        >
          {SITE_EMAIL}
        </a>
      </div>
    </footer>
  );
}
