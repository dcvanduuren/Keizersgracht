"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

type ItemId = "websites" | "apps" | "ai" | "operations";

type OrbitItem = {
  id: ItemId;
  index: number;
  number: string;
  title: string;
  summary: string;
  screenLabel: string;
  accent: "amber" | "orange" | "crimson" | "charcoal";
  positionClass: string;
  path: string;
  dashArray: string;
  strokeWidth: number;
  flowClass: "anim-orbit-flow-16" | "anim-orbit-flow-20";
  start: { x: number; y: number };
  end: { x: number; y: number };
};

const ITEMS: readonly OrbitItem[] = [
  {
    id: "websites",
    index: 0,
    number: "01",
    title: "Websites & portals",
    summary:
      "Fast, inviting websites, booking flows, and client portals shaped around how your customers find and work with you.",
    screenLabel: "Websites & Portals",
    accent: "amber",
    positionClass: "top-[28px] left-0 w-[23.2%]",
    path: "M 292 56 C 342 56, 326 146, 368 146",
    dashArray: "1 7",
    strokeWidth: 2.5,
    flowClass: "anim-orbit-flow-16",
    start: { x: 292, y: 56 },
    end: { x: 368, y: 146 },
  },
  {
    id: "apps",
    index: 1,
    number: "02",
    title: "Internal apps",
    summary:
      "Tailored dashboards, planning tools, and field apps that replace messy spreadsheets without forcing rigid SaaS workflows.",
    screenLabel: "Internal Apps",
    accent: "orange",
    positionClass: "top-[84px] right-[0.6%] w-[23.2%]",
    path: "M 960 112 C 936 74, 916 74, 892 124",
    dashArray: "5 5",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-20",
    start: { x: 960, y: 112 },
    end: { x: 892, y: 124 },
  },
  {
    id: "ai",
    index: 2,
    number: "03",
    title: "AI automations",
    summary:
      "Quiet assistants that read inbound emails, WhatsApp notes, and PDFs—drafting accurate replies for your team to approve.",
    screenLabel: "AI Automations",
    accent: "crimson",
    positionClass: "top-[272px] left-[1.4%] w-[23.2%]",
    path: "M 310 300 C 328 326, 348 270, 368 296",
    dashArray: "7 5 2 6",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-20",
    start: { x: 310, y: 300 },
    end: { x: 368, y: 296 },
  },
  {
    id: "operations",
    index: 3,
    number: "04",
    title: "Operations automation",
    summary:
      "Classical, reliable rules connecting your CRM, calendar, supplier portals, and invoicing with zero manual copy-pasting.",
    screenLabel: "Operations Automation",
    accent: "charcoal",
    positionClass: "top-[334px] right-0 w-[23.2%]",
    path: "M 968 362 L 938 362 Q 928 362 928 352 L 928 322 Q 928 312 918 312 L 892 312",
    dashArray: "10 6",
    strokeWidth: 2.1,
    flowClass: "anim-orbit-flow-16",
    start: { x: 968, y: 362 },
    end: { x: 892, y: 312 },
  },
];

const ACCENT_HEX: Record<OrbitItem["accent"], string> = {
  amber: "#F5A623",
  orange: "#E55217",
  crimson: "#C62032",
  charcoal: "#4A413F",
};

const STICKY_NAV_OFFSET = 72;

function OrbitBubble({
  item,
  isActive,
  onSelect,
  className,
}: {
  item: OrbitItem;
  isActive: boolean;
  onSelect: () => void;
  className?: string;
}) {
  const accentColor = ACCENT_HEX[item.accent];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isActive}
      className={cn(
        "group w-full cursor-pointer rounded-[12px] px-5 pt-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso",
        isActive
          ? "border border-espresso/12 bg-[var(--sunset-surface)] pb-5 shadow-[0_14px_34px_rgba(38,33,32,0.08)]"
          : "border border-transparent bg-[var(--sunset-surface)]/72 pb-4 shadow-[0_4px_16px_rgba(38,33,32,0.04)] hover:bg-[var(--sunset-surface)] hover:shadow-[0_8px_22px_rgba(38,33,32,0.06)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className={cn(
              "size-2 shrink-0 rounded-full transition-all duration-300",
              isActive ? "scale-110" : "bg-espresso/20 group-hover:bg-espresso/40",
            )}
            style={isActive ? { backgroundColor: accentColor } : undefined}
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
            "font-body text-[10px] font-semibold tracking-wider transition-colors",
            !isActive && "text-taupe/70",
          )}
          style={isActive ? { color: accentColor } : undefined}
        >
          {item.number}
        </span>
      </div>

      <div
        className={cn(
          "grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isActive ? "grid-rows-[1fr] pt-2.5 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="font-body text-body-sm leading-[1.6] text-terracotta">{item.summary}</p>
        </div>
      </div>
    </button>
  );
}

/**
 * Light architectural center screen (non-dominant black):
 * Replaces the heavy solid dark outer frame with a calm warm-stone bezel + crisp 2px sunset signal dot.
 */
function CenterScreen({ activeItem }: { activeItem: OrbitItem }) {
  const active = activeItem.id;
  const activeColor = ACCENT_HEX[activeItem.accent];

  return (
    <div className="relative w-full rounded-[16px] border border-espresso/12 bg-[var(--sunset-frame)] p-3 shadow-[0_24px_60px_rgba(38,33,32,0.11)] sm:p-3.5">
      {/* Subtle 2px OG Sunset top hairline across the bezel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full opacity-80"
        style={{ background: "var(--sunset-thread)" }}
      />

      {/* Minimal light window chrome */}
      <div className="mb-2.5 flex items-center justify-between px-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-espresso/18" />
          <span className="size-2 rounded-full bg-espresso/18" />
          <span className="size-2 rounded-full bg-espresso/18" />
        </div>
        <span className="font-body text-[11px] font-semibold text-terracotta">
          {activeItem.screenLabel}
        </span>
        <span
          className="size-2 rounded-full transition-colors duration-300"
          style={{ backgroundColor: activeColor }}
        />
      </div>

      {/* Inner luminous screen canvas */}
      <div className="relative h-[364px] overflow-hidden rounded-[11px] border border-espresso/8 bg-[var(--sunset-surface)] p-6 sm:p-7">
        {/* Scene 01: Websites & portals */}
        <div
          aria-hidden={active !== "websites"}
          className={cn(
            "flex h-full flex-col justify-between gap-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active === "websites"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-6 translate-y-3 opacity-0 sm:inset-7",
          )}
        >
          <div className="relative h-[196px] w-full overflow-hidden rounded-[9px]">
            <Image
              src="/assets/hero-group-3375-muted.jpg"
              alt="Clean studio website preview"
              fill
              sizes="540px"
              className="object-cover object-[50%_28%]"
            />
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-body text-[10px] font-semibold tracking-wide-caps text-coral uppercase">
                Client front door
              </p>
              <p className="mt-1 font-display text-[20px] leading-tight font-bold text-espresso">
                A site &amp; booking flow that feels like you.
              </p>
            </div>
            <span
              className="shrink-0 rounded-[5px] px-3.5 py-2 font-body text-caption font-semibold text-[#FFFDFB]"
              style={{ background: "linear-gradient(135deg, #F26A1E 0%, #DF4B16 100%)" }}
            >
              Book a visit
            </span>
          </div>
        </div>

        {/* Scene 02: Internal apps */}
        <div
          aria-hidden={active !== "apps"}
          className={cn(
            "flex h-full flex-col justify-between gap-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active === "apps"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-6 translate-y-3 opacity-0 sm:inset-7",
          )}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-body text-[10px] font-semibold tracking-wide-caps text-taupe uppercase">
                Team workspace
              </p>
              <p className="mt-0.5 font-display text-[19px] font-bold text-espresso">
                Today&apos;s active jobs
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1DA] px-3 py-1 font-body text-[11px] font-semibold text-[#8A4707]">
              <span className="size-1.5 rounded-full bg-[#F25E1B]" />
              Live · 3 open
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {[
              {
                job: "Amsterdam West · Site Survey",
                owner: "Field team",
                status: "In progress",
                tone: "amber",
              },
              {
                job: "Just Ride On · 4 Workshop Repairs",
                owner: "Workshop",
                status: "Ready",
                tone: "orange",
              },
              {
                job: "Q4 Sanitation Report · 42 Homes",
                owner: "Operations",
                status: "Synced",
                tone: "crimson",
              },
            ].map((row) => (
              <div
                key={row.job}
                className="flex items-center justify-between gap-3 rounded-[9px] bg-sand/70 px-4 py-3.5"
              >
                <div>
                  <p className="font-body text-[13px] font-semibold text-espresso">{row.job}</p>
                  <p className="font-body text-[11px] text-taupe">{row.owner}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 font-body text-[10.5px] font-semibold",
                    row.tone === "amber" && "bg-[#FDF1DA] text-[#8F4D08]",
                    row.tone === "orange" && "bg-[#FCE9E1] text-[#C94310]",
                    row.tone === "crimson" && "bg-[#FCE8EA] text-[#A81A2A]",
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
            "flex h-full flex-col justify-center gap-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active === "ai"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-6 translate-y-3 opacity-0 sm:inset-7",
          )}
        >
          <div className="rounded-[10px] bg-sand/75 p-4.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-[12px] font-semibold text-espresso">
                New customer email
              </span>
              <span className="font-body text-[11px] text-taupe">2 min ago</span>
            </div>
            <p className="mt-1.5 font-body text-body-sm leading-relaxed text-terracotta">
              &ldquo;Hey team — attached our floorplan PDF. Could you send an estimate and next
              available slot?&rdquo;
            </p>
          </div>

          <div className="rounded-[10px] border border-coral/25 bg-[var(--sunset-surface)] p-4.5 shadow-[0_8px_24px_rgba(38,33,32,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-body text-[11px] font-semibold text-coral">
                <span className="size-2 rounded-full bg-coral" />
                Ready for your review
              </span>
              <span
                className="rounded-[5px] px-3 py-1.5 font-body text-[10.5px] font-semibold text-[#FFFDFB]"
                style={{ background: "linear-gradient(135deg, #F26A1E 0%, #DF4B16 100%)" }}
              >
                Approve &amp; send
              </span>
            </div>
            <p className="mt-2.5 font-body text-body-sm leading-relaxed text-espresso">
              Hi Mark — based on your floorplan, the estimate is €2,450 and we can start Tuesday at
              09:00.
            </p>
          </div>
        </div>

        {/* Scene 04: Operations automation */}
        <div
          aria-hidden={active !== "operations"}
          className={cn(
            "flex h-full flex-col justify-center gap-3 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active === "operations"
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-6 translate-y-3 opacity-0 sm:inset-7",
          )}
        >
          <p className="font-body text-[10px] font-semibold tracking-wide-caps text-taupe uppercase">
            Running quietly in the background
          </p>
          {[
            {
              title: "New order synced to CRM",
              detail: "Customer details and specs saved automatically",
              time: "09:14",
              dot: "#F5A623",
            },
            {
              title: "Supplier portal claim filed",
              detail: "Warranty form completed without manual entry",
              time: "09:15",
              dot: "#E55217",
            },
            {
              title: "Invoice & calendar confirmed",
              detail: "Team notified and client confirmation sent",
              time: "09:15",
              dot: "#C62032",
            },
          ].map((event) => (
            <div
              key={event.title}
              className="flex items-center justify-between gap-3 rounded-[10px] bg-sand/70 px-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-[#FFFDFB]"
                  style={{ backgroundColor: event.dot }}
                >
                  ✓
                </span>
                <div>
                  <p className="font-display text-[14px] font-bold text-espresso">{event.title}</p>
                  <p className="font-body text-[11.5px] text-terracotta">{event.detail}</p>
                </div>
              </div>
              <span className="shrink-0 font-body text-[10.5px] text-taupe">{event.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SunsetWhatWeBuild() {
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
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

  const activeItem = ITEMS[activeIndex];

  return (
    <section
      id="what-we-build"
      ref={runwayRef}
      aria-labelledby="what-we-build-heading"
      className="bg-section-orbit relative scroll-mt-[72px] overflow-x-clip lg:h-[360vh]"
    >
      <div className="flex min-h-[calc(100vh-72px)] flex-col justify-center py-16 lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:py-0">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-5 px-5 md:px-10 xl:px-14">
          <header className="mx-auto flex max-w-[600px] flex-col items-center gap-2.5 text-center">
            <Eyebrow tone="coral">What we build</Eyebrow>
            <SectionHeading id="what-we-build-heading">
              Your business, quietly connected.
            </SectionHeading>
          </header>

          <div className="relative mx-auto hidden h-[516px] w-full max-w-[1260px] lg:block">
            <svg
              aria-hidden
              viewBox="0 0 1260 516"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
            >
              {ITEMS.map((item) => {
                const isActive = item.index === activeIndex;
                const stroke = ACCENT_HEX[item.accent];

                return (
                  <g key={item.id}>
                    <path
                      d={item.path}
                      fill="none"
                      stroke="rgba(38, 33, 32, 0.14)"
                      strokeWidth={Math.max(1.6, item.strokeWidth - 0.4)}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={item.dashArray}
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={item.path}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={item.strokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={item.dashArray}
                      vectorEffect="non-scaling-stroke"
                      className={cn(isActive && item.flowClass)}
                      style={{
                        opacity: isActive ? 1 : 0,
                        transition: "opacity 280ms ease",
                      }}
                    />
                    <circle
                      cx={item.start.x}
                      cy={item.start.y}
                      r={isActive ? 3.5 : 2.2}
                      fill={isActive ? stroke : "rgba(38, 33, 32, 0.18)"}
                      style={{ transition: "all 260ms ease" }}
                    />
                    <circle
                      cx={item.end.x}
                      cy={item.end.y}
                      r={isActive ? 4 : 2.2}
                      fill={isActive ? stroke : "rgba(38, 33, 32, 0.18)"}
                      style={{ transition: "all 260ms ease" }}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="absolute top-1/2 left-1/2 z-10 w-[41.6%] -translate-x-1/2 -translate-y-1/2">
              <CenterScreen activeItem={activeItem} />
            </div>

            {ITEMS.map((item) => (
              <div key={item.id} className={cn("absolute z-20", item.positionClass)}>
                <OrbitBubble
                  item={item}
                  isActive={activeIndex === item.index}
                  onSelect={() => selectIndex(item.index)}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5 lg:hidden">
            <CenterScreen activeItem={activeItem} />
            <div className="grid gap-3 sm:grid-cols-2">
              {ITEMS.map((item) => (
                <OrbitBubble
                  key={item.id}
                  item={item}
                  isActive={activeIndex === item.index}
                  onSelect={() => setActiveIndex(item.index)}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2">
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
                      isActive ? "w-7" : "w-2 bg-espresso/18 hover:bg-espresso/38",
                    )}
                    style={isActive ? { background: "var(--sunset-thread)" } : undefined}
                  />
                );
              })}
            </div>
            <span className="hidden font-body text-[11px] text-taupe lg:inline">
              Scroll or click any bubble ({activeIndex + 1} / {ITEMS.length})
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
