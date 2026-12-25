"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "./diagram-frame";

/* ------------------------------------------------------------------ */
/* Types & Base Styling                                               */
/* ------------------------------------------------------------------ */

export type Mode = 0 | 1 | 2;
export type Phase = "input" | "routing" | "drafting";

const CARD_BASE =
  "flex flex-col justify-between rounded-[9px] border-[1.5px] border-[#ECECDC] bg-[#F5F4ED] shadow-card";

/* ------------------------------------------------------------------ */
/* Minimal Icons (1.5px Stroke)                                       */
/* ------------------------------------------------------------------ */

function GmailLogo() {
  return (
    <svg width="20" height="15" viewBox="52 42 88 66" role="img" aria-label="Gmail">
      <path fill="#4285F4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34A853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#FBBC04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#EA4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#C5221F" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

function WhatsAppLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" role="img" aria-label="WhatsApp">
      <path
        fill="#25D366"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
      />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="#733635" strokeWidth="1.5" />
      <path
        d="M5.5 3.5V2.5C5.5 1.95 5.95 1.5 6.5 1.5H9.5C10.05 1.5 10.5 1.95 10.5 2.5V3.5"
        stroke="#733635"
        strokeWidth="1.3"
      />
      <line x1="5.5" y1="7" x2="10.5" y2="7" stroke="#733635" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="5.5" y1="9.8" x2="8.5" y2="9.8" stroke="#733635" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Card 1 — Compact Vertical Flipping Request (Width ~145px)          */
/* ------------------------------------------------------------------ */

const REQUEST_MODES = [
  {
    header: <GmailLogo />,
    title: "Quote Request",
    question: "What is the price for this?",
  },
  {
    header: <WhatsAppLogo />,
    title: "Spot Inquiry",
    question: "When can I schedule a time with you?",
  },
  {
    header: (
      <>
        <div className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#ECECDC]/60">
          <ClipboardIcon />
        </div>
        <span className="font-body text-[9px] font-semibold tracking-wider text-[#733635] uppercase">
          WEB FORM
        </span>
      </>
    ),
    title: "New Lead",
    question: "Interested in a custom project.",
  },
] as const;

function RequestFace({ mode, className }: { mode: Mode; className?: string }) {
  const req = REQUEST_MODES[mode];

  return (
    <div
      className={cn(
        CARD_BASE,
        "h-full w-full p-3",
        className,
      )}
    >
      <div className="flex h-7 items-center justify-between">{req.header}</div>

      <div className="flex flex-col gap-0.5 pt-0.5">
        <p className="font-display text-[13px] leading-tight font-bold text-[#351E1C]">
          {req.title}
        </p>
      </div>

      {/* Single Clear Question Bubble */}
      <div className="rounded-[6px] bg-[#ECECDC]/45 p-2">
        <p className="font-body text-[11px] leading-snug font-medium text-[#351E1C]">
          &ldquo;{req.question}&rdquo;
        </p>
      </div>
    </div>
  );
}

function CompactRequestCard({
  activeMode,
  onToggle,
  className,
}: {
  activeMode: Mode;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Toggle incoming request"
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      className={cn("cursor-pointer outline-none [perspective:800px]", className)}
      style={{ width: 145, height: 156 }}
    >
      <div
        key={activeMode}
        className="card-vertical-flip h-full w-full motion-reduce:animate-none"
      >
        <RequestFace mode={activeMode} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 2 — Prominent AI Hub (Width 206px, Height 204px)              */
/* ------------------------------------------------------------------ */

const DYNAMIC_ROUTES = [
  { label: "Pricing & specs", mode: 0 as const },
  { label: "Live schedule & CRM", mode: 1 as const },
  { label: "Follow-up email flow", mode: 2 as const },
];

function CompactRoutingCard({
  activeMode,
  phase,
  onSelect,
  className,
}: {
  activeMode: Mode;
  phase: Phase;
  onSelect: (mode: Mode) => void;
  className?: string;
}) {
  const isRoutingActive = phase === "routing" || phase === "drafting";

  return (
    <div
      className={cn(CARD_BASE, "justify-start gap-2.5 p-3.5", className)}
      style={{ width: 206, height: 204 }}
    >
      {/* Header */}
      <div className="flex flex-col gap-0.5 border-b border-[#ECECDC] pb-1.5">
        <div className="flex items-center justify-between">
          <p className="font-display text-[14px] leading-tight font-bold text-[#351E1C]">
            AI Agent
          </p>
          <span className="flex h-1.5 w-1.5 rounded-full bg-[#A0C9CB] animate-pulse" />
        </div>
        <span className="font-body text-[10px] leading-tight text-[#733635]">
          Trained on team data
        </span>
      </div>

      {/* 4-Row Checklist */}
      <div className="flex flex-col gap-1.5">
        {/* Row 1: Permanent Knowledge base */}
        <div className="flex items-center gap-2 rounded-[6px] border border-[#ECECDC]/80 bg-[#ECECDC]/60 px-2 py-1.5">
          <span className="flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-[3px] border border-[#351E1C] bg-[#351E1C]">
            <svg width="6" height="5" viewBox="0 0 6 5" fill="none" aria-hidden>
              <path
                d="M1 2.5L2.5 4L5 1"
                stroke="#F5F4ED"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-body text-[10.5px] leading-tight font-semibold text-[#351E1C]">
            Knowledge base
          </span>
          <span className="ml-auto font-body text-[8.5px] font-medium tracking-wider text-[#733635] uppercase">
            core
          </span>
        </div>

        {/* Dynamic Rows 2, 3, 4 */}
        {DYNAMIC_ROUTES.map((r) => {
          const isActive = isRoutingActive && activeMode === r.mode;

          return (
            <button
              key={r.label}
              type="button"
              onClick={() => onSelect(r.mode)}
              className={cn(
                "flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-left outline-none transition-all duration-300",
                isActive
                  ? "border border-[#A0C9CB] bg-[#A0C9CB]/25 opacity-100 shadow-sm"
                  : "border border-[#C8C2B6]/50 opacity-75 hover:border-[#733635]/40 hover:opacity-100",
              )}
            >
              {/* 10x10px Checkbox */}
              <span
                className={cn(
                  "flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-[3px] border transition-all duration-200",
                  isActive
                    ? "border-[#351E1C] bg-[#351E1C]"
                    : "border-[#ECECDC] bg-[#ECECDC]",
                )}
              >
                {isActive && (
                  <svg width="6" height="5" viewBox="0 0 6 5" fill="none" aria-hidden>
                    <path
                      d="M1 2.5L2.5 4L5 1"
                      stroke="#F5F4ED"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>

              <span className="font-body text-[10.5px] leading-tight font-semibold text-[#351E1C]">
                {r.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 3 — Compact Ready Draft (Width 195px, Height 156px)           */
/* ------------------------------------------------------------------ */

const DRAFT_REPLIES = [
  "Hi there, based on your project specs, the estimated price comes to...",
  "Hi there, checking our schedule, we have spots available for you on...",
  "Hi there, reviewing your project details, our onboarding outline is...",
] as const;

function CompactDraftCard({
  activeMode,
  phase,
  onApprove,
  className,
}: {
  activeMode: Mode;
  phase: Phase;
  onApprove: () => void;
  className?: string;
}) {
  const currentReply = DRAFT_REPLIES[activeMode];
  const [typedChars, setTypedChars] = useState(0);
  const [isReviewActive, setIsReviewActive] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const nextTimer = setTimeout(() => {
      onApprove();
    }, 850);
    return () => clearTimeout(nextTimer);
  }, [sent, onApprove]);

  useEffect(() => {
    if (phase !== "drafting") {
      return;
    }

    let count = 0;
    let typeInterval: NodeJS.Timeout | null = null;
    let pulseStartTimer: NodeJS.Timeout | null = null;
    let pulseEndTimer: NodeJS.Timeout | null = null;

    typeInterval = setInterval(() => {
      count += 1;
      setTypedChars(count);
      if (count >= currentReply.length) {
        if (typeInterval) clearInterval(typeInterval);
        // Trigger pulse on Coral button right as sentence finishes typing (~2.1s)
        pulseStartTimer = setTimeout(() => {
          setIsReviewActive(true);
        }, 100);

        pulseEndTimer = setTimeout(() => {
          setIsReviewActive(false);
        }, 1500);
      }
    }, 30);

    return () => {
      if (typeInterval) clearInterval(typeInterval);
      if (pulseStartTimer) clearTimeout(pulseStartTimer);
      if (pulseEndTimer) clearTimeout(pulseEndTimer);
    };
  }, [activeMode, phase, currentReply]);

  return (
    <div
      className={cn(CARD_BASE, "justify-between p-3.5", className)}
      style={{ width: 195, height: 156 }}
    >
      <div className="flex flex-col gap-0.5 border-b border-[#ECECDC] pb-1">
        <p className="font-display text-[13px] leading-tight font-bold text-[#351E1C]">
          Ready Draft
        </p>
        <span className="font-body text-[10px] leading-tight text-[#733635]">
          Review &amp; send
        </span>
      </div>

      {/* Inner Draft Box with Typewritten Reply */}
      <div className="flex flex-col justify-start rounded-[6px] bg-[#ECECDC]/40 p-2 min-h-[58px]">
        {phase === "drafting" ? (
          <p className="font-body text-[10.5px] leading-[14px] font-medium text-[#351E1C]">
            <span>{currentReply.slice(0, typedChars)}</span>
            <span
              className="inline-block h-[10px] w-[2px] bg-[#351E1C] ml-0.5 align-baseline animate-pulse"
              aria-hidden
            />
          </p>
        ) : (
          <div className="flex h-full items-center gap-1.5 py-1 text-[#733635]/70">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#733635]/50 animate-pulse" />
            <span className="font-body text-[10px] italic">Awaiting AI routing...</span>
          </div>
        )}
      </div>

      {/* Bottom Action Button */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => {
            if (!sent) {
              setTypedChars(currentReply.length);
              setSent(true);
            }
          }}
          className={cn(
            "cursor-pointer rounded-[6px] px-2.5 py-1 font-body text-[10px] leading-none font-semibold uppercase tracking-wider text-[#F5F4ED] transition-all duration-200",
            sent
              ? "bg-[#351E1C] scale-100"
              : "bg-[#FF6037] hover:brightness-95",
            !sent && isReviewActive && "scale-105 ring-2 ring-[#FF6037]/50 shadow-sm brightness-105",
          )}
        >
          {sent ? "✓ Sent" : "Approve & Send"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile-Native Compact Flow (<md): Readable, Full-Width, Animated   */
/* ------------------------------------------------------------------ */

const MOBILE_CHANNELS = [
  { mode: 0 as const, label: "Quote", icon: <GmailLogo /> },
  { mode: 1 as const, label: "Schedule", icon: <WhatsAppLogo /> },
  { mode: 2 as const, label: "Web form", icon: <ClipboardIcon /> },
] as const;

function MobileDraftCard({
  activeMode,
  phase,
  onApprove,
}: {
  activeMode: Mode;
  phase: Phase;
  onApprove: () => void;
}) {
  const currentReply = DRAFT_REPLIES[activeMode];
  const [typedChars, setTypedChars] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const nextTimer = setTimeout(() => {
      onApprove();
    }, 850);
    return () => clearTimeout(nextTimer);
  }, [sent, onApprove]);

  useEffect(() => {
    if (phase !== "drafting") return;
    let count = 0;
    const typeInterval = setInterval(() => {
      count += 1;
      setTypedChars(count);
      if (count >= currentReply.length) {
        clearInterval(typeInterval);
      }
    }, 28);
    return () => clearInterval(typeInterval);
  }, [activeMode, phase, currentReply]);

  return (
    <div className={cn(CARD_BASE, "w-full gap-2.5 p-3.5")}>
      <div className="flex items-center justify-between gap-2 border-b border-[#ECECDC] pb-2">
        <div className="flex items-center gap-2">
          <p className="font-display text-[13.5px] leading-tight font-bold text-[#351E1C]">
            Ready Draft
          </p>
          <span className="font-body text-[11px] text-[#733635]">Review &amp; send</span>
        </div>
        {phase === "drafting" && (
          <span className="size-2 rounded-full bg-[#FF6037]" aria-hidden />
        )}
      </div>

      <div className="min-h-[54px] rounded-[6px] bg-[#ECECDC]/45 px-3 py-2.5">
        {phase === "drafting" ? (
          <p className="font-body text-[12px] leading-[1.5] font-medium text-[#351E1C]">
            <span>{currentReply.slice(0, typedChars)}</span>
            <span
              className="ml-0.5 inline-block h-[11px] w-[2px] animate-pulse bg-[#351E1C] align-baseline"
              aria-hidden
            />
          </p>
        ) : (
          <div className="flex items-center gap-2 py-1 text-[#733635]/75">
            <span className="inline-block size-1.5 animate-pulse rounded-full bg-[#733635]/50" />
            <span className="font-body text-[11.5px] italic">Awaiting AI routing…</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => {
            if (!sent) {
              setTypedChars(currentReply.length);
              setSent(true);
            }
          }}
          className={cn(
            "inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[6px] px-4 py-2 font-body text-[11px] leading-none font-semibold tracking-wider text-[#F5F4ED] uppercase transition-all duration-200",
            sent ? "bg-[#351E1C]" : "bg-[#FF6037] active:brightness-95",
          )}
        >
          {sent ? "✓ Sent" : "Approve & Send"}
        </button>
      </div>
    </div>
  );
}

function MobileVerticalSignal({ active }: { active: boolean }) {
  return (
    <div aria-hidden className="relative flex h-5 items-center justify-center">
      <span className="h-full border-l-[1.5px] border-dashed border-[#733635]/55" />
      <span
        className={cn(
          "absolute size-2 rounded-full border border-[#351E1C] bg-[#A0C9CB] transition-all duration-300",
          active ? "scale-100 opacity-100" : "scale-75 opacity-35",
        )}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Master Schematic Layout: Sequential Left-to-Right Wave Flow        */
/* ------------------------------------------------------------------ */

export function AdminIntakeDiagram() {
  const { ref, shouldAnimate } = useInView(0.2);
  const [activeMode, setActiveMode] = useState<Mode>(0);
  const [phase, setPhase] = useState<Phase>("input");
  const [cycleKey, setCycleKey] = useState(0);

  // 7.5s sequential wave cycle (starts on scroll into view, pauses off-screen)
  useEffect(() => {
    if (!shouldAnimate) return;

    // 1.5s: Phase 2 — AI Agent Routing at Card 2 (Connector 1 signal arrived)
    const routingTimer = setTimeout(() => {
      setPhase("routing");
    }, 1500);

    // 3.0s: Phase 3 — Drafting at Card 3 (Connector 2 signal arrived)
    const draftingTimer = setTimeout(() => {
      setPhase("drafting");
    }, 3000);

    // 7.5s: Loop advances to next mode
    const cycleTimer = setTimeout(() => {
      setActiveMode((m) => ((m + 1) % 3) as Mode);
      setPhase("input");
      setCycleKey((k) => k + 1);
    }, 7500);

    return () => {
      clearTimeout(routingTimer);
      clearTimeout(draftingTimer);
      clearTimeout(cycleTimer);
    };
  }, [activeMode, cycleKey, shouldAnimate]);

  const selectMode = (m: Mode) => {
    setActiveMode(m);
    setPhase("input");
    setCycleKey((k) => k + 1);
  };

  const toggle = () => {
    setActiveMode((m) => ((m + 1) % 3) as Mode);
    setPhase("input");
    setCycleKey((k) => k + 1);
  };

  // Canvas Geometry (960 x 480):
  // Centerline y = 240
  // Card 1: x = 137, w = 145 (ends at 282)
  // Gap 1: x = 282 -> 352 (length 70px)
  // Card 2: x = 352, w = 206 (ends at 558)
  // Gap 2: x = 558 -> 628 (length 70px)
  // Card 3: x = 628, w = 195 (ends at 823)
  const y = 240;

  return (
    <DiagramFrame
      containerRef={ref}
      label="An incoming client message is analyzed by an AI agent and prepared into a ready-to-send draft"
      desktop={
        <div className="relative flex h-[480px] w-[960px] items-center justify-center select-none bg-transparent">
          {/* Animated SVG Connector Lines */}
          <svg
            key={cycleKey}
            className="pointer-events-none absolute inset-0 h-[480px] w-[960px] overflow-visible"
            aria-hidden
          >
            <defs>
              <style>{`
                @keyframes intakeFlow {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                .intake-flow-line {
                  animation: intakeFlow 2s linear infinite;
                }
                @keyframes verticalFlip {
                  0% {
                    transform: perspective(600px) rotateX(-90deg) scale(0.92);
                    opacity: 0;
                  }
                  60% {
                    transform: perspective(600px) rotateX(6deg) scale(1.01);
                    opacity: 1;
                  }
                  100% {
                    transform: perspective(600px) rotateX(0deg) scale(1);
                    opacity: 1;
                  }
                }
                .card-vertical-flip {
                  animation: verticalFlip 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
                }
              `}</style>
            </defs>

            {/* ---------------- CONNECTOR 1: Card 1 -> Card 2 ---------------- */}

            {/* Conduit Base Dashed Line */}
            <line
              x1={282}
              y1={y}
              x2={352}
              y2={y}
              stroke="#733635"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              strokeOpacity="0.85"
              className="intake-flow-line"
            />

            {/* Active Conduit Glow Underlay (illuminates when data is in transit) */}
            <line
              x1={282}
              y1={y}
              x2={352}
              y2={y}
              stroke="#A0C9CB"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-opacity"
                values="0; 0; 0.7; 0.7; 0; 0"
                keyTimes="0; 0.08; 0.11; 0.19; 0.21; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </line>

            {/* Card 1 Exit Terminal & Launch Ripple at (282, y) */}
            <circle cx={282} cy={y} r="3.5" fill="#733635" />
            <circle cx={282} cy={y} fill="none" stroke="#A0C9CB" strokeWidth="2">
              <animate
                attributeName="r"
                values="3; 3; 14; 14; 3"
                keyTimes="0; 0.08; 0.13; 0.14; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.95; 0; 0"
                keyTimes="0; 0.08; 0.09; 0.135; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Card 2 Entry Terminal & Arrival Ripple at (352, y) */}
            <rect x={348} y={y - 4} width={8} height={8} rx={1.5} fill="#351E1C" />
            <circle cx={352} cy={y} fill="none" stroke="#A0C9CB" strokeWidth="2.5">
              <animate
                attributeName="r"
                values="3; 3; 18; 18; 3"
                keyTimes="0; 0.195; 0.25; 0.26; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 1; 0; 0"
                keyTimes="0; 0.195; 0.205; 0.255; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 1: Glowing Halo Aura */}
            <circle r="9" fill="#A0C9CB">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 282 240 L 352 240"
                keyTimes="0; 0.093; 0.20; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.6; 0.6; 0; 0"
                keyTimes="0; 0.09; 0.105; 0.19; 0.205; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 1: Lead Data Bead (Espresso core with sharp Aqua border) */}
            <circle r="4.5" fill="#351E1C" stroke="#A0C9CB" strokeWidth="2">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 282 240 L 352 240"
                keyTimes="0; 0.093; 0.20; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.09; 0.096; 0.198; 0.204; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 1: Trailing Satellite Bead 1 */}
            <circle r="3" fill="#A0C9CB">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 272 240 L 342 240"
                keyTimes="0; 0.107; 0.214; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.95; 0.95; 0; 0"
                keyTimes="0; 0.102; 0.115; 0.206; 0.216; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 1: Trailing Satellite Bead 2 */}
            <circle r="2" fill="#733635">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 264 240 L 334 240"
                keyTimes="0; 0.118; 0.225; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.8; 0.8; 0; 0"
                keyTimes="0; 0.113; 0.125; 0.218; 0.227; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* ---------------- CONNECTOR 2: Card 2 -> Card 3 ---------------- */}

            {/* Conduit Base Dashed Line */}
            <line
              x1={558}
              y1={y}
              x2={628}
              y2={y}
              stroke="#733635"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              strokeOpacity="0.85"
              className="intake-flow-line"
            />

            {/* Active Conduit Glow Underlay */}
            <line
              x1={558}
              y1={y}
              x2={628}
              y2={y}
              stroke="#A0C9CB"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-opacity"
                values="0; 0; 0.7; 0.7; 0; 0"
                keyTimes="0; 0.28; 0.31; 0.39; 0.41; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </line>

            {/* Card 2 Exit Terminal & Launch Ripple at (558, y) */}
            <circle cx={558} cy={y} r="3.5" fill="#733635" />
            <circle cx={558} cy={y} fill="none" stroke="#A0C9CB" strokeWidth="2">
              <animate
                attributeName="r"
                values="3; 3; 14; 14; 3"
                keyTimes="0; 0.28; 0.33; 0.34; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.95; 0; 0"
                keyTimes="0; 0.28; 0.29; 0.335; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Card 3 Entry Terminal & Arrival Ripple at (628, y) */}
            <rect x={624} y={y - 4} width={8} height={8} rx={1.5} fill="#351E1C" />
            <circle cx={628} cy={y} fill="none" stroke="#FF6037" strokeWidth="2.5">
              <animate
                attributeName="r"
                values="3; 3; 18; 18; 3"
                keyTimes="0; 0.395; 0.45; 0.46; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 1; 0; 0"
                keyTimes="0; 0.395; 0.405; 0.455; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 2: Glowing Halo Aura */}
            <circle r="9" fill="#351E1C">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 558 240 L 628 240"
                keyTimes="0; 0.293; 0.40; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.45; 0.45; 0; 0"
                keyTimes="0; 0.29; 0.305; 0.39; 0.405; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 2: Lead Data Bead (Espresso core with sharp Aqua border) */}
            <circle r="4.5" fill="#351E1C" stroke="#A0C9CB" strokeWidth="2">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 558 240 L 628 240"
                keyTimes="0; 0.293; 0.40; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.29; 0.296; 0.398; 0.404; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 2: Trailing Satellite Bead 1 */}
            <circle r="3" fill="#A0C9CB">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 548 240 L 618 240"
                keyTimes="0; 0.307; 0.414; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.95; 0.95; 0; 0"
                keyTimes="0; 0.302; 0.315; 0.406; 0.416; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* PACKET 2: Trailing Satellite Bead 2 */}
            <circle r="2" fill="#733635">
              <animateMotion
                dur="7.5s"
                repeatCount="indefinite"
                path="M 540 240 L 610 240"
                keyTimes="0; 0.318; 0.425; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0; 0; 0.8; 0.8; 0; 0"
                keyTimes="0; 0.313; 0.325; 0.418; 0.427; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>

          {/* Centered 3-Card Flow with Elevated Central Hub */}
          <div className="relative z-10 flex items-center" style={{ gap: 70 }}>
            <CompactRequestCard activeMode={activeMode} onToggle={toggle} />
            <CompactRoutingCard
              activeMode={activeMode}
              phase={phase}
              onSelect={selectMode}
            />
            <CompactDraftCard
              key={`${activeMode}-${phase}`}
              activeMode={activeMode}
              phase={phase}
              onApprove={toggle}
            />
          </div>
        </div>
      }
      mobile={
        <div className="mx-auto flex w-full max-w-[360px] flex-col items-stretch select-none">
          {/* Interactive channel switcher (thumb-sized tabs) */}
          <div className="mb-3 grid grid-cols-3 gap-1.5">
            {MOBILE_CHANNELS.map((ch) => {
              const isSelected = activeMode === ch.mode;
              return (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => selectMode(ch.mode)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border px-2 py-1.5 font-body text-[11px] font-semibold transition-all duration-200",
                    isSelected
                      ? "border-[#351E1C]/25 bg-[#F5F4ED] text-[#351E1C] shadow-sm"
                      : "border-transparent bg-[#F5F4ED]/65 text-[#733635]",
                  )}
                >
                  <span className="flex shrink-0 scale-90 items-center">{ch.icon}</span>
                  <span>{ch.label}</span>
                </button>
              );
            })}
          </div>

          {/* Step 1: Full-width Incoming Request */}
          <div className={cn(CARD_BASE, "w-full gap-2 p-3.5")}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {REQUEST_MODES[activeMode].header}
                <p className="font-display text-[13.5px] leading-tight font-bold text-[#351E1C]">
                  {REQUEST_MODES[activeMode].title}
                </p>
              </div>
              <span className="font-body text-[9.5px] font-semibold tracking-wider text-[#733635] uppercase">
                Inbound
              </span>
            </div>
            <div className="rounded-[6px] bg-[#ECECDC]/50 px-3 py-2">
              <p className="font-body text-[12px] leading-snug font-medium text-[#351E1C]">
                &ldquo;{REQUEST_MODES[activeMode].question}&rdquo;
              </p>
            </div>
          </div>

          <MobileVerticalSignal active={phase === "routing" || phase === "drafting"} />

          {/* Step 2: Compact Inline AI Agent Routing Strip */}
          <div className={cn(CARD_BASE, "w-full gap-2 px-3.5 py-3")}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="size-2 animate-pulse rounded-full bg-[#A0C9CB]" aria-hidden />
                <p className="font-display text-[13.5px] font-bold text-[#351E1C]">AI Agent</p>
              </div>
              <span className="font-body text-[10px] font-medium text-[#733635]">
                Trained on team data
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#ECECDC] bg-[#ECECDC]/70 px-2 py-1 font-body text-[10.5px] font-semibold text-[#351E1C]">
                <span aria-hidden>✓</span> Knowledge base
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 font-body text-[10.5px] font-semibold transition-all duration-300",
                  phase === "routing" || phase === "drafting"
                    ? "border-[#A0C9CB] bg-[#A0C9CB]/30 text-[#351E1C]"
                    : "border-[#C8C2B6]/60 bg-transparent text-[#733635]",
                )}
              >
                <span aria-hidden>{phase === "routing" || phase === "drafting" ? "✓" : "○"}</span>
                {DYNAMIC_ROUTES[activeMode].label}
              </span>
            </div>
          </div>

          <MobileVerticalSignal active={phase === "drafting"} />

          {/* Step 3: Full-width Live Ready Draft */}
          <MobileDraftCard
            key={`mobile-${activeMode}-${phase}`}
            activeMode={activeMode}
            phase={phase}
            onApprove={toggle}
          />
        </div>
      }
    />
  );
}
