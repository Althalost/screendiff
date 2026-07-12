"use client";

import { ComparisonState } from "@/lib/types";
import { LEGEND_PREFIX, DEVICE_BOX_STYLES } from "@/lib/deviceStyles";

interface ComparisonStatsProps {
  devices: ComparisonState; // ya con width/height calculados (mm), como en SpecsSidebar
  deviceOrder: Array<keyof ComparisonState>;
}

const CARD_TEXT: Record<keyof ComparisonState, string> = {
  device1: "text-teal-400",
  device2: "text-purple-400",
  device3: "text-amber-400",
};

const mmToInch = (mm: number) => mm / 25.4;

export default function ComparisonStats({
  devices,
  deviceOrder,
}: ComparisonStatsProps) {
  const activeKeys = deviceOrder.filter((key) => {
    const w = Number(devices[key].width);
    const h = Number(devices[key].height);
    return w > 0 && h > 0;
  });

  if (activeKeys.length < 2) return null;

  const stats = activeKeys.map((key) => {
    const widthMm = Number(devices[key].width);
    const heightMm = Number(devices[key].height);
    const widthIn = mmToInch(widthMm);
    const heightIn = mmToInch(heightMm);
    return {
      key,
      diagonal: Number(devices[key].diagonal),
      widthIn,
      heightIn,
      areaIn2: widthIn * heightIn,
    };
  });

  const maxArea = Math.max(...stats.map((s) => s.areaIn2));
  const maxDiagonal = Math.max(...stats.map((s) => s.diagonal));

  return (
    <div className="mt-2">
      <h3 className="font-semibold text-neutral-400 mb-3 tracking-wide uppercase text-xs font-mono">
        Comparison Stats
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {stats.map((s) => {
          const areaDiffPct =
            maxArea > 0 ? ((s.areaIn2 - maxArea) / maxArea) * 100 : 0;
          const diagonalDiffPct =
            maxDiagonal > 0
              ? ((s.diagonal - maxDiagonal) / maxDiagonal) * 100
              : 0;
          const isLargest = s.areaIn2 === maxArea;

          return (
            <div
              key={s.key}
              className={`bg-[#111115] border border-neutral-800 border-l-2 rounded-xl rounded-l-none p-4 flex flex-col gap-2.5 shadow-lg ${DEVICE_BOX_STYLES[s.key].border}`}
            >
              <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                <span
                  className={`text-xs font-bold font-mono ${CARD_TEXT[s.key]}`}
                >
                  {LEGEND_PREFIX[s.key]} · {s.diagonal}"
                </span>
                {isLargest && (
                  <span className="text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-wider bg-neutral-900/60 px-1.5 py-0.5 rounded">
                    Largest
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs font-mono">
                <span className="text-neutral-500">Width</span>
                <span className="text-zinc-300 text-right">
                  {s.widthIn.toFixed(2)} in
                </span>

                <span className="text-neutral-500">Height</span>
                <span className="text-zinc-300 text-right">
                  {s.heightIn.toFixed(2)} in
                </span>

                <span className="text-neutral-500">Area</span>
                <span className="text-zinc-300 text-right">
                  {s.areaIn2.toFixed(1)} in²
                </span>
              </div>

              {!isLargest && (
                <div className="border-t border-neutral-900 pt-2 text-[10px] font-mono text-neutral-500 leading-relaxed">
                  <span
                    className={
                      diagonalDiffPct < 0 ? "text-red-400" : "text-emerald-400"
                    }
                  >
                    {Math.abs(diagonalDiffPct).toFixed(1)}%{" "}
                    {diagonalDiffPct < 0 ? "smaller" : "larger"} diagonal
                  </span>
                  {", "}
                  <span
                    className={
                      areaDiffPct < 0 ? "text-red-400" : "text-emerald-400"
                    }
                  >
                    {Math.abs(areaDiffPct).toFixed(1)}%{" "}
                    {areaDiffPct < 0 ? "smaller" : "larger"} area
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
