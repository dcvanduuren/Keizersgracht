import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoSlider, type Photo } from "@/components/ui/photo-slider";
import { TeamDots } from "@/components/ui/team-dots";
import { LogoBanner } from "./logo-banner";

const heroPhotos: Photo[] = [
  { src: "/assets/hero-group-3375-muted.jpg", alt: "Kilan van Loo and Cheremy Pongajow at a café table" },
];

export function Hero() {
  return (
    <section id="top" className="relative">
      {/* Glow layers extend behind the sticky nav at the top of the page. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[72px] bottom-0 bg-hero-glows" />

      {/* Hero Viewport: clean 2-column desktop lockup, natural reading order on mobile */}
      <div className="relative mx-auto flex min-h-[calc(100vh-72px)] min-h-[calc(100svh-72px)] flex-col justify-center pt-6 pb-8 lg:py-12">
        <div className="intro-reveal mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16 xl:px-16">
          {/* Left column: Eyebrow → Headline → Subtitle → CTA + Supporting Note */}
          <div className="flex flex-col gap-6 lg:gap-7">
            <Eyebrow wide>AI · Automations · Software</Eyebrow>

            <h1 className="font-display text-[length:min(44px,calc((100vw_-_40px)*0.111))] leading-hero font-bold tracking-tight-hero text-balance text-espresso sm:text-[56px] lg:text-[clamp(48px,4.7vw,72px)]">
              The tech company built for small businesses.
            </h1>

            <p className="max-w-[560px] font-body text-[18px] leading-[1.55] text-terracotta sm:text-[20px]">
              Custom software, automations, and AI, built around how your team already operates.
            </p>

            <div className="flex flex-col gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button href="#contact">Grab a coffee with us</Button>
                <p className="font-body text-body-sm leading-[1.5] text-terracotta">
                  Coffee&apos;s on us — meet in Amsterdam or jump on a quick call.
                </p>
              </div>
              <TeamDots tight>
                A team of two people means direct communication and real flexibility.
              </TeamDots>
            </div>
          </div>

          {/* Right column: Founders Photo */}
          <div>
            {/* Slightly wider frame fitted for R0003375 so both heads stay centered and right arm is not clipped */}
            <div className="relative aspect-[1200/1230] w-full overflow-hidden rounded-[3px] shadow-card lg:aspect-[517/530]">
              <div className="absolute inset-0">
                <PhotoSlider
                  photos={heroPhotos}
                  preload
                  sizes="(min-width: 1024px) 517px, (min-width: 768px) 70vw, 100vw"
                />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[3px] border border-border-hairline"
              />
            </div>
          </div>
        </div>
      </div>

      {/* First thing seen when scrolling down from the hero */}
      <LogoBanner />
    </section>
  );
}
