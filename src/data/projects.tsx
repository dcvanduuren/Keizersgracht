import { Badge } from "@/components/ui/badge";
import { AdminIntakeDiagram } from "@/components/sections/diagrams/admin-intake-diagram";
import { SwgAnswersDiagram } from "@/components/sections/diagrams/swg-answers-diagram";
import { WarrantyClaimsDiagram } from "@/components/sections/diagrams/warranty-claims-diagram";
import type { ReactNode } from "react";

export type Project = {
  id: string;
  eyebrow: string;
  eyebrowTone: "coral" | "terracotta";
  title: string;
  description: string;
  descriptionClassName: string;
  gradientClassName: string;
  tags: ReactNode;
  diagram: ReactNode;
};

export const projects: Project[] = [
  {
    id: "admin-drafts",
    eyebrow: "01 · AI automations",
    eyebrowTone: "coral",
    title: "Turning customer messages into ready-to-send replies.",
    description:
      "We specialise in AI customer support agents that automate inbound messages from WhatsApp, email, or online forms. To supercharge these agents, we connect them to all available tools, like a knowledge base, CRM, and previous client conversations.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-coral",
    tags: (
      <>
        <Badge variant="tagCoral">AI</Badge>
        <Badge variant="tagCoral">Dev</Badge>
      </>
    ),
    diagram: <AdminIntakeDiagram />,
  },
  {
    id: "clean-water",
    eyebrow: "02 · Internal apps",
    eyebrowTone: "terracotta",
    title: "Showing how villages really live with water and sanitation.",
    description:
      "A Safe Water Garden (SWG) is a sanitation system that thousands of Indonesian households depend on. We built the app surveyors have used to survey more than 10,000 families. Together with SWG, we give the Indonesian government and the companies that fund the gardens a clear picture of how accessible water is to local communities.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-aqua",
    tags: (
      <>
        <Badge variant="tagAqua">Dev</Badge>
        <Badge variant="tagAqua">Data</Badge>
      </>
    ),
    diagram: <SwgAnswersDiagram />,
  },
  {
    id: "price-tool",
    eyebrow: "03 · Operations automation",
    eyebrowTone: "terracotta",
    title: "Eliminating manual warranty forms for e\u2011bike workshops.",
    description:
      "When suppliers lack an API, mechanics and admin staff end up spending hours copy-pasting repair logs into external brand portals to order replacement parts and claim warranty payouts. For Just Ride On, we automated the entire form-filling workflow, turning completed workshop tickets into submitted supplier claims and reimbursements automatically.",
    descriptionClassName: "text-terracotta",
    gradientClassName: "bg-gradient-stone",
    tags: (
      <>
        <Badge variant="tagSand">Data</Badge>
        <Badge variant="tagSand">Dev</Badge>
      </>
    ),
    diagram: <WarrantyClaimsDiagram />,
  },
];
