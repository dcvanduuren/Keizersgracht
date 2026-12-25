import { Asset } from "@/components/ui/asset";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoSlider } from "@/components/ui/photo-slider";
import { SectionHeading } from "@/components/ui/section-heading";
import { team, type TeamMember } from "@/data/team";

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article
      tabIndex={0}
      className="group relative flex h-[470px] flex-col justify-end overflow-hidden rounded-[9px] border border-border-hairline bg-sand shadow-card transition-transform duration-300 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 has-focus-visible:-translate-y-0.5 focus:outline-none lg:h-[430px]"
    >
      {/* Mobile (<lg): photo fills remaining flex height cleanly above the visible bio. Desktop (lg+): absolute above 92px hover sheet. */}
      <div className="relative min-h-0 flex-1 overflow-hidden bg-sand lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-[92px]">
        <PhotoSlider
          photos={member.photos}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          controlsClassName="lg:bottom-24"
        />
      </div>

      {/* Bottom sheet: bio visible cleanly by default on mobile (<lg); expands on hover/focus on desktop (lg+) */}
      <div className="relative z-10 flex min-h-[92px] flex-col justify-center bg-sand px-5 py-4 shadow-[0_-4px_16px_rgba(53,30,28,0.04)] transition-transform duration-300 ease-out">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="whitespace-nowrap font-display text-[18px] leading-snug font-bold tracking-name text-espresso">
              {member.name}
            </h3>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s LinkedIn profile`}
              title={`${member.name} on LinkedIn`}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-border-subtle/75 bg-canvas transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/45 hover:bg-[#0A66C2]/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso lg:size-7"
            >
              <Asset name="icon-linkedin" width={13} height={13} />
            </a>
          </div>
          <p
            className={`font-body text-badge font-semibold tracking-badge-caps uppercase ${
              member.disciplineTone === "coral" ? "text-coral" : "text-terracotta"
            }`}
          >
            {member.discipline}
          </p>

          {/* Visible by default on mobile (<lg); expands on hover/focus on desktop (lg+) */}
          <div className="grid grid-rows-[1fr] opacity-100 transition-all duration-300 ease-out lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100 lg:group-has-focus-visible:grid-rows-[1fr] lg:group-has-focus-visible:opacity-100">
            <div className="overflow-hidden">
              <p className="pt-2 font-body text-body-sm leading-[1.6] text-terracotta">{member.bio}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function About() {
  return (
    <section id="about" className="bg-section-aqua">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-16 md:gap-14 md:px-12 md:py-28 lg:grid-cols-[minmax(0,440px)_1fr] lg:items-stretch lg:gap-16 lg:px-16 xl:gap-24 xl:px-20">
        {/* Left column: left-aligned, concise and centered cleanly alongside the founder cards */}
        <div className="flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="coral">About us</Eyebrow>
            <SectionHeading className="max-w-[440px]">
              Based in Amsterdam. Working everywhere.
            </SectionHeading>
          </div>
          <p className="max-w-[420px] font-body text-body leading-body text-terracotta">
            Two engineers, no account managers, and no layers. You talk directly with the people
            designing your system and writing the code.
          </p>
        </div>

        {/* Right column: equal-height founder cards aligned cleanly to the right rail */}
        <div className="grid w-full max-w-[640px] items-stretch gap-5 sm:grid-cols-2 lg:ml-auto">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
