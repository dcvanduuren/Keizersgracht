"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { DiagramFrame } from "@/components/sections/diagrams/diagram-frame";
import { DownArrow, stepNote, stepTitle } from "@/components/sections/diagrams/parts";

function DropletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M14 3.5C14 3.5 6.5 11.4 6.5 16.6a7.5 7.5 0 0 0 15 0C21.5 11.4 14 3.5 14 3.5Z"
        stroke="var(--sunset-ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10.5 17a3.5 3.5 0 0 0 3.5 3.5" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CheckboxRow({
  color,
  barWidth,
  barTone,
}: {
  color: "amber" | "orange";
  barWidth: number;
  barTone: "ink" | "sand";
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-[2px]",
          color === "amber" ? "bg-[#F5A623]" : "bg-[#E55217]",
        )}
      >
        <svg width="6" height="5" viewBox="0 0 7 6" fill="none" aria-hidden>
          <path
            d="M1 3L2.8 4.8L6 1"
            stroke="#FFFDFB"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div
        className={cn(
          "h-[3.5px] rounded-[1px]",
          barTone === "ink" ? "bg-espresso/70" : "bg-sand",
        )}
        style={{ width: `${barWidth}px` }}
      />
    </div>
  );
}

function IntakeCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)] p-3 shadow-card",
        className,
      )}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-sand">
        <DropletIcon />
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="font-display text-[12.5px] leading-tight font-bold text-espresso">Household Survey</p>
        <p className="font-body text-[10px] leading-tight text-terracotta">Door-to-door SWG check</p>
      </div>

      <div className="flex flex-col gap-2 pt-0.5">
        <CheckboxRow color="amber" barWidth={72} barTone="ink" />
        <CheckboxRow color="orange" barWidth={56} barTone="sand" />
        <CheckboxRow color="amber" barWidth={44} barTone="ink" />
      </div>
    </div>
  );
}

const BUILDINGS: [number, number, number, number, number][] = [
  [70, 64, 14, 10, -8],
  [92, 58, 10, 9, -8],
  [112, 74, 12, 9, 6],
  [150, 52, 13, 10, 4],
  [176, 66, 10, 8, 4],
  [208, 54, 12, 9, -6],
  [236, 74, 11, 9, -6],
  [58, 112, 12, 9, 10],
  [84, 124, 10, 10, 10],
  [128, 108, 14, 9, -4],
  [152, 128, 10, 9, -4],
  [200, 112, 13, 10, 8],
  [230, 124, 10, 9, 8],
  [262, 108, 12, 9, -3],
  [66, 196, 13, 10, -6],
  [92, 210, 10, 9, -6],
  [124, 188, 12, 9, 5],
  [156, 206, 14, 10, 5],
  [214, 196, 11, 9, -10],
  [240, 212, 12, 10, -10],
  [268, 190, 10, 9, 4],
  [84, 258, 13, 10, 7],
  [112, 272, 11, 9, 7],
  [148, 256, 12, 10, -5],
  [180, 274, 10, 9, -5],
  [232, 258, 13, 9, 3],
  [258, 272, 10, 9, 3],
];

const PARCELS = [
  "M56 52 Q80 44 128 50 L134 92 Q96 98 60 94 Z",
  "M144 46 Q190 40 252 50 L256 92 Q200 98 148 92 Z",
  "M48 104 Q76 100 118 102 L122 146 Q84 150 52 146 Z",
  "M126 100 Q172 98 216 104 L214 148 Q170 152 130 146 Z",
  "M224 100 Q252 98 286 104 L284 146 Q254 150 228 146 Z",
  "M52 184 Q90 178 136 184 L140 232 Q96 238 56 232 Z",
  "M148 182 Q196 180 232 186 L236 232 Q196 238 152 230 Z",
  "M244 180 Q268 178 290 184 L288 230 Q266 234 246 230 Z",
  "M70 246 Q110 240 160 246 L164 290 Q116 296 74 290 Z",
  "M172 244 Q216 242 270 248 L268 292 Q220 296 176 290 Z",
];

interface HouseholdNode {
  id: string;
  title: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
  cardPos: { left: number; top: number };
}

const HOUSEHOLDS: HouseholdNode[] = [
  { id: "HOUSEHOLD 01", title: "Water Quality Check", x: 96, y: 118, cx: 104, cy: 126, cardPos: { left: 16, top: 152 } },
  { id: "HOUSEHOLD 02", title: "Garden Condition", x: 176, y: 164, cx: 184, cy: 172, cardPos: { left: 68, top: 24 } },
  { id: "HOUSEHOLD 03", title: "Sanitation & Odour", x: 236, y: 104, cx: 244, cy: 112, cardPos: { left: 108, top: 140 } },
  { id: "HOUSEHOLD 04", title: "System Maintenance", x: 216, y: 204, cx: 224, cy: 212, cardPos: { left: 44, top: 32 } },
];

function WaterQualityBars() {
  const bars = [
    { height: 65, tone: "amber" as const },
    { height: 85, tone: "orange" as const },
    { height: 45, tone: "amber" as const },
    { height: 92, tone: "crimson" as const },
  ];

  return (
    <div className="flex h-10 items-end justify-between gap-3 px-1 pt-1">
      {bars.map((bar, idx) => (
        <div key={idx} className="relative flex h-8 w-3 items-end overflow-hidden rounded-[1px] bg-sand">
          <div
            className="w-full rounded-[1px] transition-all duration-500"
            style={{
              height: `${bar.height}%`,
              backgroundColor:
                bar.tone === "amber" ? "#F5A623" : bar.tone === "orange" ? "#E55217" : "#C62032",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function SteppedSparkline() {
  return (
    <div className="flex w-full flex-col gap-1 px-1 pt-1">
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none" className="overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="og-garden-spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5A623" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#F5A623" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <path
          d="M 0,26 L 30,26 L 30,20 L 72,20 L 72,13 L 112,13 L 112,6 L 150,6 L 150,34 L 0,34 Z"
          fill="url(#og-garden-spark-fill)"
        />
        <path
          d="M 0,26 L 30,26 L 30,20 L 72,20 L 72,13 L 112,13 L 112,6 L 150,6"
          stroke="#E55217"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="150" cy="6" r="2.5" fill="#C62032" />
      </svg>
    </div>
  );
}

function SanitationBars() {
  const bars = [
    { height: 80, tone: "orange" as const },
    { height: 55, tone: "amber" as const },
    { height: 95, tone: "crimson" as const },
    { height: 70, tone: "orange" as const },
  ];

  return (
    <div className="flex h-10 items-end justify-between gap-3 px-1 pt-1">
      {bars.map((bar, idx) => (
        <div key={idx} className="relative flex h-8 w-3 items-end overflow-hidden rounded-[1px] bg-sand">
          <div
            className="w-full rounded-[1px] transition-all duration-500"
            style={{
              height: `${bar.height}%`,
              backgroundColor:
                bar.tone === "amber" ? "#F5A623" : bar.tone === "orange" ? "#E55217" : "#C62032",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function MaintenanceProgressBars() {
  return (
    <div className="flex w-full flex-col gap-2 px-1 pt-2">
      <div className="h-2 w-full overflow-hidden rounded-[1px] bg-sand">
        <div className="h-full rounded-[1px] bg-[#F5A623]" style={{ width: "88%" }} />
      </div>
      <div className="h-2 w-full overflow-hidden rounded-[1px] bg-sand">
        <div className="h-full rounded-[1px] bg-[#E55217]" style={{ width: "74%" }} />
      </div>
      <div className="h-2 w-full overflow-hidden rounded-[1px] bg-sand">
        <div className="h-full rounded-[1px] bg-[#C62032]" style={{ width: "94%" }} />
      </div>
    </div>
  );
}

function InspectionCard({ activeNode }: { activeNode: number }) {
  const household = HOUSEHOLDS[activeNode];

  return (
    <div
      className="pointer-events-none absolute z-20 w-[184px] rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)] p-3 shadow-card transition-all duration-300 ease-out"
      style={{
        left: `${household.cardPos.left}px`,
        top: `${household.cardPos.top}px`,
      }}
    >
      <div className="flex flex-col gap-0.5 border-b border-border-hairline pb-2">
        <span className="font-mono text-[10px] leading-none font-semibold tracking-wider text-coral uppercase">
          {household.id}
        </span>
        <p className="font-display text-[12px] leading-tight font-bold text-espresso">
          {household.title}
        </p>
      </div>

      <div className="pt-2">
        {activeNode === 0 && <WaterQualityBars />}
        {activeNode === 1 && <SteppedSparkline />}
        {activeNode === 2 && <SanitationBars />}
        {activeNode === 3 && <MaintenanceProgressBars />}
      </div>
    </div>
  );
}

function KampungMap({
  activeNode,
  onSelectNode,
}: {
  activeNode: number;
  onSelectNode: (idx: number) => void;
}) {
  return (
    <svg viewBox="0 0 340 340" width="340" height="340" fill="none" aria-hidden="false">
      {/* Warm architectural parcels */}
      {PARCELS.map((d) => (
        <path key={d} d={d} fill="var(--sunset-inset)" fillOpacity="0.82" stroke="var(--sunset-border-subtle)" strokeWidth="1" />
      ))}

      {/* Neutral silver-mist canal (echoes Air Max Plus midfoot shank — reads as water without mint clash) */}
      <path
        d="M-10 238 C60 226 110 176 170 168 S290 120 350 92"
        stroke="var(--sunset-shank)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M-10 238 C60 226 110 176 170 168 S290 120 350 92"
        stroke="var(--sunset-surface)"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeDasharray="2 6"
      />

      {/* Restrained 1px streets */}
      <g stroke="var(--sunset-ink)" strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round">
        <path d="M0 100 Q120 96 340 102" />
        <path d="M0 150 Q130 156 340 148" />
        <path d="M0 238 Q140 232 340 240" />
        <path d="M0 296 Q140 300 340 294" />
        <path d="M140 0 Q136 120 142 340" />
        <path d="M222 0 Q226 160 220 340" />
        <path d="M44 0 Q50 160 42 340" />
        <path d="M296 0 Q292 160 298 340" />
      </g>

      {/* Building footprints */}
      <g fill="var(--sunset-sec)" fillOpacity="0.14" stroke="var(--sunset-sec)" strokeOpacity="0.45" strokeWidth="1">
        {BUILDINGS.map(([x, y, w, h, r]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} />
        ))}
      </g>

      {/* Dashed survey route */}
      <polyline
        points="104,126 184,172 244,112 224,212"
        stroke="#E55217"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinejoin="round"
      />

      {/* 4 Household Nodes */}
      {HOUSEHOLDS.map((node, idx) => {
        const isSurveyed = idx <= activeNode;
        const isCurrent = idx === activeNode;

        return (
          <g
            key={node.id}
            className="cursor-pointer transition-transform duration-200"
            onClick={() => onSelectNode(idx)}
            role="button"
            tabIndex={0}
            aria-label={`${node.id} (${node.title}) - ${isCurrent ? "Currently active" : isSurveyed ? "Surveyed" : "Pending"}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectNode(idx);
              }
            }}
          >
            {isCurrent && (
              <rect
                x={node.x - 4}
                y={node.y - 4}
                width="24"
                height="24"
                rx="3"
                fill="none"
                stroke="#F25E1B"
                strokeWidth="1.5"
                className="pointer-events-none animate-ping opacity-60"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            )}
            <rect
              x={node.x}
              y={node.y}
              width="16"
              height="16"
              rx="2"
              fill={isCurrent ? "#E55217" : isSurveyed ? "#F5A623" : "var(--sunset-surface)"}
              stroke={isSurveyed ? "var(--sunset-ink)" : "var(--sunset-border-subtle)"}
              strokeWidth="1.4"
              className="transition-colors duration-300"
            />
          </g>
        );
      })}
    </svg>
  );
}

function MapOrb({
  activeNode,
  onSelectNode,
}: {
  activeNode: number;
  onSelectNode: (idx: number) => void;
}) {
  return (
    <div className="relative h-[340px] w-[340px] shrink-0">
      <div
        className="absolute inset-0 bg-[var(--sunset-surface)]"
        style={{
          WebkitMaskImage: "radial-gradient(circle at center, #000 0%, #000 52%, transparent 70%)",
          maskImage: "radial-gradient(circle at center, #000 0%, #000 52%, transparent 70%)",
        }}
      >
        <KampungMap activeNode={activeNode} onSelectNode={onSelectNode} />
      </div>

      <InspectionCard activeNode={activeNode} />
    </div>
  );
}

function SwgOperationsCard({ activeNode, className }: { activeNode: number; className?: string }) {
  const TOTAL_BLOCKS = 8;
  const surveyedBlocks = activeNode + 1;

  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)] p-3 shadow-card transition-all duration-300",
        className,
      )}
    >
      <div className="flex flex-col gap-0.5 border-b border-border-hairline pb-1">
        <p className="font-display text-[12.5px] leading-tight font-bold text-espresso">SWG Operations</p>
        <span className="font-body text-[10px] leading-tight text-terracotta">Participating Households</span>
      </div>

      <div className="flex items-center gap-1.5 py-1">
        {Array.from({ length: TOTAL_BLOCKS }).map((_, i) => {
          const isFilled = i < surveyedBlocks;
          const isLatest = i === activeNode;

          return (
            <div
              key={i}
              className={cn(
                "h-3.5 w-3.5 rounded-[2px] border transition-all duration-500",
                isFilled
                  ? isLatest
                    ? "border-espresso/40 bg-[#E55217] ring-1 ring-[#E55217]/40"
                    : "border-espresso/25 bg-[#F5A623]"
                  : "border-border-hairline bg-sand",
              )}
            />
          );
        })}
      </div>

      <p className="border-t border-border-hairline pt-1.5 font-body text-[10.5px] leading-[1.38] text-terracotta">
        Tracking newly onboarded families and active garden installations.
      </p>
    </div>
  );
}

const VILLAGE_AVERAGE_HEIGHTS = [
  [52, 66, 72],
  [60, 74, 78],
  [68, 80, 84],
  [76, 86, 92],
];

function IndonesianGovCard({ activeNode, className }: { activeNode: number; className?: string }) {
  const heights = VILLAGE_AVERAGE_HEIGHTS[activeNode];
  const barColors = ["#F5A623", "#E55217", "#C62032"];

  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-[3px] border border-[var(--sunset-card-border)] bg-[var(--sunset-surface)] p-3 shadow-card transition-all duration-300",
        className,
      )}
    >
      <div className="flex flex-col gap-0.5 border-b border-border-hairline pb-1">
        <p className="font-display text-[12.5px] leading-tight font-bold text-espresso">
          Indonesian Ministry / Gov
        </p>
        <span className="font-body text-[10px] leading-tight text-terracotta">Regional Water Quality</span>
      </div>

      <div className="flex h-7 items-end justify-between gap-3 rounded-[2px] border border-border-hairline bg-canvas px-2 py-0.5">
        {heights.map((h, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end">
            <div className="relative flex h-5 w-full items-end overflow-hidden rounded-[1px] bg-sand">
              <div
                className="w-full rounded-[1px] transition-all duration-700 ease-out"
                style={{ height: `${h}%`, backgroundColor: barColors[i] }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="border-t border-border-hairline pt-1.5 font-body text-[10.5px] leading-[1.38] text-terracotta">
        Aggregated village data to monitor regional water quality and health impact.
      </p>
    </div>
  );
}

const caption = <p className={stepTitle}>Mapping sanitation, household by household</p>;
const subcaption = (
  <p className={`${stepNote} text-espresso`}>
    Door-to-door Safe Water Gardens surveys feed a shared map of village progress.
  </p>
);

export function SunsetSwgSurveyDiagram() {
  const { ref, shouldAnimate } = useInView(0.2);
  const [activeNode, setActiveNode] = useState<number>(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => {
      setActiveNode((prev) => (prev + 1) % 4);
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeNode, shouldAnimate]);

  const inflowPath = "M 188 240 L 310 240";
  const startX = 310 + HOUSEHOLDS[activeNode].cardPos.left + 184;
  const startY = 70 + HOUSEHOLDS[activeNode].cardPos.top + 54;

  const end1X = 696;
  const end1Y = 154;
  const end2X = 696;
  const end2Y = 326;

  const mid1X = (startX + end1X) / 2;
  const mid2X = (startX + end2X) / 2;

  const path1 = `M ${startX} ${startY} C ${mid1X} ${startY}, ${mid1X} ${end1Y}, ${end1X} ${end1Y}`;
  const path2 = `M ${startX} ${startY} C ${mid2X} ${startY}, ${mid2X} ${end2Y}, ${end2X} ${end2Y}`;

  return (
    <DiagramFrame
      containerRef={ref}
      label="Household survey data from Safe Water Gardens is mapped and shared with SWG Operations and the Indonesian Ministry"
      desktop={
        <div className="relative flex h-[480px] w-[960px] items-center justify-between p-12 select-none">
          <svg className="pointer-events-none absolute inset-0 h-[480px] w-[960px] overflow-visible">
            <defs>
              <style>{`
                @keyframes ogSwgDashFlow {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                .og-swg-flow-stream {
                  animation: ogSwgDashFlow 2.2s linear infinite;
                }
              `}</style>
            </defs>

            <path
              d={inflowPath}
              fill="none"
              stroke="var(--sunset-sec)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
              className="og-swg-flow-stream"
            />
            <circle cx="188" cy="240" r="3" fill="var(--sunset-sec)" />
            <rect x="307" y="237" width="6" height="6" rx="1.5" fill="var(--sunset-ink)" />
            <circle r="2.8" fill="#F5A623" opacity="0.95">
              <animateMotion dur="2.0s" repeatCount="indefinite" path={inflowPath} />
            </circle>

            <rect x="693" y="151" width="6" height="6" rx="1.5" fill="var(--sunset-ink)" />
            <rect x="693" y="323" width="6" height="6" rx="1.5" fill="var(--sunset-ink)" />

            <path
              d={path1}
              fill="none"
              stroke="var(--sunset-sec)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
              className="og-swg-flow-stream transition-all duration-300 ease-out"
            />
            <path
              d={path2}
              fill="none"
              stroke="var(--sunset-sec)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
              className="og-swg-flow-stream transition-all duration-300 ease-out"
            />

            <circle r="2.8" fill="#E55217" opacity="0.95">
              <animateMotion dur="2.4s" repeatCount="indefinite" path={path1} />
            </circle>
            <circle r="2.8" fill="#C62032" opacity="0.95">
              <animateMotion dur="2.8s" repeatCount="indefinite" path={path2} />
            </circle>

            <circle
              cx={startX}
              cy={startY}
              r="3.5"
              fill="#E55217"
              className="transition-all duration-300 ease-out"
            />
          </svg>

          <IntakeCard className="z-10 w-[140px] shrink-0" />
          <MapOrb activeNode={activeNode} onSelectNode={setActiveNode} />
          <div className="z-10 flex w-[216px] shrink-0 flex-col gap-4">
            <SwgOperationsCard activeNode={activeNode} className="h-[156px]" />
            <IndonesianGovCard activeNode={activeNode} className="h-[156px]" />
          </div>
        </div>
      }
      mobile={
        <div className="flex flex-col items-center gap-2">
          <IntakeCard className="w-full max-w-[220px]" />
          <DownArrow />
          <div className="origin-center scale-[0.85]">
            <MapOrb activeNode={activeNode} onSelectNode={setActiveNode} />
          </div>
          <DownArrow />
          <div className="flex w-full max-w-[280px] flex-col gap-4">
            <SwgOperationsCard activeNode={activeNode} className="min-h-[140px]" />
            <IndonesianGovCard activeNode={activeNode} className="min-h-[140px]" />
          </div>
          <div className="mt-6 flex flex-col gap-1">
            {caption}
            {subcaption}
          </div>
        </div>
      }
    />
  );
}
