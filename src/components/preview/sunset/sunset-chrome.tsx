"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME } from "@/data/site";
import { team } from "@/data/team";
import { cn } from "@/lib/cn";
import { SunsetOgLogo } from "./sunset-logo";

export type BasePreset =
  | "warm-chalk"
  | "pure-midsole"
  | "sunlit-cream"
  | "warm-stone"
  | "blush-paper";

export type FlowPreset = "whisper" | "soft-flow" | "minimal-flat";
export type InkPreset = "soft-charcoal" | "crisp-obsidian";

export const BASE_OPTIONS: readonly { id: BasePreset; label: string; hex: string }[] = [
  { id: "warm-chalk", label: "Warm Chalk", hex: "#F9F7F3" },
  { id: "pure-midsole", label: "Pure Midsole", hex: "#FCFCFA" },
  { id: "sunlit-cream", label: "Sunlit Cream", hex: "#F5F1E9" },
  { id: "warm-stone", label: "Warm Stone", hex: "#EFECE6" },
  { id: "blush-paper", label: "Blush Paper", hex: "#FAF5F1" },
];

export const FLOW_OPTIONS: readonly { id: FlowPreset; label: string }[] = [
  { id: "whisper", label: "Whisper Fade" },
  { id: "soft-flow", label: "Soft Flow" },
  { id: "minimal-flat", label: "Near Flat" },
];

export const INK_OPTIONS: readonly { id: InkPreset; label: string }[] = [
  { id: "soft-charcoal", label: "Soft Charcoal" },
  { id: "crisp-obsidian", label: "Crisp Obsidian" },
];

const navLinks = [
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
] as const;

export function SunsetNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      if (window.scrollY < 240) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["work", "about", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[72px]">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 border-b border-border-hairline bg-canvas/92 backdrop-blur-md transition-opacity duration-200 ease-out",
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
          <SunsetOgLogo size={26} />
          <span className="font-display text-[12px] font-bold tracking-brand text-espresso uppercase">
            {SITE_NAME}
          </span>
        </a>
        <div className="intro-reveal flex items-center gap-4 sm:gap-8">
          <ul className="flex items-center gap-3 sm:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex min-h-[44px] items-center px-1.5 font-body text-badge tracking-nav-caps uppercase transition-colors",
                      isActive ? "text-espresso" : "text-terracotta hover:text-coral",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-1.5 bottom-2 h-[2px] rounded-full transition-all duration-200 ease-out",
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                      )}
                      style={{ background: "var(--sunset-thread)" }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className={cn(
              "inline-flex min-h-[44px] items-center px-1.5 font-body text-badge tracking-nav-caps text-terracotta uppercase transition-all duration-200 hover:text-coral sm:min-h-[34px] sm:rounded-[3px] sm:bg-coral sm:px-3.5 sm:py-1.5 sm:font-semibold sm:text-[#FFFDFB] sm:hover:-translate-y-0.5",
              isScrolled && "sm:shadow-card",
            )}
          >
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Get in touch</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

const footerLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SunsetFooter() {
  return (
    <footer className="border-t border-border-hairline bg-canvas pb-20 text-espresso">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-7 md:px-10 xl:px-16">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="inline-flex w-fit items-center gap-3 transition-opacity hover:opacity-85">
            <SunsetOgLogo size={24} />
            <span className="font-display text-[13px] font-bold tracking-brand text-espresso uppercase">
              {SITE_NAME}
            </span>
          </a>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-6 md:gap-8">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-label font-semibold tracking-nav-caps text-terracotta uppercase transition-colors hover:text-coral"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="font-body text-body-sm font-semibold text-espresso underline decoration-coral/60 underline-offset-4 transition-colors hover:text-coral"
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
                  className="font-body text-caption text-terracotta transition-colors hover:text-coral"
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

/**
 * Collapsible floating dock at the bottom of /preview/sunset.
 * Lets you switch Base Canvas, Gradient Flow intensity, and Ink softness live
 * without interfering with the 72px sticky navbar or WhatWeBuild scroll runway.
 */
export function SunsetIterationDock({
  base,
  flow,
  ink,
  onBaseChange,
  onFlowChange,
  onInkChange,
}: {
  base: BasePreset;
  flow: FlowPreset;
  ink: InkPreset;
  onBaseChange: (next: BasePreset) => void;
  onFlowChange: (next: FlowPreset) => void;
  onInkChange: (next: InkPreset) => void;
}) {
  const [open, setOpen] = useState(true);
  const currentBase = BASE_OPTIONS.find((b) => b.id === base) ?? BASE_OPTIONS[0];

  if (!open) {
    return (
      <div className="fixed right-4 bottom-4 z-[60]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-subtle bg-white/95 px-4 py-2 font-body text-caption font-semibold text-espresso shadow-[0_10px_30px_rgba(38,33,32,0.14)] backdrop-blur-md transition-transform hover:-translate-y-0.5"
        >
          <span
            aria-hidden
            className="h-2.5 w-6 rounded-full"
            style={{ background: "var(--sunset-thread)" }}
          />
          <span>OG Sunset Controls</span>
          <span className="font-mono text-[11px] text-taupe">{currentBase.hex}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Sunset OG colorway controls"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[1040px] rounded-[8px] border border-border-subtle/90 bg-white/94 px-4 py-3 shadow-[0_16px_42px_rgba(38,33,32,0.14)] backdrop-blur-md"
    >
      {/* Tiny 2px OG Sunset signature hairline along top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] rounded-t-[8px]"
        style={{ background: "var(--sunset-thread)" }}
      />

      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Back to live + status */}
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <Link
              href="/"
              className="shrink-0 font-body text-[11px] font-semibold tracking-wider text-terracotta uppercase transition-colors hover:text-coral"
            >
              ← Live
            </Link>
            <span aria-hidden className="h-3.5 w-[1px] shrink-0 bg-border-subtle" />
            <span className="shrink-0 font-display text-[12px] font-bold text-espresso">
              OG Sunset
            </span>
            <span className="shrink-0 rounded-[3px] bg-sand px-1.5 py-0.5 font-mono text-[10px] text-terracotta">
              {currentBase.hex}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded-[3px] px-2 py-1 font-body text-[11px] font-medium text-taupe hover:bg-sand hover:text-espresso lg:hidden"
          >
            Hide
          </button>
        </div>

        {/* Middle: Base Background Swatches */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-0.5 font-body text-[10px] font-semibold tracking-wider text-taupe uppercase">
              Base
            </span>
            {BASE_OPTIONS.map((opt) => {
              const active = opt.id === base;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onBaseChange(opt.id)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-2 py-1 font-body text-[11px] font-medium transition-all",
                    active
                      ? "border-coral bg-[#FFF5EE] font-semibold text-espresso"
                      : "border-border-hairline bg-transparent text-terracotta hover:border-border-subtle hover:text-espresso",
                  )}
                >
                  <span
                    aria-hidden
                    className="size-3 rounded-full border border-black/15"
                    style={{ backgroundColor: opt.hex }}
                  />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Gradient Fade Strength */}
          <div className="flex items-center gap-1">
            <span className="mr-0.5 font-body text-[10px] font-semibold tracking-wider text-taupe uppercase">
              Fade
            </span>
            {FLOW_OPTIONS.map((opt) => {
              const active = opt.id === flow;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onFlowChange(opt.id)}
                  className={cn(
                    "cursor-pointer rounded-[4px] border px-2 py-1 font-body text-[11px] font-medium transition-all",
                    active
                      ? "border-coral bg-[#FFF5EE] font-semibold text-espresso"
                      : "border-border-hairline text-terracotta hover:border-border-subtle hover:text-espresso",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Ink Weight */}
          <div className="flex items-center gap-1">
            <span className="mr-0.5 font-body text-[10px] font-semibold tracking-wider text-taupe uppercase">
              Ink
            </span>
            {INK_OPTIONS.map((opt) => {
              const active = opt.id === ink;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onInkChange(opt.id)}
                  className={cn(
                    "cursor-pointer rounded-[4px] border px-2 py-1 font-body text-[11px] font-medium transition-all",
                    active
                      ? "border-coral bg-[#FFF5EE] font-semibold text-espresso"
                      : "border-border-hairline text-terracotta hover:border-border-subtle hover:text-espresso",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hide button on desktop */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="hidden shrink-0 cursor-pointer rounded-[3px] px-2 py-1 font-body text-[11px] font-medium text-taupe hover:bg-sand hover:text-espresso lg:inline-flex"
        >
          Hide
        </button>
      </div>
    </aside>
  );
}
