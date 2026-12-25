"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "@/components/sections/diagrams/diagram-frame";
import { DownArrow } from "@/components/sections/diagrams/parts";

export type Mode = 0 | 1 | 2;
export type Phase = "input" | "routing" | "drafting";

const CARD_BASE =
  "flex flex-col justify-between rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)] shadow-card";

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
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="var(--sunset-sec)" strokeWidth="1.5" />
      <path
        d="M5.5 3.5V2.5C5.5 1.95 5.95 1.5 6.5 1.5H9.5C10.05 1.5 10.5 1.95 10.5 2.5V3.5"
        stroke="var(--sunset-sec)"
        strokeWidth="1.3"
      />
      <line x1="5.5" y1="7" x2="10.5" y2="7" stroke="var(--sunset-sec)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="5.5" y1="9.8" x2="8.5" y2="9.8" stroke="var(--sunset-sec)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const REQUEST_MODES = [
  { header: <GmailLogo />, title: "Quote Request", question: "What is the price for this?" },
  { header: <WhatsAppLogo />, title: "Spot Inquiry", question: "When can I schedule a time with you?" },
  {
    header: (
      <>
        <div className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-sand">
          <ClipboardIcon />
        </div>
        <span className="font-body text-[9px] font-semibold tracking-wider text-terracotta uppercase">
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
    <div className={cn(CARD_BASE, "h-full w-full p-3", className)}>
      <div className="flex h-7 items-center justify-between">{req.header}</div>

      <div className="flex flex-col gap-0.5 pt-0.5">
        <p className="font-display text-[13px] leading-tight font-bold text-espresso">{req.title}</p>
      </div>

      <div className="rounded-[2px] bg-sand/70 p-2">
        <p className="font-body text-[11px] leading-snug font-medium text-espresso">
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
      <div key={activeMode} className="og-card-vertical-flip h-full w-full motion-reduce:animate-none">
        <RequestFace mode={activeMode} />
      </div>
    </div>
  );
}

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
    <div className={cn(CARD_BASE, "justify-start gap-2.5 p-3.5", className)} style={{ width: 206, height: 204 }}>
      <div className="flex flex-col gap-0.5 border-b border-border-hairline pb-1.5">
        <div className="flex items-center justify-between">
          <p className="font-display text-[14px] leading-tight font-bold text-espresso">AI Agent</p>
          <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5A623]" />
        </div>
        <span className="font-body text-[10px] leading-tight text-terracotta">Trained on team data</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 rounded-[2px] border border-border-hairline bg-sand/75 px-2 py-1.5">
          <span className="flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-[2px] bg-[#E55217]">
            <svg width="6" height="5" viewBox="0 0 6 5" fill="none" aria-hidden>
              <path d="M1 2.5L2.5 4L5 1" stroke="#FFFDFB" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-body text-[10.5px] leading-tight font-semibold text-espresso">Knowledge base</span>
          <span className="ml-auto font-body text-[8.5px] font-medium tracking-wider text-terracotta uppercase">
            core
          </span>
        </div>

        {DYNAMIC_ROUTES.map((r) => {
          const isActive = isRoutingActive && activeMode === r.mode;

          return (
            <button
              key={r.label}
              type="button"
              onClick={() => onSelect(r.mode)}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-[2px] px-2 py-1.5 text-left outline-none transition-all duration-300",
                isActive
                  ? "border border-[#F5A623] bg-[#FDF1DA]/75 opacity-100 shadow-sm"
                  : "border border-border-hairline opacity-80 hover:border-coral/40 hover:opacity-100",
              )}
            >
              <span
                className={cn(
                  "flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-[2px] border transition-all duration-200",
                  isActive ? "border-[#E55217] bg-[#E55217]" : "border-border-subtle bg-sand",
                )}
              >
                {isActive && (
                  <svg width="6" height="5" viewBox="0 0 6 5" fill="none" aria-hidden>
                    <path d="M1 2.5L2.5 4L5 1" stroke="#FFFDFB" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>

              <span className="font-body text-[10.5px] leading-tight font-semibold text-espresso">
                {r.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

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
    if (phase !== "drafting") return;

    let count = 0;
    let typeInterval: NodeJS.Timeout | null = null;
    let pulseStartTimer: NodeJS.Timeout | null = null;
    let pulseEndTimer: NodeJS.Timeout | null = null;

    typeInterval = setInterval(() => {
      count += 1;
      setTypedChars(count);
      if (count >= currentReply.length) {
        if (typeInterval) clearInterval(typeInterval);
        pulseStartTimer = setTimeout(() => setIsReviewActive(true), 100);
        pulseEndTimer = setTimeout(() => setIsReviewActive(false), 1500);
      }
    }, 30);

    return () => {
      if (typeInterval) clearInterval(typeInterval);
      if (pulseStartTimer) clearTimeout(pulseStartTimer);
      if (pulseEndTimer) clearTimeout(pulseEndTimer);
    };
  }, [activeMode, phase, currentReply]);

  return (
    <div className={cn(CARD_BASE, "justify-between p-3.5", className)} style={{ width: 195, height: 156 }}>
      <div className="flex flex-col gap-0.5 border-b border-border-hairline pb-1">
        <p className="font-display text-[13px] leading-tight font-bold text-espresso">Ready Draft</p>
        <span className="font-body text-[10px] leading-tight text-terracotta">Review &amp; send</span>
      </div>

      <div className="flex min-h-[58px] flex-col justify-start rounded-[2px] bg-sand/65 p-2">
        {phase === "drafting" ? (
          <p className="font-body text-[10.5px] leading-[14px] font-medium text-espresso">
            <span>{currentReply.slice(0, typedChars)}</span>
            <span className="ml-0.5 inline-block h-[10px] w-[2px] animate-pulse bg-[#E55217] align-baseline" aria-hidden />
          </p>
        ) : (
          <div className="flex h-full items-center gap-1.5 py-1 text-terracotta/70">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5A623]" />
            <span className="font-body text-[10px] italic">Awaiting AI routing...</span>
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
            "cursor-pointer rounded-[2px] px-2.5 py-1 font-body text-[10px] leading-none font-semibold tracking-wider text-[#FFFDFB] uppercase transition-all duration-200",
            sent ? "scale-100 bg-[#C62032]" : "bg-[#E55217] hover:brightness-95",
            !sent && isReviewActive && "scale-105 shadow-sm ring-2 ring-[#F5A623]/60 brightness-105",
          )}
        >
          {sent ? "✓ Sent" : "Approve & Send"}
        </button>
      </div>
    </div>
  );
}

export function SunsetAdminIntakeDiagram() {
  const { ref, shouldAnimate } = useInView(0.2);
  const [activeMode, setActiveMode] = useState<Mode>(0);
  const [phase, setPhase] = useState<Phase>("input");
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const routingTimer = setTimeout(() => setPhase("routing"), 1500);
    const draftingTimer = setTimeout(() => setPhase("drafting"), 3000);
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

  const y = 240;

  return (
    <DiagramFrame
      containerRef={ref}
      label="An incoming client message is analyzed by an AI agent and prepared into a ready-to-send draft"
      desktop={
        <div className="relative flex h-[480px] w-[960px] items-center justify-center bg-transparent select-none">
          <svg
            key={cycleKey}
            className="pointer-events-none absolute inset-0 h-[480px] w-[960px] overflow-visible"
            aria-hidden
          >
            <defs>
              <style>{`
                @keyframes ogIntakeFlow {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                .og-intake-flow-line {
                  animation: ogIntakeFlow 2s linear infinite;
                }
                @keyframes ogVerticalFlip {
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
                .og-card-vertical-flip {
                  animation: ogVerticalFlip 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
                }
              `}</style>
            </defs>

            {/* CONNECTOR 1: Card 1 -> Card 2 (Amber pulse) */}
            <line
              x1={282}
              y1={y}
              x2={352}
              y2={y}
              stroke="var(--sunset-sec)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              strokeOpacity="0.6"
              className="og-intake-flow-line"
            />
            <line x1={282} y1={y} x2={352} y2={y} stroke="#F5A623" strokeWidth="4" strokeLinecap="round">
              <animate
                attributeName="stroke-opacity"
                values="0; 0; 0.55; 0.55; 0; 0"
                keyTimes="0; 0.08; 0.11; 0.19; 0.21; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </line>

            <circle cx={282} cy={y} r="3.5" fill="var(--sunset-sec)" />
            <circle cx={282} cy={y} fill="none" stroke="#F5A623" strokeWidth="2">
              <animate attributeName="r" values="3; 3; 14; 14; 3" keyTimes="0; 0.08; 0.13; 0.14; 1" dur="7.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0; 0; 0.9; 0; 0" keyTimes="0; 0.08; 0.09; 0.135; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>

            <rect x={348} y={y - 4} width={8} height={8} rx={1.5} fill="#E55217" />
            <circle cx={352} cy={y} fill="none" stroke="#E55217" strokeWidth="2.2">
              <animate attributeName="r" values="3; 3; 18; 18; 3" keyTimes="0; 0.195; 0.25; 0.26; 1" dur="7.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0; 0; 0.95; 0; 0" keyTimes="0; 0.195; 0.205; 0.255; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>

            <circle r="8" fill="#F5A623">
              <animateMotion dur="7.5s" repeatCount="indefinite" path="M 282 240 L 352 240" keyTimes="0; 0.093; 0.20; 1" keyPoints="0; 0; 1; 1" calcMode="linear" />
              <animate attributeName="opacity" values="0; 0; 0.45; 0.45; 0; 0" keyTimes="0; 0.09; 0.105; 0.19; 0.205; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>
            <circle r="4.2" fill="#E55217" stroke="#F5A623" strokeWidth="1.8">
              <animateMotion dur="7.5s" repeatCount="indefinite" path="M 282 240 L 352 240" keyTimes="0; 0.093; 0.20; 1" keyPoints="0; 0; 1; 1" calcMode="linear" />
              <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.09; 0.096; 0.198; 0.204; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>

            {/* CONNECTOR 2: Card 2 -> Card 3 (Tangerine → Crimson pulse) */}
            <line
              x1={558}
              y1={y}
              x2={628}
              y2={y}
              stroke="var(--sunset-sec)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              strokeOpacity="0.6"
              className="og-intake-flow-line"
            />
            <line x1={558} y1={y} x2={628} y2={y} stroke="#E55217" strokeWidth="4" strokeLinecap="round">
              <animate
                attributeName="stroke-opacity"
                values="0; 0; 0.5; 0.5; 0; 0"
                keyTimes="0; 0.28; 0.31; 0.39; 0.41; 1"
                dur="7.5s"
                repeatCount="indefinite"
              />
            </line>

            <circle cx={558} cy={y} r="3.5" fill="var(--sunset-sec)" />
            <circle cx={558} cy={y} fill="none" stroke="#E55217" strokeWidth="2">
              <animate attributeName="r" values="3; 3; 14; 14; 3" keyTimes="0; 0.28; 0.33; 0.34; 1" dur="7.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0; 0; 0.9; 0; 0" keyTimes="0; 0.28; 0.29; 0.335; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>

            <rect x={624} y={y - 4} width={8} height={8} rx={1.5} fill="#C62032" />
            <circle cx={628} cy={y} fill="none" stroke="#C62032" strokeWidth="2.2">
              <animate attributeName="r" values="3; 3; 18; 18; 3" keyTimes="0; 0.395; 0.45; 0.46; 1" dur="7.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0; 0; 0.95; 0; 0" keyTimes="0; 0.395; 0.405; 0.455; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>

            <circle r="8" fill="#E55217">
              <animateMotion dur="7.5s" repeatCount="indefinite" path="M 558 240 L 628 240" keyTimes="0; 0.293; 0.40; 1" keyPoints="0; 0; 1; 1" calcMode="linear" />
              <animate attributeName="opacity" values="0; 0; 0.38; 0.38; 0; 0" keyTimes="0; 0.29; 0.305; 0.39; 0.405; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>
            <circle r="4.2" fill="#C62032" stroke="#F5A623" strokeWidth="1.8">
              <animateMotion dur="7.5s" repeatCount="indefinite" path="M 558 240 L 628 240" keyTimes="0; 0.293; 0.40; 1" keyPoints="0; 0; 1; 1" calcMode="linear" />
              <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.29; 0.296; 0.398; 0.404; 1" dur="7.5s" repeatCount="indefinite" />
            </circle>
          </svg>

          <div className="relative z-10 flex items-center" style={{ gap: 70 }}>
            <CompactRequestCard activeMode={activeMode} onToggle={toggle} />
            <CompactRoutingCard activeMode={activeMode} phase={phase} onSelect={selectMode} />
            <CompactDraftCard key={`${activeMode}-${phase}`} activeMode={activeMode} phase={phase} onApprove={toggle} />
          </div>
        </div>
      }
      mobile={
        <div className="flex flex-col items-center gap-3">
          <CompactRequestCard activeMode={activeMode} onToggle={toggle} />
          <DownArrow />
          <CompactRoutingCard activeMode={activeMode} phase={phase} onSelect={selectMode} />
          <DownArrow />
          <CompactDraftCard key={`${activeMode}-${phase}`} activeMode={activeMode} phase={phase} onApprove={toggle} />
        </div>
      }
    />
  );
}
