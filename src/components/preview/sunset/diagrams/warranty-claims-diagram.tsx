"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "@/components/sections/diagrams/diagram-frame";

type RepairItem = {
  id: string;
  part: string;
  dot: { x: number; y: number };
  bars: readonly [number, number, number];
};

const REPAIRS: readonly RepairItem[] = [
  { id: "01", part: "Torque sensor", dot: { x: 16, y: 21 }, bars: [66, 78, 52] },
  { id: "02", part: "Rear hub motor", dot: { x: 7, y: 21 }, bars: [74, 62, 60] },
  { id: "03", part: "Display unit", dot: { x: 21.5, y: 9.2 }, bars: [58, 72, 48] },
  { id: "04", part: "Battery pack", dot: { x: 18, y: 16 }, bars: [70, 82, 56] },
];

const STEP = {
  enter: 0,
  move1: 1,
  fill1: 2,
  move2: 3,
  fill2: 4,
  move3: 5,
  fill3: 6,
  moveSubmit: 7,
  submitted: 8,
} as const;

const WAVE: ReadonlyArray<readonly [number, number]> = [
  [420, STEP.move1],
  [720, STEP.fill1],
  [1060, STEP.move2],
  [1360, STEP.fill2],
  [1700, STEP.move3],
  [2000, STEP.fill3],
  [2340, STEP.moveSubmit],
  [2640, STEP.submitted],
];

const CYCLE_MS = 4250;
const FINAL_CYCLE_MS = 5050;

const CURSOR_POS: Record<number, { left: string; top: number; opacity: number }> = {
  [STEP.enter]: { left: "10%", top: 38, opacity: 0.85 },
  [STEP.move1]: { left: "30%", top: 87, opacity: 1 },
  [STEP.fill1]: { left: "30%", top: 87, opacity: 1 },
  [STEP.move2]: { left: "62%", top: 135, opacity: 1 },
  [STEP.fill2]: { left: "62%", top: 135, opacity: 1 },
  [STEP.move3]: { left: "40%", top: 183, opacity: 1 },
  [STEP.fill3]: { left: "40%", top: 183, opacity: 1 },
  [STEP.moveSubmit]: { left: "21%", top: 226, opacity: 1 },
  [STEP.submitted]: { left: "21%", top: 226, opacity: 1 },
};

const PROGRESS_PCT: Record<number, number> = {
  [STEP.enter]: 0,
  [STEP.move1]: 12,
  [STEP.fill1]: 33,
  [STEP.move2]: 45,
  [STEP.fill2]: 66,
  [STEP.move3]: 78,
  [STEP.fill3]: 92,
  [STEP.moveSubmit]: 96,
  [STEP.submitted]: 100,
};

const cardSurface = "relative flex flex-col rounded-[3px] border bg-[var(--sunset-surface)] shadow-card";
const card = cn(cardSurface, "border-[var(--sunset-card-border)]");
const focusRing =
  "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-espresso";

function BikeSchematic({ dot }: { dot: { x: number; y: number } }) {
  return (
    <svg aria-hidden width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="var(--sunset-ink)" strokeWidth="1">
      <circle cx="7" cy="21" r="5.5" />
      <circle cx="25" cy="21" r="5.5" />
      <polyline points="7,21 14,11 22,11 25,21" />
      <polyline points="7,21 16,21 14,11" />
      <line x1="22" y1="11" x2="16" y2="21" />
      <polyline points="12,9.5 16,9.5" />
      <polyline points="22,11 21,7.5 24.5,7.5" />
      <circle
        cx="0"
        cy="0"
        r="1.9"
        fill="#E55217"
        stroke="none"
        style={{
          transform: `translate(${dot.x}px, ${dot.y}px)`,
          transition: "transform 280ms cubic-bezier(0.3, 0.7, 0.2, 1)",
        }}
      />
    </svg>
  );
}

function RepairSlip({
  active,
  claimed,
  syncing,
  onNext,
  className,
}: {
  active: number;
  claimed: boolean;
  syncing: boolean;
  onNext: () => void;
  className?: string;
}) {
  const repair = REPAIRS[active];
  return (
    <button
      type="button"
      onClick={onNext}
      aria-label={`Active repair ticket: ${repair.part}. Click for next ticket.`}
      className={cn("relative block cursor-pointer text-left", focusRing, className)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)]"
      />
      <span
        key={active}
        className={cn(
          cardSurface,
          "anim-warranty-slip flex-row items-center gap-2.5 p-2.5 transition-colors duration-200",
          syncing ? "border-[#F5A623]" : "border-[var(--sunset-card-border)]",
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[2px] bg-sand">
          <BikeSchematic dot={repair.dot} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center justify-between gap-1">
            <span className="font-body text-[9px] leading-none font-semibold tracking-[0.08em] text-terracotta">
              {`${repair.id} / 04`}
            </span>
            <span
              aria-hidden
              className={cn(
                "flex size-2.5 items-center justify-center rounded-[2px] bg-[#C62032] transition-opacity duration-200",
                claimed ? "opacity-100" : "opacity-0",
              )}
            >
              <svg width="6" height="6" viewBox="0 0 6 6" fill="none" stroke="#FFFDFB" strokeWidth="1.2">
                <polyline points="1,3 2.5,4.5 5,1.5" />
              </svg>
            </span>
          </span>
          <span className="truncate font-display text-[12px] leading-tight font-bold text-espresso">
            {repair.part}
          </span>
        </span>
      </span>
    </button>
  );
}

function PortalCard({
  repair,
  step,
  overlapped,
  className,
}: {
  repair: RepairItem;
  step: number;
  overlapped: boolean;
  className?: string;
}) {
  const pos = CURSOR_POS[step] ?? CURSOR_POS[STEP.enter];
  const progress = PROGRESS_PCT[step] ?? 0;
  const isClicking =
    step === STEP.fill1 ||
    step === STEP.fill2 ||
    step === STEP.fill3 ||
    step === STEP.submitted;
  const isSubmitted = step >= STEP.submitted;
  const statusText = isSubmitted ? "DONE" : step >= STEP.move1 ? "RUNNING" : "READY";
  const field1Active = step === STEP.fill1;
  const field2Active = step === STEP.fill2;
  const field3Active = step === STEP.fill3;
  const field1Filled = step >= STEP.fill1;
  const field2Filled = step >= STEP.fill2;
  const field3Filled = step >= STEP.fill3;

  return (
    <div className={cn(card, "h-[258px] w-[328px] overflow-hidden", className)}>
      {/* Minimal 3-dot window header */}
      <div
        className={cn(
          "flex h-[30px] shrink-0 items-center justify-between border-b border-border-hairline bg-canvas pr-3.5",
          overlapped ? "pl-[56px]" : "pl-3.5",
        )}
      >
        <div aria-hidden className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-[2px] bg-sand" />
          <span className="size-1.5 rounded-[2px] bg-sand" />
          <span className="size-1.5 rounded-[2px] bg-[#F5A623]" />
        </div>
        <span className="font-body text-[9px] leading-none font-semibold tracking-[0.12em] text-terracotta uppercase">
          Supplier Portal
        </span>
      </div>

      {/* Slim automation banner + OG Sunset gradient progress hairline */}
      <div className="relative flex h-[20px] shrink-0 items-center justify-between border-b border-[#F5A623]/30 bg-[#FDF1DA]/55 px-4">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden
            className={cn(
              "size-[5px] rounded-[1px]",
              isSubmitted ? "bg-[#C62032]" : "anim-live-pulse bg-[#E55217]",
            )}
          />
          <span className="font-body text-[8.5px] leading-none font-semibold tracking-[0.1em] text-espresso uppercase">
            Automated entry
          </span>
        </div>
        <span
          className={cn(
            "font-body text-[8px] leading-none font-semibold tracking-[0.08em] uppercase transition-colors duration-200",
            isSubmitted ? "text-[#C62032]" : "text-terracotta",
          )}
        >
          {statusText}
        </span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 block h-[2px] bg-sand/80">
          <span
            className="block h-full transition-all duration-300 ease-out"
            style={{
              width: `${progress}%`,
              background: isSubmitted ? "#C62032" : "var(--sunset-thread)",
            }}
          />
        </span>
      </div>

      {/* Form body */}
      <div className="flex flex-col gap-[10px] px-4 pt-[12px] pb-4">
        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-terracotta/80 uppercase">
            Part
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center rounded-[2px] border px-2.5 transition-colors duration-150",
              field1Active ? "border-[#F5A623] bg-[#FDF1DA]/35" : "border-border-hairline bg-canvas",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#F5A623]/75"
              style={{
                width: field1Filled ? `${repair.bars[0]}%` : "0%",
                transition: field1Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="h-full w-[38%] rounded-l-[1px] bg-[#E55217]" />
              {field1Active ? <span className="ml-auto h-full w-[2px] bg-espresso" /> : null}
            </span>
          </div>
        </div>

        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-terracotta/80 uppercase">
            Issue
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center justify-between gap-2 rounded-[2px] border px-2.5 transition-colors duration-150",
              field2Active ? "border-[#F5A623] bg-[#FDF1DA]/35" : "border-border-hairline bg-canvas",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#F5A623]/75"
              style={{
                width: field2Filled ? `${repair.bars[1]}%` : "0%",
                transition: field2Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="ml-auto h-full w-[22%] rounded-r-[1px] bg-[#E55217]" />
            </span>
            <svg
              aria-hidden
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
              stroke="var(--sunset-ink)"
              strokeWidth="1.2"
              className={cn("shrink-0 transition-transform duration-150", field2Active && "rotate-180")}
            >
              <polyline points="1.5,3 4,5.5 6.5,3" />
            </svg>
          </div>
        </div>

        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-terracotta/80 uppercase">
            Ref #
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center rounded-[2px] border px-2.5 transition-colors duration-150",
              field3Active ? "border-[#F5A623] bg-[#FDF1DA]/35" : "border-border-hairline bg-canvas",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#F5A623]/75"
              style={{
                width: field3Filled ? `${repair.bars[2]}%` : "0%",
                transition: field3Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="h-full w-[30%] rounded-l-[1px] bg-[#C62032]" />
              {field3Active ? <span className="ml-auto h-full w-[2px] bg-espresso" /> : null}
            </span>
          </div>
        </div>

        {/* Submit row (light bordered ready state → Sunset flame submitted state, non-dominant black) */}
        <div className="mt-[6px] flex h-[28px] items-center">
          <div
            key={isSubmitted ? "claimed" : "submit"}
            className={cn(
              "flex h-[28px] w-[108px] items-center justify-center gap-1.5 rounded-[2px] font-body text-[10px] leading-none font-semibold tracking-[0.08em] uppercase transition-colors duration-200",
              isSubmitted
                ? "anim-claim-pop bg-[#E55217] text-[#FFFDFB]"
                : "border border-espresso/20 bg-sand text-espresso",
            )}
          >
            {isSubmitted ? (
              <>
                <svg aria-hidden width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#FFFDFB" strokeWidth="1.5">
                  <polyline points="1.5,5.5 4,8 8.5,2.5" />
                </svg>
                <span>Claimed</span>
              </>
            ) : (
              <span>Submit</span>
            )}
          </div>
        </div>
      </div>

      {/* Autonomous AUTO-badged Cursor Overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        <div
          style={{
            left: pos.left,
            top: pos.top,
            opacity: pos.opacity,
            transition:
              "left 300ms cubic-bezier(0.22, 1, 0.36, 1), top 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
          }}
          className="absolute"
        >
          {isClicking ? (
            <span
              key={step}
              className={cn(
                "anim-click-ring pointer-events-none absolute -top-[5px] -left-[5px] size-3.5 rounded-[2px] border-[1.5px]",
                step === STEP.submitted ? "border-[#C62032]" : "border-[#F5A623]",
              )}
            />
          ) : null}
          <svg
            key={isClicking ? `click-${step}` : "idle"}
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill="none"
            className={cn("origin-top-left drop-shadow-sm", isClicking && "anim-cursor-click")}
          >
            <path
              d="M1.5 1.5L12.5 9L7.6 10.3L5.3 15L1.5 1.5Z"
              fill="var(--sunset-ink)"
              stroke="#FFFDFB"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-[12px] left-[11px] inline-flex items-center gap-1 rounded-[2px] border border-[#E55217]/50 bg-[#FDF1DA] px-1.5 py-[2px] shadow-sm">
            <span className="size-1 rounded-[1px] bg-[#E55217]" />
            <span className="font-body text-[8px] leading-none font-bold tracking-[0.1em] text-espresso uppercase">
              AUTO
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

function ClaimsCard({
  completedCount,
  latestIndex,
  onSelect,
  className,
}: {
  completedCount: number;
  latestIndex: number | null;
  onSelect: (index: number) => void;
  className?: string;
}) {
  const fillSteps = ["#F5A623", "#F2741F", "#E55217", "#C62032"];

  return (
    <div className={cn(card, "gap-2 p-3", className)}>
      <p className="font-display text-[12px] leading-tight font-bold text-espresso">Claims filed</p>
      <div className="flex gap-1.5">
        {REPAIRS.map((repair, i) => {
          const isFilled = i < completedCount;
          const isLatest = i === latestIndex;
          return (
            <button
              key={repair.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Jump to claim ${i + 1}: ${repair.part}`}
              className={cn(
                "h-3.5 flex-1 cursor-pointer rounded-[2px] border transition-colors duration-250",
                isFilled ? "border-espresso/25" : "border-border-hairline bg-sand hover:border-coral/50",
                isLatest && "anim-claim-pop",
                focusRing,
              )}
              style={isFilled ? { backgroundColor: fillSteps[i] } : undefined}
            />
          );
        })}
      </div>
      <p className="font-body text-[10px] leading-tight text-terracotta">Filed automatically</p>
    </div>
  );
}

export function SunsetWarrantyClaimsDiagram() {
  const { ref, shouldAnimate } = useInView(0.2);
  const [active, setActive] = useState(0);
  const [step, setStep] = useState<number>(STEP.enter);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const isLast = active === REPAIRS.length - 1;
    const cycleEnd = isLast ? FINAL_CYCLE_MS : CYCLE_MS;

    const timers = WAVE.map(([at, s]) => setTimeout(() => setStep(s), at));
    timers.push(
      setTimeout(() => {
        setStep(STEP.enter);
        setActive((a) => (a + 1) % REPAIRS.length);
      }, cycleEnd),
    );

    return () => timers.forEach(clearTimeout);
  }, [active, run, shouldAnimate]);

  const jump = (i: number) => {
    setActive(i);
    setStep(STEP.enter);
    setRun((r) => r + 1);
  };
  const next = () => jump((active + 1) % REPAIRS.length);

  const repair = REPAIRS[active];
  const claimed = step >= STEP.submitted;
  const syncing = step >= STEP.move1 && !claimed;
  const completedCount = active + (claimed ? 1 : 0);
  const latestIndex = claimed ? active : null;

  return (
    <DiagramFrame
      containerRef={ref}
      label="An automated cursor fills a supplier warranty form from each repair ticket and files the reimbursement claim"
      desktop={
        <div className="flex h-full w-full items-center justify-center bg-transparent select-none">
          <div className="relative h-[340px] w-[580px]">
            <RepairSlip
              active={active}
              claimed={claimed}
              syncing={syncing}
              onNext={next}
              className="absolute top-[8px] left-[4px] z-20 w-[168px]"
            />
            <PortalCard
              repair={repair}
              step={step}
              overlapped
              className="absolute top-[40px] left-[126px] z-10"
            />
            <ClaimsCard
              completedCount={completedCount}
              latestIndex={latestIndex}
              onSelect={jump}
              className="absolute top-[260px] left-[396px] z-20 w-[176px]"
            />
          </div>
        </div>
      }
      mobile={
        <div className="mx-auto flex w-full max-w-[328px] flex-col items-center gap-3 bg-transparent select-none">
          <RepairSlip
            active={active}
            claimed={claimed}
            syncing={syncing}
            onNext={next}
            className="w-[200px] self-start"
          />
          <PortalCard repair={repair} step={step} overlapped={false} className="w-full" />
          <ClaimsCard
            completedCount={completedCount}
            latestIndex={latestIndex}
            onSelect={jump}
            className="w-[200px] self-end"
          />
        </div>
      }
    />
  );
}
