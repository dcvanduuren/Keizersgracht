"use client";

import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";

export function ProjectSection({
  eyebrow,
  eyebrowTone,
  title,
  description,
  descriptionClassName,
  tags,
  gradientClassName,
  children,
}: {
  eyebrow: string;
  eyebrowTone: "coral" | "terracotta";
  title: string;
  description: string;
  descriptionClassName: string;
  tags: ReactNode;
  gradientClassName: string;
  /** The diagram. */
  children: ReactNode;
}) {
  const { ref, hasEntered } = useInView(0.12);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      <article
        className={cn(
          "overflow-hidden rounded-[9px] border border-border-hairline shadow-card transition-shadow duration-300 hover:shadow-[0px_14px_32px_0px_rgba(53,30,28,0.1)]",
          gradientClassName,
        )}
      >
        {/* Below md the text column dissolves, so the diagram can sit between title and description. */}
        <div className="flex flex-col md:grid xl:grid-cols-[1fr_2fr]">
          <div className="contents md:flex md:flex-col md:justify-between md:gap-10 md:px-10 md:pt-12 md:pb-8 xl:min-h-[480px] xl:py-14 xl:pr-10 xl:pl-12">
            <header className="flex flex-col gap-3 max-md:px-5 max-md:pt-6 max-md:pb-4">
              <Eyebrow tone={eyebrowTone} className="tracking-eyebrow">
                {eyebrow}
              </Eyebrow>
              <h2 className="font-display text-[28px] leading-h2 font-bold tracking-tight-h2 text-espresso sm:text-h2">
                {title}
              </h2>
            </header>
            <div className="flex flex-col gap-4 max-md:order-last max-md:px-5 max-md:pb-6">
              <p className={cn("font-body text-body-sm leading-[1.65]", descriptionClassName)}>{description}</p>
              <div className="flex gap-2">{tags}</div>
            </div>
          </div>
          <div className="min-w-0 xl:flex xl:items-center">
            <div className="w-full">{children}</div>
          </div>
        </div>
      </article>
    </div>
  );
}
