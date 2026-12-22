"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_NAME } from "@/data/site";
import { cn } from "@/lib/cn";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[72px]">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 border-b border-border-hairline bg-canvas/95 backdrop-blur-md transition-opacity duration-200 ease-out",
          isScrolled ? "opacity-100" : "opacity-0",
        )}
      />
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16"
      >
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-3 pr-2 transition-opacity hover:opacity-85"
        >
          <Image src="/assets/logo.svg" alt="" width={28} height={28} priority />
          <span className="font-display text-[13px] font-bold tracking-brand text-espresso uppercase">
            {SITE_NAME}
          </span>
        </a>
        <div className="intro-reveal flex items-center gap-4 sm:gap-8">
          <ul className="flex items-center gap-3 sm:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center px-1.5 font-body text-label font-semibold tracking-nav-caps text-terracotta uppercase transition-colors hover:text-coral"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center px-1.5 font-body text-label font-semibold tracking-nav-caps text-terracotta uppercase transition-colors hover:text-coral sm:min-h-[38px] sm:rounded-[3px] sm:bg-coral sm:px-4 sm:py-2 sm:text-espresso sm:hover:-translate-y-0.5 sm:hover:text-espresso sm:hover:brightness-[0.97] sm:transition-all sm:duration-200"
          >
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Get in touch</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
