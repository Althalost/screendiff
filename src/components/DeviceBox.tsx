"use client";

import { ComparisonState, DeviceValues } from "@/lib/types";
import {
  LEGEND_PREFIX,
  LEGEND_STYLES,
  DEVICE_BOX_STYLES,
} from "@/lib/deviceStyles";

interface DeviceBoxProps {
  deviceKey: keyof ComparisonState;
  device: DeviceValues;
  px: { width: number; height: number };
  order: number;
  isStacked: boolean;
  overlapAlign: "center" | "corner";
}

export default function DeviceBox({
  deviceKey,
  device,
  px,
  order,
  isStacked,
  overlapAlign,
}: DeviceBoxProps) {
  if (px.height <= 0) return null;

  const style = DEVICE_BOX_STYLES[deviceKey];
  const bStyle =
    device.cornerStyle === "square" ? "rounded-sm" : "rounded-[2rem]";

  if (!isStacked) {
    return (
      <div
        style={{ order, zIndex: order }}
        className="flex flex-col items-center gap-1.5 shrink-0"
      >
        <span
          className={`text-xs font-bold font-mono bg-[#111115]/90 px-2 py-0.5 border rounded whitespace-nowrap ${LEGEND_STYLES[deviceKey]}`}
        >
          {LEGEND_PREFIX[deviceKey]}: {device.diagonal}"
        </span>
        <div
          style={{ width: `${px.width}px`, height: `${px.height}px` }}
          className={`border-2 ${style.border} ${style.bgSideBySide} ${style.shadowSideBySide} transition-all duration-300 hover:scale-[1.02] group ${bStyle}`}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: `${px.width}px`,
        height: `${px.height}px`,
        order,
        zIndex: order,
      }}
      className={`border-2 ${style.border} flex flex-col items-center pt-2 transition-all duration-300 hover:scale-[1.02] group shrink-0 absolute bottom-0 ${style.bgStacked} backdrop-blur-[1px] mix-blend-screen ${style.shadowStacked} ${bStyle} ${
        overlapAlign === "corner" ? "left-0" : "left-1/2 -translate-x-1/2"
      }`}
    />
  );
}
