import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_EMAIL } from "@/data/site";
import { ContactForm } from "./contact-form";

const highlights = [
  "Speak directly with Kilan & Cheremy",
  "Coffee in Amsterdam or a quick call",
  "Reply within one business day",
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-[72px] bg-canvas">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 md:px-12 md:py-32 lg:px-16 xl:px-20">
        <div className="bg-gradient-contact-card overflow-hidden rounded-[9px] border border-border-hairline shadow-card">
          <div className="grid items-center gap-8 px-5 py-8 sm:gap-12 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-stretch lg:gap-16 lg:px-16 lg:py-16 xl:gap-24 xl:px-20 xl:py-20">
            {/* Left column: simple, warm, approachable invite with low word density */}
            <div className="flex flex-col justify-between gap-7 sm:gap-10 lg:py-2">
              <div className="flex flex-col gap-3.5 sm:gap-5">
                <Eyebrow tone="coral">Start a conversation</Eyebrow>
                <SectionHeading
                  id="contact-heading"
                  className="max-w-[540px] text-[26px] leading-[1.18] sm:text-h1 sm:leading-h1"
                >
                  <span className="block text-terracotta/75">Want to work with us?</span>
                  <span className="block text-espresso">We&rsquo;d love to hear from you.</span>
                </SectionHeading>
              </div>

              <ul className="flex flex-col gap-3">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-body text-body text-espresso/85"
                  >
                    <span
                      aria-hidden
                      className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-canvas/85 text-[11px] font-bold text-espresso"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-body text-body-sm text-terracotta">
                Or email us directly at{" "}
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="font-semibold text-espresso underline decoration-coral/60 underline-offset-4 transition-colors hover:text-coral"
                >
                  {SITE_EMAIL}
                </a>
              </p>
            </div>

            {/* Right column: compact, inviting contact form */}
            <div className="w-full lg:self-center">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
