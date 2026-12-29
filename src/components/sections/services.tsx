"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, type Service, type ServiceId } from "@/data/services";
import { cn } from "@/lib/cn";
import { ServiceIllustration } from "./service-illustration";

const NAV_HEIGHT = 72;
/** Keep in sync with the `runway` variant in globals.css. */
const RUNWAY_QUERY = "(min-width: 1024px) and (min-height: 640px)";
/** The last service is reached early, so it stays in view before the section scrolls away. */
const LAST_STEP_AT = 0.84;
const LAST_INDEX = services.length - 1;

const accents: Record<
  ServiceId,
  {
    tint: string;
    dot: string;
    stroke: string;
    /** Gentle curved path in viewBox="0 0 112 36" from card edge (0, 18) -> screen bezel */
    path: string;
    endY: number;
    dashArray: string;
    strokeWidth: number;
    flowClass: "anim-orbit-flow-16" | "anim-orbit-flow-20";
  }
> = {
  ai: {
    tint: "bg-coral/15",
    dot: "bg-coral",
    stroke: "#FF6037",
    // Gentle downward glide with round dots
    path: "M 0 18 C 44 18, 64 29, 112 29",
    endY: 29,
    dashArray: "1 7",
    strokeWidth: 2.3,
    flowClass: "anim-orbit-flow-16",
  },
  operations: {
    tint: "bg-aqua/35",
    dot: "bg-[#6FA9AD]",
    stroke: "#6FA9AD",
    // Subtle soft S-wave with short pill dashes
    path: "M 0 18 C 36 8, 76 26, 112 16",
    endY: 16,
    dashArray: "5 5",
    strokeWidth: 2,
    flowClass: "anim-orbit-flow-20",
  },
  partner: {
    tint: "bg-[#D7C8C3]/55",
    dot: "bg-espresso",
    stroke: "#351E1C",
    // Gentle upward curve with spaced medium dashes
    path: "M 0 18 C 46 18, 66 7, 112 7",
    endY: 7,
    dashArray: "9 7",
    strokeWidth: 2,
    flowClass: "anim-orbit-flow-16",
  },
};

function ServiceCard({
  service: { id, title, summary },
  isActive,
  onSelect,
}: {
  service: Service;
  isActive: boolean;
  onSelect: () => void;
}) {
  const accent = accents[id];

  return (
    <li
      className={cn(
        "group relative rounded-[9px] border px-5 py-4 transition-[background-color,border-color,box-shadow] duration-300",
        isActive
          ? "border-espresso/15 bg-canvas shadow-[0_14px_34px_rgba(53,30,28,0.09)]"
          : "border-transparent bg-canvas/70 hover:bg-canvas",
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onSelect}
          aria-expanded={isActive}
          className={cn(
            "flex w-full cursor-pointer items-center gap-2.5 text-left font-display text-[18px] leading-snug font-bold tracking-tight-h2 outline-none after:absolute after:inset-0 after:rounded-[9px] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-espresso",
            isActive ? "text-espresso" : "text-espresso/75 group-hover:text-espresso",
          )}
        >
          <span
            aria-hidden
            className={cn("size-2 shrink-0 rounded-[2px]", isActive ? accent.dot : "bg-espresso/20")}
          />
          {title}
        </button>
      </h3>
      <div
        className={cn(
          "grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isActive ? "grid-rows-[1fr] pt-2 opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <p className="overflow-hidden font-body text-body leading-[1.65] text-terracotta">{summary}</p>
      </div>
      {/* Subtle gently curved connector bridging the open gap into the screen bezel */}
      <svg
        aria-hidden
        viewBox="0 0 112 36"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[10.5px] left-[calc(100%+1px)] h-[36px] w-20 overflow-visible xl:w-28"
      >
        <path
          d={accent.path}
          fill="none"
          stroke={isActive ? accent.stroke : "rgba(53,30,28,0.18)"}
          strokeWidth={isActive ? accent.strokeWidth : Math.max(1.6, accent.strokeWidth - 0.35)}
          strokeLinecap="round"
          strokeDasharray={accent.dashArray}
          vectorEffect="non-scaling-stroke"
          className={cn("transition-colors duration-300", isActive && accent.flowClass)}
        />
        <circle
          cx={0}
          cy={18}
          r={isActive ? 3 : 2}
          fill={isActive ? accent.stroke : "rgba(53,30,28,0.22)"}
          className="transition-all duration-300"
        />
        <circle
          cx={112}
          cy={accent.endY}
          r={isActive ? 3.5 : 2}
          fill={isActive ? accent.stroke : "rgba(53,30,28,0.22)"}
          className="transition-all duration-300"
        />
      </svg>
    </li>
  );
}

function ServiceScreen({
  activeIndex,
  onSwipe,
}: {
  activeIndex: number;
  onSwipe: (direction: -1 | 1) => void;
}) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = ({ touches }: TouchEvent) => {
    touchStart.current =
      touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const handleTouchEnd = ({ changedTouches }: TouchEvent) => {
    if (!touchStart.current) return;
    const dx = changedTouches[0].clientX - touchStart.current.x;
    const dy = changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) onSwipe(dx < 0 ? 1 : -1);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="w-full touch-pan-y rounded-[9px] bg-espresso p-2.5 shadow-[0_26px_64px_rgba(53,30,28,0.16)] md:p-3.5"
    >
      <div aria-hidden className="mb-2.5 flex items-center gap-1.5 px-1.5">
        <span className="size-2 rounded-full bg-canvas/25" />
        <span className="size-2 rounded-full bg-canvas/25" />
        <span className="size-2 rounded-full bg-canvas/25" />
      </div>
      <div className="grid overflow-hidden rounded-[6px] bg-canvas">
        {services.map(({ id, title, summary, tasks }, i) => (
          <div
            key={id}
            inert={i !== activeIndex}
            className={cn(
              "flex flex-col transition-opacity duration-300 [grid-area:1/1] motion-reduce:transition-none",
              i !== activeIndex && "opacity-0",
            )}
          >
            <div className={cn("flex items-center justify-center px-3 py-4 md:py-8", accents[id].tint)}>
              <ServiceIllustration id={id} />
            </div>
            <div className="flex flex-col gap-3.5 px-4 py-5 md:px-7 md:py-6">
              <div className="flex flex-col gap-1.5 lg:hidden">
                <h3 className="font-display text-[20px] leading-tight font-bold tracking-tight-h2 text-espresso">
                  {title}
                </h3>
                <p className="font-body text-body-sm leading-[1.6] text-terracotta">{summary}</p>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-espresso md:text-body">
                {tasks.map((task) => (
                  <li key={task} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-[2px] bg-coral" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * From lg: the section stays in place while scrolling steps through the services.
 * Below lg, or in very short windows: visitors tap or swipe, and the page scrolls normally.
 */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const runway = window.matchMedia(RUNWAY_QUERY);

    const syncWithScroll = () => {
      const section = sectionRef.current;
      if (!section || !runway.matches) return;
      const { top, height } = section.getBoundingClientRect();
      const scrollable = height - (window.innerHeight - NAV_HEIGHT);
      const progress = Math.max(0, (NAV_HEIGHT - top) / scrollable);
      setActiveIndex(Math.min(LAST_INDEX, Math.floor((progress / LAST_STEP_AT) * services.length)));
    };

    syncWithScroll();
    window.addEventListener("scroll", syncWithScroll, { passive: true });
    window.addEventListener("resize", syncWithScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncWithScroll);
      window.removeEventListener("resize", syncWithScroll);
    };
  }, []);

  const select = (index: number) => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia(RUNWAY_QUERY).matches) {
      setActiveIndex(index);
      return;
    }
    const { top, height } = section.getBoundingClientRect();
    const scrollable = height - (window.innerHeight - NAV_HEIGHT);
    const progress = ((index + 0.5) / services.length) * LAST_STEP_AT;
    // Instant: the stage is pinned, so the jump itself is invisible.
    window.scrollTo({
      top: window.scrollY + top - NAV_HEIGHT + progress * scrollable,
      behavior: "instant",
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="bg-section-orbit runway:h-[240vh]"
    >
      <div className="py-16 md:py-28 runway:sticky runway:top-[72px] runway:flex runway:h-[calc(100vh-72px)] runway:items-center runway:py-0">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-8 px-5 md:gap-10 md:px-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-20 lg:px-16 xl:gap-28 xl:px-20">
          <div className="flex min-w-0 flex-col gap-7 md:gap-10">
            <header className="flex max-w-[640px] flex-col gap-3.5">
              <Eyebrow tone="coral">Services</Eyebrow>
              <SectionHeading id="services-heading">How we can help your business.</SectionHeading>
            </header>

            <div className="grid grid-cols-3 gap-1.5 lg:hidden">
              {services.map(({ id, shortTitle }, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={i === activeIndex}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-[6px] border px-1 font-body text-[12px] font-semibold whitespace-nowrap transition-colors duration-200 md:text-body-sm",
                    i === activeIndex
                      ? "border-espresso/25 bg-canvas text-espresso shadow-sm"
                      : "border-transparent bg-canvas/65 text-terracotta",
                  )}
                >
                  {shortTitle}
                </button>
              ))}
            </div>

            <ul className="hidden flex-col gap-6 lg:flex">
              {services.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  isActive={i === activeIndex}
                  onSelect={() => select(i)}
                />
              ))}
            </ul>
          </div>

          <ServiceScreen
            activeIndex={activeIndex}
            onSwipe={(direction) =>
              select(Math.min(LAST_INDEX, Math.max(0, activeIndex + direction)))
            }
          />
        </div>
      </div>
    </section>
  );
}
