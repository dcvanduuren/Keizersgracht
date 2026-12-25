import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { SunsetPreviewShell } from "@/components/preview/sunset/sunset-preview-shell";
import { SunsetWhatWeBuild } from "@/components/preview/sunset/sunset-what-we-build";
import { SunsetWork } from "@/components/preview/sunset/sunset-work";

export const metadata: Metadata = {
  title: "OG Sunset Colorway Preview — Sunset Studio",
  robots: { index: false, follow: false },
};

export default function SunsetColorwayPreviewPage() {
  return (
    <SunsetPreviewShell>
      <Hero />
      <SunsetWhatWeBuild />
      <SunsetWork />
      <HowWeWork />
      <About />
      <Contact />
    </SunsetPreviewShell>
  );
}
