import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, type ServiceId } from "@/data/services";
import { cn } from "@/lib/cn";
import { ServiceIllustration } from "./service-illustration";

const tints: Record<ServiceId, string> = {
  ai: "bg-coral/15",
  operations: "bg-aqua/35",
  partner: "bg-[#D7C8C3]/55",
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-section-orbit"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 py-16 md:gap-14 md:px-12 md:py-28 lg:px-16 xl:px-20">
        <header className="flex max-w-[640px] flex-col gap-4 md:gap-5">
          <Eyebrow tone="coral">Services</Eyebrow>
          <SectionHeading id="services-heading">How we can help your business.</SectionHeading>
          <p className="max-w-[520px] font-body text-body-lg leading-[1.65] text-terracotta">
            Start with one task that takes up too much time, or bring us in as your long-term
            partner.
          </p>
        </header>

        <ul className="grid gap-5 md:gap-6 lg:grid-cols-3">
          {services.map(({ id, title, summary, tasks }) => (
            <li
              key={id}
              className="grid overflow-hidden rounded-[9px] border border-border-hairline bg-canvas shadow-card md:grid-cols-2 lg:row-span-3 lg:grid-cols-1 lg:grid-rows-subgrid lg:gap-0"
            >
              <div
                className={cn("flex items-center px-3 py-5 md:row-span-2 lg:row-span-1", tints[id])}
              >
                <ServiceIllustration id={id} />
              </div>
              <div className="flex flex-col gap-2.5 px-5 pt-6 md:px-7 md:pt-7">
                <h3 className="font-display text-h3 leading-tight font-bold tracking-tight-h2 text-espresso">
                  {title}
                </h3>
                <p className="font-body text-body leading-[1.65] text-terracotta">{summary}</p>
              </div>
              <ul className="flex flex-col gap-2.5 px-5 pt-5 pb-7 font-body text-body text-espresso md:px-7">
                {tasks.map((task) => (
                  <li key={task} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-[2px] bg-coral" />
                    {task}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <a
          href="#work"
          className="inline-flex min-h-[44px] w-fit items-center gap-2 font-body text-body font-semibold text-terracotta transition-colors hover:text-espresso"
        >
          <span className="border-b border-terracotta/35 pb-0.5">See what this looks like in practice</span>
          <span aria-hidden className="text-coral">↓</span>
        </a>
      </div>
    </section>
  );
}
