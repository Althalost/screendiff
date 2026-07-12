import { ComparisonState } from "@/lib/types";

export const LEGEND_PREFIX: Record<keyof ComparisonState, string> = {
  device1: "D1",
  device2: "D2",
  device3: "D3",
};

export const LEGEND_STYLES: Record<keyof ComparisonState, string> = {
  device1: "text-teal-400 border-teal-500/30",
  device2: "text-purple-400 border-purple-500/30",
  device3: "text-amber-400 border-amber-500/30",
};

export const DEVICE_BOX_STYLES: Record<
  keyof ComparisonState,
  {
    border: string;
    accentBorderLeft: string;
    bgStacked: string;
    bgSideBySide: string;
    shadowStacked: string;
    shadowSideBySide: string;
  }
> = {
  device1: {
    border: "border-teal-400",
    accentBorderLeft: "border-l-teal-400",
    bgStacked: "bg-teal-950/10",
    bgSideBySide: "bg-teal-950/20",
    shadowStacked: "shadow-[0_0_25px_rgba(45,212,191,0.08)]",
    shadowSideBySide: "shadow-[0_0_20px_rgba(45,212,191,0.1)]",
  },
  device2: {
    border: "border-purple-400",
    accentBorderLeft: "border-l-purple-400",
    bgStacked: "bg-purple-950/10",
    bgSideBySide: "bg-purple-950/20",
    shadowStacked: "shadow-[0_0_25px_rgba(192,132,252,0.08)]",
    shadowSideBySide: "shadow-[0_0_20px_rgba(192,132,252,0.1)]",
  },
  device3: {
    border: "border-amber-400",
    accentBorderLeft: "border-l-amber-400",
    bgStacked: "bg-amber-950/10",
    bgSideBySide: "bg-amber-950/20",
    shadowStacked: "shadow-[0_0_25px_rgba(251,191,36,0.08)]",
    shadowSideBySide: "shadow-[0_0_20px_rgba(251,191,36,0.1)]",
  },
};
