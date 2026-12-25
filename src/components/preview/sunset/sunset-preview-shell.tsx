"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import "./sunset-preview.css";
import {
  SunsetFooter,
  SunsetIterationDock,
  SunsetNavbar,
  type BasePreset,
  type FlowPreset,
  type InkPreset,
} from "./sunset-chrome";

export function SunsetPreviewShell({ children }: { children: ReactNode }) {
  const [base, setBase] = useState<BasePreset>("warm-chalk");
  const [flow, setFlow] = useState<FlowPreset>("whisper");
  const [ink, setInk] = useState<InkPreset>("soft-charcoal");

  return (
    <div
      className="sunset-og-preview"
      data-base={base}
      data-flow={flow}
      data-ink={ink}
    >
      <SunsetNavbar />
      <main>{children}</main>
      <SunsetFooter />
      <SunsetIterationDock
        base={base}
        flow={flow}
        ink={ink}
        onBaseChange={setBase}
        onFlowChange={setFlow}
        onInkChange={setInk}
      />
    </div>
  );
}
