import { Asset } from "@/components/ui/asset";

/** Arrow between steps in the stacked (mobile) layouts: points down. */
export function DownArrow() {
  return (
    <div className="flex h-10 items-center justify-center">
      <Asset name="workflow-connector-1" width={24} height={24} className="rotate-90" />
    </div>
  );
}

/** Typography used by the step captions inside the diagrams. */
export const stepTitle =
  "font-display text-h4 leading-normal font-bold text-center text-espresso";
export const stepNote = "font-body text-body-sm leading-normal text-center";
