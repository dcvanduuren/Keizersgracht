"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { principles } from "@/data/principles";
import { cn } from "@/lib/cn";

export function HowWeWork() {
  const [activeStep, setActiveStep] = useState<string>("01");
  const activeIndex = principles.findIndex((p) => p.number === activeStep);
  const totalSteps = String(principles.length).padStart(2, "0");

  return (
    <section id="how-we-work" className="bg-section-coral">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:gap-14 md:px-12 md:py-32 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-20 lg:px-16 xl:gap-28 xl:px-20 xl:py-36">
        {/* Left column: Sticky left-aligned intro */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone="coral">How we work</Eyebrow>
          <SectionHeading>Practical software, built directly with your team.</SectionHeading>
          <p className="max-w-[420px] font-body text-body leading-body text-terracotta">
            Traditional consultancies sell long slide decks and six-month discovery phases. We work
            directly with the people using the tools, keeping things fast, focused, and free of
            corporate overhead.
          </p>
        </div>

        {/* Right column: Simplified 4-step vertical timeline without duplicate eyebrow or repeated step tags */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-end">
            <span className="font-body text-label font-semibold tracking-wide text-terracotta uppercase">
              Step {activeStep} of {totalSteps}
            </span>
          </div>

          <div className="relative flex flex-col">
            {principles.map((principle, index) => {
              const isActive = activeStep === principle.number;
              const isPast = index < activeIndex;
              const nextPrinciple = principles[index + 1];

              return (
                <div key={principle.number} className="group relative py-5 pl-9 sm:py-6">
                  {/* Spine segments: start cleanly on Node 01 and terminate cleanly on the last node */}
                  {index > 0 && (
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute top-0 left-[6px] h-[30px] w-[1.5px] -translate-x-1/2 transition-colors duration-300 sm:h-[34px]",
                        index <= activeIndex ? "bg-coral" : "bg-espresso/15",
                      )}
                    />
                  )}
                  {index < principles.length - 1 && (
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute top-[30px] bottom-0 left-[6px] w-[1.5px] -translate-x-1/2 transition-colors duration-300 sm:top-[34px]",
                        index < activeIndex ? "bg-coral" : "bg-espresso/15",
                      )}
                    />
                  )}

                  {/* Timeline node marker */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute top-[30px] left-[6px] z-10 -translate-x-1/2 -translate-y-1/2 rounded-[3px] transition-all duration-300 sm:top-[34px]",
                      isActive
                        ? "size-2.5 bg-coral"
                        : isPast
                        ? "size-2 bg-coral/80"
                        : "size-2 bg-espresso/25 group-hover:bg-terracotta",
                    )}
                  />

                  {/* Single clean step row: numeral + title + toggle */}
                  <button
                    type="button"
                    onClick={() => setActiveStep(principle.number)}
                    aria-expanded={isActive}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={cn(
                          "shrink-0 font-display text-[14px] font-bold tracking-brand transition-colors duration-200",
                          isActive
                            ? "text-coral"
                            : isPast
                            ? "text-terracotta"
                            : "text-terracotta/60 group-hover:text-espresso",
                        )}
                      >
                        {principle.number}
                      </span>
                      <h3
                        className={cn(
                          "font-display text-[18px] leading-snug font-bold tracking-principle transition-colors duration-200",
                          isActive
                            ? "text-espresso"
                            : "text-espresso/85 group-hover:text-espresso",
                        )}
                      >
                        {principle.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden
                      className={cn(
                        "inline-block shrink-0 font-mono text-base leading-none font-light transition-transform duration-200",
                        isActive
                          ? "rotate-45 text-coral"
                          : "text-terracotta/45 group-hover:text-espresso",
                      )}
                    >
                      +
                    </span>
                  </button>

                  {/* Smooth collapsible explanation */}
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      isActive
                        ? "grid-rows-[1fr] pt-3 pb-1 opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden pl-8">
                      <p className="max-w-[520px] font-body text-body-sm leading-[1.75] text-terracotta">
                        {principle.body}
                      </p>

                      {nextPrinciple && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveStep(nextPrinciple.number);
                          }}
                          className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 font-body text-label font-bold tracking-button text-coral uppercase transition-all hover:translate-y-0.5 hover:text-espresso md:mt-4 md:min-h-0"
                        >
                          Next step
                          <span aria-hidden>↓</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
