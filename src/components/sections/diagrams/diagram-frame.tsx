import type { ReactNode, RefObject } from "react";
import { ScaledCanvas } from "@/components/ui/scaled-canvas";

export const CANVAS_W = 960;
export const CANVAS_H = 480;

/**
 * md+: the pixel-exact Figma canvas (960×480), scaled down to fit.
 * <md: a stacked layout built from the same step pieces.
 */
export function DiagramFrame({
  label,
  desktop,
  mobile,
  containerRef,
}: {
  label: string;
  desktop: ReactNode;
  mobile: ReactNode;
  containerRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={containerRef} role="group" aria-label={label}>
      <div className="hidden md:block">
        <ScaledCanvas width={CANVAS_W} height={CANVAS_H}>
          {desktop}
        </ScaledCanvas>
      </div>
      <div className="px-4 pt-1 pb-8 md:hidden">{mobile}</div>
    </div>
  );
}
