"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "./diagram-frame";

/**
 * 03 — Just Ride On: e-bike repair & warranty automation.
 * Minimalist "AUTO Cursor" Supplier Portal:
 *   - Top-left: compact workshop repair slip (e-bike schematic + part name)
 *   - Center: browser window with live "AUTOMATED ENTRY" strip + progress hairline
 *     and an autonomous "AUTO"-badged cursor filling & submitting the form
 *   - Bottom-right: cumulative 4-block claim counter ("Filed automatically")
 */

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

const cardSurface = "relative flex flex-col rounded-[9px] border-[1.5px] bg-[#F5F4ED] shadow-card";
const card = cn(cardSurface, "border-[#ECECDC]");
const focusRing =
  "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#351E1C]";

/** 1px technical e-bike schematic; the Coral dot marks the faulty part. */
function BikeSchematic({ dot }: { dot: { x: number; y: number } }) {
  return (
    <svg aria-hidden width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="#351E1C" strokeWidth="1">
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
        r="1.8"
        fill="#FF6037"
        stroke="none"
        style={{
          transform: `translate(${dot.x}px, ${dot.y}px)`,
          transition: "transform 280ms cubic-bezier(0.3, 0.7, 0.2, 1)",
        }}
      />
    </svg>
  );
}

/** Compact repair slip peeking at the top-left of the portal. Click to advance ticket. */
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
        className="pointer-events-none absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-[9px] border-[1.5px] border-[#ECECDC] bg-[#F5F4ED]"
      />
      <span
        key={active}
        className={cn(
          cardSurface,
          "anim-warranty-slip flex-row items-center gap-2.5 p-2.5 transition-colors duration-200",
          syncing ? "border-[#A0C9CB]" : "border-[#ECECDC]",
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-[#ECECDC]/65">
          <BikeSchematic dot={repair.dot} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center justify-between gap-1">
            <span className="font-body text-[9px] leading-none font-semibold tracking-[0.08em] text-[#733635]">
              {`${repair.id} / 04`}
            </span>
            <span
              aria-hidden
              className={cn(
                "flex size-2.5 items-center justify-center rounded-[2px] bg-[#FF6037] transition-opacity duration-200",
                claimed ? "opacity-100" : "opacity-0",
              )}
            >
              <svg width="6" height="6" viewBox="0 0 6 6" fill="none" stroke="#F5F4ED" strokeWidth="1.2">
                <polyline points="1,3 2.5,4.5 5,1.5" />
              </svg>
            </span>
          </span>
          <span className="truncate font-display text-[12px] leading-tight font-bold text-[#351E1C]">
            {repair.part}
          </span>
        </span>
      </span>
    </button>
  );
}

/** Centerpiece: browser-like Supplier Portal card driven by an autonomous "AUTO"-badged cursor. */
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
          "flex h-[30px] shrink-0 items-center justify-between border-b border-[#ECECDC] bg-[#FAF9F5] pr-3.5",
          overlapped ? "pl-[56px]" : "pl-3.5",
        )}
      >
        <div aria-hidden className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#ECECDC]" />
          <span className="size-1.5 rounded-full bg-[#ECECDC]" />
          <span className="size-1.5 rounded-full bg-[#A0C9CB]" />
        </div>
        <span className="font-body text-[9px] leading-none font-semibold tracking-[0.12em] text-[#733635] uppercase">
          Supplier Portal
        </span>
      </div>

      {/* Slim automation banner + progress hairline */}
      <div className="relative flex h-[20px] shrink-0 items-center justify-between border-b border-[#A0C9CB]/45 bg-[#A0C9CB]/18 px-4">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden
            className={cn(
              "size-[5px] rounded-[1px]",
              isSubmitted ? "bg-[#FF6037]" : "anim-live-pulse bg-[#A0C9CB]",
            )}
          />
          <span className="font-body text-[8.5px] leading-none font-semibold tracking-[0.1em] text-[#351E1C] uppercase">
            Automated entry
          </span>
        </div>
        <span
          className={cn(
            "font-body text-[8px] leading-none font-semibold tracking-[0.08em] uppercase transition-colors duration-200",
            isSubmitted ? "text-[#FF6037]" : "text-[#733635]",
          )}
        >
          {statusText}
        </span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 block h-[2px] bg-[#ECECDC]/60">
          <span
            className={cn(
              "block h-full transition-all duration-300 ease-out",
              isSubmitted ? "bg-[#FF6037]" : "bg-[#A0C9CB]",
            )}
            style={{ width: `${progress}%` }}
          />
        </span>
      </div>

      {/* Form body: 3 clean labeled fields + Submit CTA */}
      <div className="flex flex-col gap-[10px] px-4 pt-[12px] pb-4">
        {/* Field 1 */}
        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-[#733635]/80 uppercase">
            Part
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center rounded-[6px] border px-2.5 transition-colors duration-150",
              field1Active
                ? "border-[#A0C9CB] bg-[#A0C9CB]/10"
                : "border-[#ECECDC] bg-[#FAF9F5]",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#A0C9CB]"
              style={{
                width: field1Filled ? `${repair.bars[0]}%` : "0%",
                transition: field1Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="h-full w-[35%] rounded-l-[1px] bg-[#351E1C]" />
              {field1Active ? (
                <span className="ml-auto h-full w-[2px] bg-[#351E1C]" />
              ) : null}
            </span>
          </div>
        </div>

        {/* Field 2 (Dropdown style) */}
        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-[#733635]/80 uppercase">
            Issue
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center justify-between gap-2 rounded-[6px] border px-2.5 transition-colors duration-150",
              field2Active
                ? "border-[#A0C9CB] bg-[#A0C9CB]/10"
                : "border-[#ECECDC] bg-[#FAF9F5]",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#A0C9CB]"
              style={{
                width: field2Filled ? `${repair.bars[1]}%` : "0%",
                transition: field2Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="ml-auto h-full w-[20%] rounded-r-[1px] bg-[#351E1C]" />
            </span>
            <svg
              aria-hidden
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
              stroke="#351E1C"
              strokeWidth="1.2"
              className={cn(
                "shrink-0 transition-transform duration-150",
                field2Active && "rotate-180",
              )}
            >
              <polyline points="1.5,3 4,5.5 6.5,3" />
            </svg>
          </div>
        </div>

        {/* Field 3 */}
        <div className="flex h-[38px] flex-col justify-between">
          <span className="font-body text-[8px] leading-none font-semibold tracking-[0.08em] text-[#733635]/80 uppercase">
            Ref #
          </span>
          <div
            className={cn(
              "flex h-[26px] items-center rounded-[6px] border px-2.5 transition-colors duration-150",
              field3Active
                ? "border-[#A0C9CB] bg-[#A0C9CB]/10"
                : "border-[#ECECDC] bg-[#FAF9F5]",
            )}
          >
            <span
              aria-hidden
              className="relative flex h-[5px] items-center overflow-hidden rounded-[1px] bg-[#A0C9CB]"
              style={{
                width: field3Filled ? `${repair.bars[2]}%` : "0%",
                transition: field3Filled
                  ? "width 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "width 120ms ease-out",
              }}
            >
              <span className="h-full w-[28%] rounded-l-[1px] bg-[#351E1C]" />
              {field3Active ? (
                <span className="ml-auto h-full w-[2px] bg-[#351E1C]" />
              ) : null}
            </span>
          </div>
        </div>

        {/* Submit row */}
        <div className="mt-[6px] flex h-[28px] items-center">
          <div
            key={isSubmitted ? "claimed" : "submit"}
            className={cn(
              "flex h-[28px] w-[108px] items-center justify-center gap-1.5 rounded-[6px] font-body text-[10px] leading-none font-semibold tracking-[0.08em] uppercase transition-colors duration-200",
              isSubmitted
                ? "anim-claim-pop bg-[#FF6037] text-[#F5F4ED]"
                : "bg-[#351E1C] text-[#F5F4ED]",
            )}
          >
            {isSubmitted ? (
              <>
                <svg
                  aria-hidden
                  width="9"
                  height="9"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="#F5F4ED"
                  strokeWidth="1.5"
                >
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

      {/* Autonomous "AUTO"-badged Cursor Overlay */}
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
                step === STEP.submitted ? "border-[#FF6037]" : "border-[#A0C9CB]",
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
              fill="#351E1C"
              stroke="#F5F4ED"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-[12px] left-[11px] inline-flex items-center gap-1 rounded-[6px] border border-[#351E1C] bg-[#A0C9CB] px-1.5 py-[2px] shadow-sm">
            <span className="size-1 rounded-[1px] bg-[#351E1C]" />
            <span className="font-body text-[8px] leading-none font-bold tracking-[0.1em] text-[#351E1C] uppercase">
              AUTO
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Bottom-right cumulative claim counter (4 clickable batch blocks). */
function ClaimsCard({
  completedCount,
  latestIndex,
  onSelect,
  mobile = false,
  className,
}: {
  completedCount: number;
  latestIndex: number | null;
  onSelect: (index: number) => void;
  mobile?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(card, mobile ? "flex-row items-center gap-3 px-3 py-2" : "gap-2 p-3", className)}>
      <div className={cn(mobile && "flex shrink-0 flex-col gap-0.5")}>
        <p className="font-display text-[12px] leading-tight font-bold text-[#351E1C]">
          Claims filed
        </p>
        {mobile && (
          <p className="font-body text-[10px] leading-tight text-[#733635]">
            Filed automatically
          </p>
        )}
      </div>
      <div className={cn("flex gap-1.5", mobile && "flex-1")}>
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
                "flex-1 cursor-pointer border transition-colors duration-250",
                mobile
                  ? "inline-flex min-h-[40px] items-center justify-center rounded-[6px] font-mono text-[10.5px] font-semibold"
                  : "h-3.5 rounded-[4px]",
                isFilled
                  ? "border-[#351E1C] bg-[#FF6037] text-[#F5F4ED]"
                  : "border-[#DCDAC8] bg-[#ECECDC] text-[#733635] hover:border-[#733635]",
                isLatest && "anim-claim-pop",
                focusRing,
              )}
            >
              {mobile ? repair.id : null}
            </button>
          );
        })}
      </div>
      {!mobile && (
        <p className="font-body text-[10px] leading-tight text-[#733635]">
          Filed automatically
        </p>
      )}
    </div>
  );
}

export function WarrantyClaimsDiagram() {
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
        <div className="mx-auto flex w-full max-w-[360px] flex-col items-stretch gap-2 bg-transparent select-none">
          <RepairSlip
            active={active}
            claimed={claimed}
            syncing={syncing}
            onNext={next}
            className="w-full"
          />
          <PortalCard repair={repair} step={step} overlapped={false} className="w-full" />
          <ClaimsCard
            completedCount={completedCount}
            latestIndex={latestIndex}
            onSelect={jump}
            mobile
            className="w-full"
          />
        </div>
      }
    />
  );
}
