import { Badge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectSection } from "@/components/sections/project-section";
import { SunsetAdminIntakeDiagram } from "./diagrams/admin-intake-diagram";
import { SunsetSwgSurveyDiagram } from "./diagrams/swg-survey-diagram";
import { SunsetWarrantyClaimsDiagram } from "./diagrams/warranty-claims-diagram";

const sunsetProjects = [
  {
    id: "admin-drafts",
    eyebrow: "01 — Customer automation",
    eyebrowTone: "coral" as const,
    title: "Turning customer messages into ready-to-send replies.",
    description:
      "We build custom AI agents for companies that automate their inbound client communications. Whether inquiries arrive via email, WhatsApp, or web forms, our agents handle the admin legwork—analyzing intent, cross-checking live schedules and pricing rules, and preparing accurate drafts for your team to review and send in one click.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-coral",
    tags: (
      <>
        <Badge variant="tagCoral">AI</Badge>
        <Badge variant="tagCoral">Dev</Badge>
      </>
    ),
    diagram: <SunsetAdminIntakeDiagram />,
  },
  {
    id: "clean-water",
    eyebrow: "02 — Custom software development",
    eyebrowTone: "coral" as const,
    title: "Measuring sanitation impact across rural Indonesia.",
    description:
      "We built the field census app for Safe Water Gardens (SWG), enabling both their team and the Indonesian government to monitor household participation, water quality, and long-term sanitation health.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-aqua",
    tags: (
      <>
        <Badge variant="tagAqua">Dev</Badge>
        <Badge variant="tagAqua">Data</Badge>
      </>
    ),
    diagram: <SunsetSwgSurveyDiagram />,
  },
  {
    id: "price-tool",
    eyebrow: "03 — Process automation",
    eyebrowTone: "terracotta" as const,
    title: "Eliminating manual warranty forms for e-bike workshops.",
    description:
      "When suppliers lack an API, mechanics and admin staff end up spending hours copy-pasting repair logs into external brand portals to order replacement parts and claim warranty payouts. For Just Ride On, we automated the entire form-filling workflow—turning completed workshop tickets into submitted supplier claims and reimbursements automatically.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-stone",
    tags: (
      <>
        <Badge variant="tagSand">Data</Badge>
        <Badge variant="tagSand">Dev</Badge>
      </>
    ),
    diagram: <SunsetWarrantyClaimsDiagram />,
  },
];

export function SunsetWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-[72px] bg-canvas">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 py-16 md:gap-14 md:px-10 md:py-24 xl:px-16">
        <header className="flex max-w-[640px] flex-col gap-6">
          <Eyebrow tone="coral">Case studies</Eyebrow>
          <SectionHeading id="work-heading">What we&rsquo;re most proud of.</SectionHeading>
        </header>
        <div className="flex flex-col gap-6 md:gap-8">
          {sunsetProjects.map(({ id, diagram, ...project }) => (
            <ProjectSection key={id} {...project}>
              {diagram}
            </ProjectSection>
          ))}
        </div>
      </div>
    </section>
  );
}
