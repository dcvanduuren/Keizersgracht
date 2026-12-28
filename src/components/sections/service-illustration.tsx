import type { ReactNode } from "react";
import type { ServiceId } from "@/data/services";

function Tag({
  x,
  y,
  width,
  children,
  tone = "canvas",
}: {
  x: number;
  y: number;
  width: number;
  children: ReactNode;
  tone?: "canvas" | "coral" | "espresso";
}) {
  const fill = { canvas: "#F5F4ED", coral: "#FF6037", espresso: "#351E1C" }[tone];
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={30}
        rx={4}
        fill={fill}
        stroke={tone === "canvas" ? "rgba(53,30,28,0.12)" : "none"}
      />
      <text
        x={x + width / 2}
        y={y + 19}
        textAnchor="middle"
        className="font-body text-[11.5px] font-semibold"
        fill={tone === "espresso" ? "#F5F4ED" : "#351E1C"}
      >
        {children}
      </text>
    </g>
  );
}

function Flow({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="#733635"
      strokeWidth={1.5}
      strokeDasharray="4 4"
      className="anim-orbit-flow-16"
    />
  );
}

const illustrations: Record<ServiceId, ReactNode> = {
  ai: (
    <>
      <Flow d="M 120 35 C 141 35, 132 80, 154 80" />
      <Flow d="M 120 80 H 154" />
      <Flow d="M 120 125 C 141 125, 132 80, 154 80" />
      <Flow d="M 194 80 H 222" />
      <Tag x={1} y={20} width={119}>Client messages</Tag>
      <Tag x={1} y={65} width={119}>Technical reports</Tag>
      <Tag x={1} y={110} width={119}>CRM</Tag>
      <Tag x={154} y={65} width={40} tone="espresso">AI</Tag>
      <Tag x={222} y={65} width={114} tone="coral">Ready to check</Tag>
    </>
  ),
  operations: (
    <>
      <Flow d="M 170 35 H 262 Q 280 35 280 53 V 107 Q 280 125 262 125 H 78 Q 60 125 60 107 V 53 Q 60 35 78 35 H 170" />
      <Tag x={130} y={20} width={80}>Forms</Tag>
      <Tag x={234} y={65} width={92}>Staff roster</Tag>
      <Tag x={114} y={110} width={112}>Prices &amp; quotes</Tag>
      <Tag x={20} y={65} width={80}>Orders</Tag>
      <text x={170} y={84} textAnchor="middle" className="font-display text-[14px] font-bold" fill="#351E1C">
        Runs by itself
      </text>
    </>
  ),
  partner: (
    <>
      <Flow d="M 60 125 H 114 V 80 H 224 V 35 H 262" />
      <Tag x={16} y={110} width={72}>Today</Tag>
      <Tag x={112} y={65} width={116} tone="espresso">You + us</Tag>
      <Tag x={244} y={20} width={80} tone="coral">AI native</Tag>
    </>
  ),
};

export function ServiceIllustration({ id }: { id: ServiceId }) {
  return (
    <svg aria-hidden viewBox="0 0 340 160" className="mx-auto block w-full max-w-[380px]">
      {illustrations[id]}
    </svg>
  );
}
