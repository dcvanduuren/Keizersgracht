"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

type ItemId = "websites" | "apps" | "ai" | "operations";

type OrbitItem = {
  id: ItemId;
  index: number;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  screenLabel: string;
  accent: "coral" | "aqua" | "espresso";
  /** Distinct playful dotted / dashed line style per pillar */
  curveStyle: "swoop" | "arch" | "wave" | "scoop";
  dashArray: string;
  strokeWidth: number;
  flowClass: "anim-orbit-flow-16" | "anim-orbit-flow-20";
  /** Relative vertical anchor (0..1) along the left bezel of the screen */
  screenAnchorRatio: number;
};

type ConnectorGeometry = {
  path: string;
  start: { x: number; y: number };
  end: { x: number; y: number };
};

const ITEMS: readonly OrbitItem[] = [
  {
    id: "websites",
    index: 0,
    number: "01",
    title: "Websites & portals",
    shortTitle: "Web & portals",
    summary:
      "Fast, inviting websites, booking flows, and client portals shaped around how your customers find and work with you.",
    screenLabel: "Websites & Portals",
    accent: "coral",
    curveStyle: "swoop",
    dashArray: "1 7",
    strokeWidth: 2.5,
    flowClass: "anim-orbit-flow-16",
    screenAnchorRatio: 0.22,
  },
  {
    id: "apps",
    index: 1,
    number: "02",
    title: "Internal apps",
    shortTitle: "Internal apps",
    summary:
      "Tailored dashboards, planning tools, and field apps that replace messy spreadsheets without forcing rigid SaaS workflows.",
    screenLabel: "Internal Apps",
    accent: "aqua",
    curveStyle: "arch",
    dashArray: "5 5",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-20",
    screenAnchorRatio: 0.41,
  },
  {
    id: "ai",
    index: 2,
    number: "03",
    title: "AI automations",
    shortTitle: "AI automation",
    summary:
      "Quiet assistants that read inbound emails, WhatsApp notes, and PDFs, drafting accurate replies for your team to approve.",
    screenLabel: "AI Automations",
    accent: "coral",
    curveStyle: "wave",
    dashArray: "7 5 2 6",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-20",
    screenAnchorRatio: 0.61,
  },
  {
    id: "operations",
    index: 3,
    number: "04",
    title: "Operations automation",
    shortTitle: "Operations",
    summary:
      "Classical, reliable rules connecting your CRM, calendar, supplier portals, and invoicing with zero manual copy-pasting.",
    screenLabel: "Operations Automation",
    accent: "espresso",
    curveStyle: "scoop",
    dashArray: "10 6",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-16",
    screenAnchorRatio: 0.79,
  },
];

const STICKY_NAV_OFFSET = 72;

function accentDotClass(accent: OrbitItem["accent"]) {
  if (accent === "coral") return "bg-coral";
  if (accent === "aqua") return "bg-aqua";
  return "bg-espresso";
}

function buildConnectorPath(
  style: OrbitItem["curveStyle"],
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): string {
  const dx = Math.max(40, x2 - x1);

  switch (style) {
    case "swoop":
      // Silky horizontal-exit S-curve with round dots
      return `M ${x1} ${y1} C ${x1 + dx * 0.56} ${y1}, ${x1 + dx * 0.44} ${y2}, ${x2} ${y2}`;
    case "arch": {
      // Smooth playful upward arch with short dashes
      const peakY = Math.min(y1, y2) - 24;
      return `M ${x1} ${y1} C ${x1 + dx * 0.32} ${peakY}, ${x1 + dx * 0.68} ${peakY}, ${x2} ${y2}`;
    }
    case "wave":
      // Smooth opposing crest-and-trough wave with dot-dash rhythm
      return `M ${x1} ${y1} C ${x1 + dx * 0.34} ${y1 - 18}, ${x1 + dx * 0.66} ${y2 + 18}, ${x2} ${y2}`;
    case "scoop": {
      // Smooth downward hammock / waterfall scoop with spaced dashes (zero sharp corners)
      const dipY = Math.max(y1, y2) + 22;
      return `M ${x1} ${y1} C ${x1 + dx * 0.38} ${y1 + 14}, ${x1 + dx * 0.6} ${dipY}, ${x2} ${y2}`;
    }
  }
}

function CapabilityBubble({
  item,
  isActive,
  onSelect,
  buttonRef,
}: {
  item: OrbitItem;
  isActive: boolean;
  onSelect: () => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}) {
  const dotColor = accentDotClass(item.accent);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onSelect}
      aria-expanded={isActive}
      className={cn(
        "group w-full max-w-[390px] cursor-pointer rounded-[9px] px-5 pt-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso",
        isActive
          ? "border border-espresso/15 bg-canvas pb-5 shadow-[0_14px_34px_rgba(53,30,28,0.09)]"
          : "border border-transparent bg-canvas/72 pb-4 shadow-[0_4px_16px_rgba(53,30,28,0.04)] hover:bg-canvas hover:shadow-[0_8px_22px_rgba(53,30,28,0.07)]",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className={cn(
              "size-2 shrink-0 rounded-full transition-all duration-300",
              isActive ? cn("scale-110", dotColor) : "bg-espresso/20 group-hover:bg-espresso/45",
            )}
          />
          <h3
            className={cn(
              "font-display text-[17px] leading-snug font-bold tracking-tight-h2 transition-colors",
              isActive ? "text-espresso" : "text-espresso/75 group-hover:text-espresso",
            )}
          >
            {item.title}
          </h3>
        </div>
        <span
          className={cn(
            "font-body text-[11px] font-semibold tracking-wider transition-colors",
            isActive ? "text-coral" : "text-taupe/70",
          )}
        >
          {item.number}
        </span>
      </div>

      {/* Smoothly opens when active, collapses cleanly when scrolled past */}
      <div
        className={cn(
          "grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isActive ? "grid-rows-[1fr] pt-2.5 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="font-body text-body-sm leading-[1.65] text-terracotta">{item.summary}</p>
        </div>
      </div>
    </button>
  );
}

function ShowcaseScreen({
  activeItem,
  onSwipe,
}: {
  activeItem: OrbitItem;
  onSwipe?: (dir: -1 | 1) => void;
}) {
  const active = activeItem.id;
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!onSwipe || e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!onSwipe || !touchStartRef.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      onSwipe(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full touch-pan-y rounded-[9px] bg-espresso p-2.5 shadow-[0_26px_64px_rgba(53,30,28,0.16)] sm:p-3.5"
    >
      {/* Minimal calm window chrome */}
      <div className="mb-2 flex items-center justify-between px-2 sm:mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-canvas/25" />
          <span className="size-2 rounded-full bg-canvas/25" />
          <span className="size-2 rounded-full bg-canvas/25" />
        </div>
        <span className="font-body text-[11px] font-medium text-canvas/70">
          {activeItem.screenLabel}
        </span>
        <span className="size-2 rounded-full bg-coral" />
      </div>

      {/* Inner warm screen canvas: fluid height on <sm (never clips), fixed 400px on sm+ */}
      <div className="relative min-h-[304px] overflow-hidden rounded-[6px] bg-canvas p-4 sm:h-[400px] sm:p-8">
        {/* Scene 01: Websites & portals */}
        <div
          aria-hidden={active !== "websites"}
          className={cn(
            "flex h-full flex-col justify-between gap-3.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-4",
            active === "websites"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-4 translate-y-3 opacity-0 sm:inset-8",
          )}
        >
          <div className="relative h-[156px] w-full overflow-hidden rounded-[6px] sm:h-[220px]">
            <Image
              src="/assets/sunset-amsterdam.jpg"
              alt="Sunset Amsterdam"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[50%_58%]"
            />
          </div>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <p className="font-body text-[11px] font-semibold tracking-wide-caps text-coral uppercase">
                Client front door
              </p>
              <p className="mt-1 font-display text-[17px] leading-tight font-bold text-espresso sm:text-[21px]">
                A site &amp; booking flow that feels like you.
              </p>
            </div>
            <span className="shrink-0 rounded-[6px] bg-coral/90 px-3.5 py-2 font-body text-caption font-semibold text-espresso sm:px-4">
              Book a visit
            </span>
          </div>
        </div>

        {/* Scene 02: Internal apps */}
        <div
          aria-hidden={active !== "apps"}
          className={cn(
            "flex h-full flex-col justify-between gap-3 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-4",
            active === "apps"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-4 translate-y-3 opacity-0 sm:inset-8",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-body text-[11px] font-semibold tracking-wide-caps text-taupe uppercase">
                Team workspace
              </p>
              <p className="mt-0.5 font-display text-[17px] font-bold text-espresso sm:text-[20px]">
                Today&apos;s active jobs
              </p>
            </div>
            <span className="shrink-0 rounded-[6px] bg-[#E4EEEC] px-2.5 py-1 font-body text-[11px] font-semibold text-espresso sm:px-3">
              Live · 3 open
            </span>
          </div>

          <div className="flex flex-col gap-2 sm:gap-3">
            {[
              {
                job: "Amsterdam West · Site Survey",
                owner: "Field team",
                status: "In progress",
                tone: "aqua",
              },
              {
                job: "Just Ride On · 4 Workshop Repairs",
                owner: "Workshop",
                status: "Ready",
                tone: "coral",
              },
              {
                job: "Q4 Sanitation Report · 42 Homes",
                owner: "Operations",
                status: "Synced",
                tone: "sand",
              },
            ].map((row) => (
              <div
                key={row.job}
                className="flex items-center justify-between gap-2.5 rounded-[6px] bg-sand/60 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-body text-[12.5px] font-semibold text-espresso sm:text-[13.5px]">
                    {row.job}
                  </p>
                  <p className="font-body text-[11px] text-taupe sm:text-[11.5px]">{row.owner}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-[6px] px-2.5 py-1 font-body text-[11px] font-semibold",
                    row.tone === "aqua" && "bg-aqua/55 text-espresso",
                    row.tone === "coral" && "bg-coral/18 text-coral",
                    row.tone === "sand" && "bg-espresso text-canvas",
                  )}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scene 03: AI automations */}
        <div
          aria-hidden={active !== "ai"}
          className={cn(
            "flex h-full flex-col justify-center gap-3 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-4",
            active === "ai"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-4 translate-y-3 opacity-0 sm:inset-8",
          )}
        >
          <div className="rounded-[6px] bg-sand/70 p-3.5 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-[12px] font-semibold text-espresso sm:text-[12.5px]">
                New customer email
              </span>
              <span className="font-body text-[11px] text-taupe">2 min ago</span>
            </div>
            <p className="mt-1.5 font-body text-[12.5px] leading-relaxed text-terracotta sm:text-body-sm">
              &ldquo;Hey team, attached our floorplan PDF. Could you send an estimate and next
              available slot?&rdquo;
            </p>
          </div>

          <div className="rounded-[6px] border border-coral/25 bg-[#FFFDF9] p-3.5 shadow-[0_8px_24px_rgba(53,30,28,0.06)] sm:p-5">
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold text-coral sm:gap-2">
                <span className="size-2 shrink-0 rounded-full bg-coral" />
                Ready for review
              </span>
              <span className="shrink-0 rounded-[6px] bg-espresso px-3 py-1.5 font-body text-[11px] font-semibold text-canvas sm:px-3.5">
                Approve &amp; send
              </span>
            </div>
            <p className="mt-2 font-body text-[12.5px] leading-relaxed text-espresso sm:mt-2.5 sm:text-body-sm">
              Hi Mark, based on your floorplan the estimate is €2,450 and we can start Tuesday at
              09:00.
            </p>
          </div>
        </div>

        {/* Scene 04: Operations automation */}
        <div
          aria-hidden={active !== "operations"}
          className={cn(
            "flex h-full flex-col justify-center gap-2.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-3.5",
            active === "operations"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-4 translate-y-3 opacity-0 sm:inset-8",
          )}
        >
          <p className="font-body text-[11px] font-semibold tracking-wide-caps text-taupe uppercase">
            Running quietly in the background
          </p>
          {[
            {
              title: "New order synced to CRM",
              detail: "Customer details and specs saved automatically",
              time: "09:14",
            },
            {
              title: "Supplier portal claim filed",
              detail: "Warranty form completed without manual entry",
              time: "09:15",
            },
            {
              title: "Invoice & calendar confirmed",
              detail: "Team notified and client confirmation sent",
              time: "09:15",
            },
          ].map((event) => (
            <div
              key={event.title}
              className="flex items-center justify-between gap-2.5 rounded-[6px] bg-[#E5EEEC]/80 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5"
            >
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-espresso text-[10px] text-canvas sm:size-6 sm:text-[11px]">
                  ✓
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[13px] font-bold text-espresso sm:text-[14px]">
                    {event.title}
                  </p>
                  <p className="font-body text-[11px] leading-snug text-terracotta sm:text-[11.5px]">
                    {event.detail}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-body text-[11px] text-taupe">
                {event.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Left-aligned "What We Build" showcase positioned above Case Studies.
 * - Desktop (`lg+`): sticky-scroll runway with 4 playfully staggered bubbles on the left,
 *   4 smooth animated dotted connectors, and the live screen anchored on the right.
 * - Mobile (`<lg`): natural vertical scroll with a 2×2 pill selector, swipeable live screen
 *   directly in view, and a calm summary card underneath—zero scroll hijacking.
 */
export function WhatWeBuild() {
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [connectors, setConnectors] = useState<ConnectorGeometry[]>([]);

  const measureConnectors = useCallback(() => {
    const stage = stageRef.current;
    const screen = screenRef.current;
    if (!stage || !screen) return;

    const stageRect = stage.getBoundingClientRect();
    const screenRect = screen.getBoundingClientRect();
    if (stageRect.width === 0 || screenRect.width === 0) return;

    const screenLeftX = screenRect.left - stageRect.left;
    const screenTopY = screenRect.top - stageRect.top;
    const screenHeight = screenRect.height;

    const next: ConnectorGeometry[] = ITEMS.map((item, idx) => {
      const btn = bubbleRefs.current[idx];
      if (!btn) {
        return {
          path: "",
          start: { x: 0, y: 0 },
          end: { x: screenLeftX, y: screenTopY + screenHeight * item.screenAnchorRatio },
        };
      }
      const btnRect = btn.getBoundingClientRect();
      const x1 = btnRect.right - stageRect.left;
      const y1 = btnRect.top - stageRect.top + 28;
      const x2 = screenLeftX;
      const y2 = screenTopY + screenHeight * item.screenAnchorRatio;

      return {
        path: buildConnectorPath(item.curveStyle, x1, y1, x2, y2),
        start: { x: x1, y: y1 },
        end: { x: x2, y: y2 },
      };
    });

    setConnectors(next);
  }, []);

  // Re-measure desktop connectors smoothly across the 380ms bubble expand/collapse transition
  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      measureConnectors();
      if (now - start < 400) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, measureConnectors]);

  // Keep desktop connectors glued accurately on viewport resize
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    measureConnectors();
    const observer = new ResizeObserver(() => measureConnectors());
    observer.observe(stage);
    window.addEventListener("resize", measureConnectors, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureConnectors);
    };
  }, [measureConnectors]);

  // Desktop-only (`>=1024px`) scroll sync inside the sticky runway; mobile scrolls freely
  useEffect(() => {
    let rafId = 0;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const updateFromScroll = () => {
      if (!desktopQuery.matches) return;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyHeight = window.innerHeight - STICKY_NAV_OFFSET;
      const scrollable = el.offsetHeight - stickyHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, (STICKY_NAV_OFFSET - rect.top) / scrollable));
      const next = Math.min(ITEMS.length - 1, Math.floor((progress / 0.84) * ITEMS.length));
      setActiveIndex(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const selectIndex = (index: number) => {
    setActiveIndex(index);
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const el = runwayRef.current;
    if (!el) return;
    const stickyHeight = window.innerHeight - STICKY_NAV_OFFSET;
    const scrollable = el.offsetHeight - stickyHeight;
    if (scrollable <= 0) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetProgress =
      index === ITEMS.length - 1 ? 0.78 : ((index + 0.45) / ITEMS.length) * 0.84;
    window.scrollTo({
      top: Math.max(0, sectionTop - STICKY_NAV_OFFSET + targetProgress * scrollable),
      behavior: "smooth",
    });
  };

  const stepBy = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + ITEMS.length) % ITEMS.length);
  };

  const activeItem = ITEMS[activeIndex];

  return (
    <section
      id="what-we-build"
      ref={runwayRef}
      aria-labelledby="what-we-build-heading"
      className="bg-section-orbit relative scroll-mt-[72px] overflow-x-clip lg:h-[280vh]"
    >
      {/* Sticky full-viewport stage on desktop; calm single-screen flow on mobile */}
      <div className="flex flex-col justify-center py-16 md:py-20 lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:py-0">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 md:gap-10 md:px-12 lg:gap-12 lg:px-16 xl:px-20">
          {/* Left-aligned section header matching every section on the site */}
          <header className="flex max-w-[640px] flex-col gap-3">
            <Eyebrow tone="coral">What we build</Eyebrow>
            <SectionHeading id="what-we-build-heading">
              Your business, quietly connected.
            </SectionHeading>
          </header>

          {/* Mobile & Tablet (<lg): 2×2 pill selector + swipeable live screen + calm summary card */}
          <div className="flex flex-col gap-4 lg:hidden">
            <div
              role="tablist"
              aria-label="What we build"
              className="grid grid-cols-2 gap-2"
            >
              {ITEMS.map((item) => {
                const isActive = item.index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectIndex(item.index)}
                    className={cn(
                      "flex min-h-[46px] cursor-pointer items-center justify-between gap-1.5 rounded-[6px] px-3 py-2.5 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso",
                      isActive
                        ? "border border-espresso/15 bg-canvas shadow-[0_8px_22px_rgba(53,30,28,0.08)]"
                        : "border border-transparent bg-canvas/68 shadow-[0_2px_10px_rgba(53,30,28,0.04)] active:bg-canvas",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        aria-hidden
                        className={cn(
                          "size-2 shrink-0 rounded-full transition-colors",
                          isActive ? accentDotClass(item.accent) : "bg-espresso/20",
                        )}
                      />
                      <span
                        className={cn(
                          "truncate font-display text-[12.5px] leading-snug font-bold tracking-tight-h2 sm:text-[13.5px]",
                          isActive ? "text-espresso" : "text-espresso/75",
                        )}
                      >
                        {item.shortTitle}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-body text-[9.5px] font-semibold tracking-wider",
                        isActive ? "text-coral" : "text-taupe/70",
                      )}
                    >
                      {item.number}
                    </span>
                  </button>
                );
              })}
            </div>

            <ShowcaseScreen activeItem={activeItem} onSwipe={stepBy} />

            {/* Active pillar explanation + comfortable touch prev/next */}
            <div className="rounded-[9px] border border-espresso/12 bg-canvas/90 px-4 py-4 shadow-[0_8px_22px_rgba(53,30,28,0.05)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className={cn("size-2 shrink-0 rounded-full", accentDotClass(activeItem.accent))}
                  />
                  <h3 className="font-display text-[16px] leading-snug font-bold text-espresso">
                    {activeItem.title}
                  </h3>
                </div>
                <span className="font-body text-[10px] font-semibold tracking-wider text-coral">
                  {activeItem.number} / 0{ITEMS.length}
                </span>
              </div>

              <p className="mt-2 font-body text-[13.5px] leading-[1.6] text-terracotta">
                {activeItem.summary}
              </p>

              <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-border-hairline/70 pt-3">
                <div className="flex items-center gap-1.5">
                  {ITEMS.map((item) => {
                    const isActive = item.index === activeIndex;
                    return (
                      <span
                        key={item.id}
                        aria-hidden
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300",
                          isActive ? "w-6 bg-coral" : "w-1.5 bg-espresso/20",
                        )}
                      />
                    );
                  })}
                  <span className="ml-1.5 font-body text-[11px] text-taupe">Swipe or tap</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepBy(-1)}
                    aria-label="Previous capability"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-[6px] border border-border-hairline bg-sand/60 font-body text-body text-espresso transition-colors active:bg-sand"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => stepBy(1)}
                    aria-label="Next capability"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-[6px] border border-border-hairline bg-sand/60 font-body text-body text-espresso transition-colors active:bg-sand"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop (`lg+`, untouched): Left bubbles + playful dotted SVG connectors + Right screen */}
          <div
            ref={stageRef}
            className="relative hidden items-center gap-10 lg:grid lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-20 xl:gap-28"
          >
            {/* Desktop live SVG dotted connector overlay spanning the open space between bubbles & screen */}
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
            >
              {ITEMS.map((item, idx) => {
                const geom = connectors[idx];
                if (!geom || !geom.path) return null;

                const isActive = item.index === activeIndex;
                const stroke =
                  item.accent === "coral"
                    ? "#FF6037"
                    : item.accent === "aqua"
                    ? "#6FA9AD"
                    : "#351E1C";

                return (
                  <g key={item.id}>
                    {/* Quiet faint dotted path always visible */}
                    <path
                      d={geom.path}
                      fill="none"
                      stroke="rgba(53, 30, 28, 0.16)"
                      strokeWidth={Math.max(1.6, item.strokeWidth - 0.4)}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={item.dashArray}
                    />
                    {/* Active dotted link lights up and flows gently toward the right screen */}
                    <path
                      d={geom.path}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={item.strokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={item.dashArray}
                      className={cn(isActive && item.flowClass)}
                      style={{
                        opacity: isActive ? 1 : 0,
                        transition: "opacity 280ms ease",
                      }}
                    />
                    {/* Anchor dot on bubble edge */}
                    <circle
                      cx={geom.start.x}
                      cy={geom.start.y}
                      r={isActive ? 3.5 : 2.2}
                      fill={isActive ? stroke : "rgba(53, 30, 28, 0.2)"}
                      style={{ transition: "fill 260ms ease" }}
                    />
                    {/* Port dot on screen bezel */}
                    <circle
                      cx={geom.end.x}
                      cy={geom.end.y}
                      r={isActive ? 4 : 2.2}
                      fill={isActive ? stroke : "rgba(53, 30, 28, 0.2)"}
                      style={{ transition: "fill 260ms ease" }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Left Column: All 4 playfully staggered bubbles + quiet left-aligned step indicator */}
            <div className="relative z-20 flex flex-col gap-3.5">
              {ITEMS.map((item, idx) => (
                <CapabilityBubble
                  key={item.id}
                  item={item}
                  isActive={activeIndex === item.index}
                  onSelect={() => selectIndex(item.index)}
                  buttonRef={(el) => {
                    bubbleRefs.current[idx] = el;
                  }}
                />
              ))}

              {/* Minimal progress dots aligned cleanly under the left bubbles */}
              <div className="mt-3 flex items-center gap-2 pl-1">
                {ITEMS.map((item) => {
                  const isActive = item.index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      onClick={() => selectIndex(item.index)}
                      className={cn(
                        "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                        isActive ? "w-7 bg-coral" : "w-2 bg-espresso/20 hover:bg-espresso/40",
                      )}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Column: Calm showcase screen anchored cleanly to the right rail */}
            <div ref={screenRef} className="relative z-20 w-full max-w-[620px] lg:ml-auto">
              <ShowcaseScreen activeItem={activeItem} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
