export type Principle = {
  number: string;
  tag: string;
  title: string;
  body: string;
  badge: "coral" | "aqua" | "terracotta";
};

export const principles: Principle[] = [
  {
    number: "01",
    tag: "Discovery",
    title: "Direct conversation.",
    body: "No sales pitches or slide decks. We start with an honest conversation about your bottlenecks to see where custom software or AI makes practical sense.",
    badge: "coral",
  },
  {
    number: "02",
    tag: "Scope",
    title: "Map the workflow and prototype fast.",
    body: "We look closely at how your team works day to day, find where hours are lost, and scope a focused prototype you can test in weeks.",
    badge: "aqua",
  },
  {
    number: "03",
    tag: "Testing",
    title: "Build and test with real data.",
    body: "We build with your actual data and share early demos so your team gets hands-on access right away and shapes the tool as we go.",
    badge: "coral",
  },
  {
    number: "04",
    tag: "Launch",
    title: "Fit into your tools and stay close.",
    body: "We deploy directly into your existing setup with clean documentation, then stay involved to monitor performance and evolve it as your team grows.",
    badge: "terracotta",
  },
];
