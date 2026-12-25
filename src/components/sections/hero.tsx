import { Button } from "@/components/ui/button";
import { PhotoSlider, type Photo } from "@/components/ui/photo-slider";
import { LogoBanner } from "./logo-banner";

const heroPhotos: Photo[] = [
  { src: "/assets/hero-group-3375-muted.jpg", alt: "Kilan van Loo and Cheremy Pongajow at a café table" },
];

export function Hero() {
  return (
    <section id="top" className="relative">
      {/* Glow layers extend behind the sticky nav at the top of the page. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[72px] bottom-0 bg-hero-glows" />

      {/* Hero Viewport */}
      <div className="relative mx-auto flex flex-col justify-center pt-4 pb-8 md:pt-8 md:pb-10 lg:min-h-[calc(100vh-72px)] lg:min-h-[calc(100svh-72px)] lg:py-16">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-8 px-5 md:gap-12 md:px-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-stretch lg:gap-16 lg:px-16 xl:gap-24 xl:px-20">
          {/* Left column: left-aligned, optically centered and scaled cleanly alongside the café photo */}
          <div className="flex flex-col justify-center gap-7 lg:gap-9 lg:pb-8">
            <h1 className="intro-reveal-d1 font-display text-[36px] leading-[1.09] font-bold tracking-tight-hero text-espresso sm:text-[52px] lg:text-[clamp(44px,4.35vw,64px)]">
              The tech company
              <br className="hidden lg:inline" /> built for small
              <br className="hidden lg:inline" /> businesses.
            </h1>

            <p className="intro-reveal-d1 max-w-[460px] font-body text-[17px] leading-[1.6] text-terracotta sm:text-[19px] sm:leading-[1.65]">
              Custom software, automations, and AI, built around how your team already operates.
            </p>

            <div className="intro-reveal-d2 flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Button href="#contact" className="w-full sm:w-auto">
                Grab a coffee with us
              </Button>
              <a
                href="#work"
                className="group/work inline-flex min-h-[44px] items-center gap-2 font-body text-body font-semibold text-terracotta transition-colors hover:text-espresso"
              >
                <span className="border-b border-terracotta/35 pb-0.5 transition-colors group-hover/work:border-coral">
                  See our work
                </span>
                <span
                  aria-hidden
                  className="inline-block text-coral transition-transform duration-200 ease-out group-hover/work:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* Right column: café photo anchored cleanly on the right rail */}
          <div className="intro-reveal-d3 flex w-full max-w-[530px] flex-col gap-3 lg:ml-auto">
            <div className="group/photo relative aspect-[1200/1230] w-full overflow-hidden rounded-[9px] shadow-card lg:aspect-[517/530]">
              <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/photo:scale-[1.018]">
                <PhotoSlider
                  photos={heroPhotos}
                  preload
                  sizes="(min-width: 1024px) 517px, (min-width: 768px) 70vw, 100vw"
                />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[9px] border border-border-hairline"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-0.5 font-body text-caption text-terracotta">
              <a
                href="#contact"
                className="group/coffee inline-flex items-center gap-2 transition-colors hover:text-espresso"
              >
                <svg
                  aria-hidden
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 overflow-visible text-coral transition-transform duration-300 ease-out group-hover/coffee:-translate-y-0.5 group-hover/coffee:-rotate-6"
                >
                  <path d="M2.5 6.5h8.5v4a3.5 3.5 0 0 1-3.5 3.5H6a3.5 3.5 0 0 1-3.5-3.5v-4Z" />
                  <path d="M11 7.5h1.5a1.5 1.5 0 0 1 0 3H11" />
                  <path className="anim-coffee-steam" d="M5 3.8c0-.8.7-1 .7-1.8" />
                  <path className="anim-coffee-steam-delayed" d="M8 3.8c0-.8.7-1 .7-1.8" />
                </svg>
                <span>Coffee&apos;s on us if you&apos;re nearby.</span>
              </a>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-body text-micro font-semibold tracking-badge-caps text-taupe uppercase">
                <span aria-hidden className="anim-live-pulse size-1.5 rounded-full bg-coral" />
                Amsterdam
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* First thing seen when scrolling down from the hero */}
      <LogoBanner />
    </section>
  );
}
