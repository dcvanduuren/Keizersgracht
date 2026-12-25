import Image from "next/image";
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME } from "@/data/site";
import { team } from "@/data/team";

const navLinks = [
  { label: "Build", href: "#what-we-build" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-canvas text-espresso">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 py-7 md:px-12 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-5">
          {/* Brand mark only — no subtitle */}
          <a href="#top" className="inline-flex min-h-[40px] w-fit items-center gap-3 transition-opacity hover:opacity-85 md:min-h-0">
            <Image src="/assets/logo.svg" alt="" width={24} height={24} />
            <span className="font-display text-[13px] font-bold tracking-brand text-espresso uppercase">
              {SITE_NAME}
            </span>
          </a>

          {/* Lean horizontal navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 md:gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center font-body text-label font-semibold tracking-nav-caps text-terracotta uppercase transition-colors hover:text-coral md:min-h-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Compact direct contact + founder LinkedIn links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-flex min-h-[40px] items-center font-body text-body-sm font-semibold text-espresso underline decoration-coral/60 underline-offset-4 transition-colors hover:text-coral md:min-h-0"
            >
              {SITE_EMAIL}
            </a>
            <div className="flex items-center gap-4">
              {team.map((member) => (
                <a
                  key={member.name}
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center font-body text-caption text-terracotta transition-colors hover:text-coral md:min-h-0"
                >
                  {member.name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-border-hairline pt-4 text-taupe sm:flex-row sm:items-center">
          <p className="font-body text-micro font-semibold tracking-footer-caps uppercase">
            © 2026 {SITE_NAME} · {SITE_LOCATION}, NL
          </p>
          <p className="font-body text-micro font-semibold tracking-footer-caps uppercase">
            Small and personal · every project counts
          </p>
        </div>
      </div>
    </footer>
  );
}
