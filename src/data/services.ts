export type ServiceId = "ai" | "operations" | "partner";

export type Service = {
  id: ServiceId;
  title: string;
  /** Fits a one-third-width tab on a phone. */
  shortTitle: string;
  summary: string;
  /** Typical tasks, kept generic: client stories belong in the case studies. */
  tasks: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "ai",
    title: "AI automations",
    shortTitle: "AI",
    summary:
      "AI reads what comes in and prepares the answer. Your team only does the final check.",
    tasks: [
      "Answering client emails and WhatsApps",
      "Turning complex technical reports into quotes",
      "Using your CRM to prepare the right reply",
    ],
  },
  {
    id: "operations",
    title: "Operations automation",
    shortTitle: "Operations",
    summary:
      "Repetitive work between your systems runs by itself, so nobody has to copy, chase or puzzle.",
    tasks: [
      "Filling in claims and supplier forms",
      "Putting together staff rosters",
      "Calculating prices and quotes online",
    ],
  },
  {
    id: "partner",
    title: "Your tech & AI partner",
    shortTitle: "Partner",
    summary:
      "We stay by your side and help you become AI native: a company where AI is part of everyday work.",
    tasks: [
      "Helping out with everyday tech questions",
      "Choosing AI tools that fit your business",
      "Getting your team comfortable with AI",
    ],
  },
];
