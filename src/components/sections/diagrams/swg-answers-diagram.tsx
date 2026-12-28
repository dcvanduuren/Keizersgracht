"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "./diagram-frame";

type HomeVisit = {
  x: number;
  y: number;
  toilet: "Safe Water Garden" | "Septic tank" | "Into the water";
  water: "Yes" | "Sometimes";
  onStilts?: boolean;
};

const HOMES: HomeVisit[] = [
  { x: 58, y: 72, toilet: "Safe Water Garden", water: "Yes" },
  { x: 168, y: 52, toilet: "Septic tank", water: "Yes" },
  { x: 280, y: 74, toilet: "Safe Water Garden", water: "Yes" },
  { x: 274, y: 190, toilet: "Safe Water Garden", water: "Sometimes", onStilts: true },
  { x: 164, y: 204, toilet: "Into the water", water: "Yes", onStilts: true },
  { x: 58, y: 192, toilet: "Safe Water Garden", water: "Yes", onStilts: true },
];

/** The first visit shows every answer arriving; later visits are one empty and one filled frame. */
const FIRST_VISIT_FRAMES = 4;
const SENDING = FIRST_VISIT_FRAMES + (HOMES.length - 1) * 2;
const DONE = SENDING + 1;

/** On mobile the three steps take turns in one spot. */
const MOBILE_STEPS = [
  { label: "Visit homes", start: 0, end: FIRST_VISIT_FRAMES - 1 },
  { label: "See village", start: FIRST_VISIT_FRAMES, end: SENDING - 1 },
  { label: "Share facts", start: SENDING, end: DONE },
];

function visitAt(frame: number) {
  if (frame >= SENDING) return { home: HOMES.length - 1, answered: 3 };
  if (frame < FIRST_VISIT_FRAMES) return { home: 0, answered: frame };
  const later = frame - FIRST_VISIT_FRAMES;
  return { home: 1 + Math.floor(later / 2), answered: later % 2 === 0 ? 0 : 3 };
}

function frameDuration(frame: number) {
  if (frame === DONE) return 8000;
  if (frame === SENDING) return 1400;
  if (frame < FIRST_VISIT_FRAMES) return 1100;
  return visitAt(frame).answered === 0 ? 300 : 650;
}

const gardens = HOMES.filter((h) => h.toilet === "Safe Water Garden").length;
const waterAllYear = HOMES.filter((h) => h.water === "Yes").length;

const RESULTS = [
  {
    who: "Safe Water Gardens",
    result: `${gardens} of ${HOMES.length} homes have a garden`,
    why: "Sees how its projects are doing",
    dot: "bg-coral",
  },
  {
    who: "Companies that fund them",
    result: `${HOMES.length} visits, with photos`,
    why: "Evidence from the homes themselves",
    dot: "bg-[#6FA9AD]",
  },
  {
    who: "Indonesian government",
    result: `${waterAllYear} of ${HOMES.length} have water all year`,
    why: "Sees how villages really live",
    dot: "bg-espresso",
  },
];

const card = "rounded-[9px] border-[1.5px] border-[#ECECDC] bg-canvas shadow-card";

function StepTitle({ number, children }: { number: number; children: string }) {
  return (
    <p className="flex items-center gap-2 font-display text-[15px] leading-tight font-bold text-espresso">
      <span
        aria-hidden
        className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-[6px] bg-espresso font-body text-[11px] font-semibold text-canvas"
      >
        {number}
      </span>
      {children}
    </p>
  );
}

function PhotoThumb() {
  return (
    <svg aria-hidden viewBox="0 0 44 26" className="h-[26px] w-[44px]">
      <rect width="44" height="26" rx="4" fill="#A0C9CB" />
      <path d="M0 20C12 15 30 17 44 19V22A4 4 0 0 1 40 26H4A4 4 0 0 1 0 22Z" fill="#ECECDC" />
      <path d="M14 13L22 6L30 13V21H14Z" fill="#F5F4ED" stroke="#351E1C" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function Phone({ frame, className }: { frame: number; className?: string }) {
  const isVisiting = frame < SENDING;
  const { home, answered } = visitAt(frame);
  const questions = [
    { question: "Where does the toilet's wastewater go?", answer: HOMES[home].toilet },
    { question: "Do you have water all year?", answer: HOMES[home].water },
    { question: "Photo of the house", answer: <PhotoThumb /> },
  ];

  return (
    <div className={cn("rounded-[20px] bg-espresso p-2 shadow-card", className)}>
      <div className="relative h-[304px] overflow-hidden rounded-[13px] bg-canvas">
        <div
          className={cn(
            "absolute inset-0 flex flex-col p-3 transition-opacity duration-300",
            !isVisiting && "opacity-0",
          )}
        >
          <p className="font-display text-[15px] leading-tight font-bold text-espresso">
            Home {home + 1} of {HOMES.length}
          </p>
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {questions.map(({ question, answer }, i) => {
              const isAnswered = i < answered;
              // Only fade in: the text already belongs to the next home when an answer clears.
              return (
                <li
                  key={question}
                  className={cn(
                    "flex h-[68px] flex-col justify-between rounded-[6px] border px-2.5 py-2",
                    isAnswered
                      ? "border-espresso/40 bg-aqua/30 transition-colors duration-200"
                      : "border-espresso/12",
                  )}
                >
                  <p className="font-body text-[11px] leading-[1.25] text-terracotta">{question}</p>
                  <div
                    className={cn(
                      "flex items-center justify-between font-body text-[12.5px] leading-tight font-semibold text-espresso",
                      isAnswered ? "transition-opacity duration-200" : "opacity-0",
                    )}
                  >
                    {answer}
                    <span aria-hidden>✓</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-auto rounded-[6px] bg-sand px-2 py-1.5 text-center font-body text-[11px] leading-snug text-terracotta">
            <span className="font-semibold text-espresso">No signal?</span> Saved on phone
          </p>
        </div>

        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center transition-opacity duration-300",
            isVisiting && "opacity-0",
          )}
        >
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-aqua text-[20px] font-semibold text-espresso">
            {frame === SENDING ? "↑" : "✓"}
          </span>
          <p className="font-display text-[16px] leading-tight font-bold text-espresso">
            {frame === SENDING ? "Back online" : `${HOMES.length} visits sent`}
          </p>
          <p className="font-body text-[12px] leading-snug text-terracotta">
            {frame === SENDING ? "Sending all visits..." : "Nothing lost, even without signal"}
          </p>
        </div>
      </div>
    </div>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#351E1C" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M0 0V-13" strokeLinecap="round" />
      <path d="M0 -5C-9 -5 -10 -12 -10 -14C-3 -14 0 -10 0 -5Z" fill="#6FA9AD" />
      <path d="M0 -9C8 -9 10 -16 10 -19C3 -19 0 -14 0 -9Z" fill="#6FA9AD" />
    </g>
  );
}

function Home({
  visit: { x, y, toilet, onStilts },
  isVisited,
  isCurrent,
}: {
  visit: HomeVisit;
  isVisited: boolean;
  isCurrent: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle
        r="38"
        fill="#F5F4ED"
        fillOpacity="0.7"
        stroke="#351E1C"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="transition-opacity duration-300"
        opacity={isCurrent ? 1 : 0}
      />
      {onStilts && (
        <path
          d="M-26 18H44M-20 18V31M0 18V31M20 18V31M39 18V31"
          fill="none"
          stroke="#351E1C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      <path
        d="M-20 -3L0 -21L20 -3V18H-20Z"
        fill={isVisited ? "#FFC9B8" : "#ECE8E1"}
        stroke="#351E1C"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="transition-[fill] duration-300"
      />
      {isVisited ? (
        <path
          d="M-7 4L-2 9L8 -2"
          fill="none"
          stroke="#351E1C"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <rect x="-5" y="5" width="10" height="13" fill="#F5F4ED" stroke="#351E1C" strokeWidth="1.2" />
      )}
      {isVisited && toilet === "Safe Water Garden" && <Plant x={33} y={18} />}
    </g>
  );
}

function Village({ frame, className }: { frame: number; className?: string }) {
  const { home, answered } = visitAt(frame);
  const isVisiting = frame < SENDING;
  const visited = home + (answered === 3 ? 1 : 0);

  return (
    <div className={className}>
      <svg viewBox="0 0 350 262" aria-hidden className="block w-full">
        <path
          d="M0 146C60 122 116 156 176 138S292 122 350 142V246A12 12 0 0 1 338 258H12A12 12 0 0 1 0 246Z"
          fill="#A0C9CB"
        />
        <path
          d="M0 146C60 122 116 156 176 138S292 122 350 142"
          fill="none"
          stroke="#F5F4ED"
          strokeWidth="4"
        />
        {HOMES.map((visit, i) => (
          <Home
            key={`${visit.x}-${visit.y}`}
            visit={visit}
            isVisited={i < visited}
            isCurrent={isVisiting && i === home}
          />
        ))}
      </svg>
      <ul className="mt-2.5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 font-body text-[12px] font-semibold whitespace-nowrap text-espresso">
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-3 rounded-[3px] border border-espresso bg-[#FFC9B8]" />
          Home visited
        </li>
        <li className="flex items-center gap-1">
          <svg aria-hidden width="18" height="18" viewBox="-12 -21 24 22">
            <Plant x={0} y={0} />
          </svg>
          Safe Water Garden
        </li>
      </ul>
    </div>
  );
}

function Results({ frame, className }: { frame: number; className?: string }) {
  const isDone = frame === DONE;
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {RESULTS.map(({ who, result, why, dot }, i) => (
        <li key={who} className={cn(card, "flex h-[92px] flex-col justify-center px-4")}>
          <p className="flex items-center gap-2 font-body text-[12px] font-semibold text-terracotta">
            <span aria-hidden className={cn("size-2 rounded-[2px]", dot)} />
            {who}
          </p>
          <div className="relative mt-1 h-[42px]">
            <p
              className={cn(
                "absolute inset-0 pt-2 font-body text-[12px] text-taupe transition-opacity duration-200",
                isDone && "opacity-0",
              )}
            >
              Waiting for the visits...
            </p>
            <div
              className={cn(
                "transition-[opacity,translate] duration-500 motion-reduce:transition-none",
                isDone ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
              )}
              style={{ transitionDelay: isDone ? `${i * 250}ms` : "0ms" }}
            >
              <p className="font-display text-[15.5px] leading-tight font-bold text-espresso">{result}</p>
              <p className="mt-0.5 font-body text-[12px] text-terracotta">{why}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Connector({ d, isActive }: { d: string; isActive: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={isActive ? "#FF6037" : "#733635"}
      strokeOpacity={isActive ? 1 : 0.35}
      strokeWidth={isActive ? 2.5 : 1.5}
      strokeDasharray="4 4"
      className={cn(isActive && "anim-orbit-flow-16")}
    />
  );
}

function MobileStepPanel({ isActive, children }: { isActive: boolean; children: ReactNode }) {
  // Only fade in: the content already belongs to the next step when a panel hides.
  return (
    <div
      inert={!isActive}
      className={cn(
        "flex flex-col justify-center [grid-area:1/1]",
        isActive ? "transition-opacity duration-300" : "opacity-0",
      )}
    >
      {children}
    </div>
  );
}

function MobileSteps({ frame, onSelect }: { frame: number; onSelect: (step: number) => void }) {
  const activeStep = MOBILE_STEPS.findIndex(({ end }) => frame <= end);
  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col gap-3 select-none">
      <div className="grid grid-cols-3 gap-1.5">
        {MOBILE_STEPS.map(({ label }, i) => {
          const isActive = i === activeStep;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={isActive}
              className={cn(
                "flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border px-1 font-body text-[11px] font-semibold whitespace-nowrap transition-colors duration-200",
                isActive
                  ? "border-espresso/25 bg-canvas text-espresso shadow-sm"
                  : "border-transparent bg-canvas/65 text-terracotta",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] text-[10px] max-[359px]:hidden",
                  isActive ? "bg-espresso text-canvas" : "bg-espresso/10",
                )}
              >
                {i + 1}
              </span>
              {label}
            </button>
          );
        })}
      </div>
      <div className="grid">
        <MobileStepPanel isActive={activeStep === 0}>
          <Phone frame={Math.min(frame, MOBILE_STEPS[0].end)} className="mx-auto w-[214px]" />
        </MobileStepPanel>
        <MobileStepPanel isActive={activeStep === 1}>
          <Village frame={frame} />
        </MobileStepPanel>
        <MobileStepPanel isActive={activeStep === 2}>
          <Results frame={frame} className="gap-2" />
          <p className="mt-2 font-body text-[11px] text-terracotta">Example numbers</p>
        </MobileStepPanel>
      </div>
    </div>
  );
}

export function SwgAnswersDiagram() {
  const { ref, shouldAnimate, reducedMotion } = useInView(0.3);
  const [animatedFrame, setFrame] = useState(0);
  const [stillFrame, setStillFrame] = useState(DONE);
  const frame = reducedMotion ? stillFrame : animatedFrame;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => setFrame((f) => (f + 1) % (DONE + 1)), frameDuration(frame));
    return () => clearTimeout(timer);
  }, [frame, shouldAnimate]);

  const isSending = frame === SENDING;

  const selectStep = (step: number) => {
    setFrame(MOBILE_STEPS[step].start);
    setStillFrame(MOBILE_STEPS[step].end);
  };

  return (
    <DiagramFrame
      containerRef={ref}
      label="Example of a survey round. A surveyor visits each home in a village and records its toilet, water supply and a photo. Together the visits inform Safe Water Gardens, the companies that fund its projects and the Indonesian government."
      desktop={
        <div className="relative h-[480px] w-[960px] select-none">
          <svg aria-hidden viewBox="0 0 960 480" className="absolute inset-0 size-full">
            <Connector d="M 230 250 H 268" isActive={frame < SENDING && visitAt(frame).answered === 3} />
            <Connector d="M 620 236 C 646 236, 646 142, 672 142" isActive={isSending} />
            <Connector d="M 620 246 H 672" isActive={isSending} />
            <Connector d="M 620 256 C 646 256, 646 350, 672 350" isActive={isSending} />
          </svg>
          <div className="absolute top-[30px] left-[16px]">
            <StepTitle number={1}>Visit every home</StepTitle>
          </div>
          <div className="absolute top-[30px] left-[276px]">
            <StepTitle number={2}>See the whole village</StepTitle>
          </div>
          <div className="absolute top-[30px] left-[672px]">
            <StepTitle number={3}>Share the facts</StepTitle>
          </div>
          <Phone frame={frame} className="absolute top-[88px] left-[16px] w-[214px]" />
          <Village frame={frame} className="absolute top-[96px] left-[276px] w-[340px]" />
          <Results frame={frame} className="absolute top-[96px] left-[672px] w-[272px]" />
          <p className="absolute top-[408px] left-[672px] w-[272px] font-body text-[11px] text-terracotta">
            Example numbers
          </p>
        </div>
      }
      mobile={<MobileSteps frame={frame} onSelect={selectStep} />}
    />
  );
}
