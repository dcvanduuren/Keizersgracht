"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_NAME } from "@/data/site";
import { cn } from "@/lib/cn";

const links = [
  { id: "what-we-build", label: "Build", href: "#what-we-build" },
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["what-we-build", "work", "how-we-work", "about", "contact"];
    let rafId = 0;

    const updateNavState = () => {
      setIsScrolled(window.scrollY > 12);
      if (window.scrollY < 240) {
        setActiveSection("");
        return;
      }

      const probeY = window.innerHeight * 0.35;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-[72px]">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 border-b border-border-hairline bg-canvas/95 backdrop-blur-md transition-opacity duration-200 ease-out",
          isScrolled || menuOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-5 md:px-12 lg:px-16 xl:px-20"
      >
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 pr-2 whitespace-nowrap transition-opacity hover:opacity-85 md:gap-3"
        >
          <Image src="/assets/logo.svg" alt="" width={26} height={26} priority />
          <span className="font-display text-[12px] font-bold tracking-brand text-espresso uppercase">
            {SITE_NAME}
          </span>
        </a>

        {/* Desktop navigation (unchanged md+) */}
        <div className="intro-reveal hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex min-h-[44px] items-center px-1.5 whitespace-nowrap font-body text-badge tracking-nav-caps uppercase transition-colors",
                      isActive ? "text-espresso" : "text-terracotta hover:text-coral",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-1.5 bottom-2 h-[2px] rounded-full bg-coral transition-all duration-200 ease-out",
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className={cn(
              "inline-flex min-h-[34px] shrink-0 items-center rounded-[6px] bg-coral/90 px-3.5 py-1.5 whitespace-nowrap font-body text-badge font-semibold tracking-nav-caps text-espresso uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral",
              isScrolled && "shadow-card",
            )}
          >
            Get in touch
          </a>
        </div>

        {/* Mobile actions (<md): compact primary pill + clean 44×44 menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-[6px] bg-coral/90 px-3 py-1.5 whitespace-nowrap font-body text-badge font-semibold tracking-nav-caps text-espresso uppercase transition-colors active:bg-coral"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[6px] text-espresso transition-colors hover:bg-sand/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            <span
              aria-hidden
              className={cn(
                "block h-[1.5px] w-5 rounded-full bg-espresso transition-transform duration-200",
                menuOpen && "translate-y-[3.75px] rotate-45",
              )}
            />
            <span
              aria-hidden
              className={cn(
                "block h-[1.5px] w-5 rounded-full bg-espresso transition-transform duration-200",
                menuOpen && "-translate-y-[3.75px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Calm mobile slide-down navigation drawer (<md) */}
      <div
        id="mobile-nav-menu"
        className={cn(
          "grid transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          menuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden border-b border-border-hairline bg-canvas/98 shadow-card backdrop-blur-md">
          <ul className="mx-auto flex max-w-[1400px] flex-col px-5 py-3">
            {[...links, { id: "contact", label: "Contact", href: "#contact" }].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    tabIndex={menuOpen ? undefined : -1}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between border-b border-border-hairline/60 font-body text-body-sm font-medium tracking-wide transition-colors last:border-b-0",
                      isActive ? "text-espresso" : "text-terracotta",
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && <span aria-hidden className="size-1.5 rounded-full bg-coral" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
