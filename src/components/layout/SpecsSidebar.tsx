"use client";

import { useState } from "react";
import { ComparisonState, DeviceValues } from "@/lib/types";

interface SpecsSidebarProps {
  devices: ComparisonState;
  setDevices: React.Dispatch<React.SetStateAction<ComparisonState>>;
  deviceOrder: Array<keyof ComparisonState>;
  setDeviceOrder: React.Dispatch<
    React.SetStateAction<Array<keyof ComparisonState>>
  >;
}

const isValidDiagonal = (value: string): boolean => {
  const trimmed = value.trim();
  if (trimmed === "") return false;
  const num = Number(trimmed);
  return !Number.isNaN(num) && num > 0;
};

const ASPECT_RATIO_PATTERN = /^\d+(\.\d+)?\s*:\s*\d+(\.\d+)?$/;
const isValidAspectRatio = (value: string): boolean =>
  ASPECT_RATIO_PATTERN.test(value.trim());

const ASPECT_RATIO_PRESETS = [
  "16:9",
  "21:9",
  "16:10",
  "19.5:9",
  "18.5:9",
  "4:3",
  "1:1",
];

export default function SpecsSidebar({
  devices,
  setDevices,
  deviceOrder,
  setDeviceOrder,
}: SpecsSidebarProps) {
  const handleInputChange = (
    deviceKey: keyof ComparisonState,
    field: keyof DeviceValues,
    value: string,
  ) => {
    setDevices((prev) => ({
      ...prev,
      [deviceKey]: {
        ...prev[deviceKey],
        [field]: value,
      },
    }));
  };

  const [customAspectRatio, setCustomAspectRatio] = useState<
    Partial<Record<keyof ComparisonState, boolean>>
  >({});

  const isCustomAspectRatio = (
    deviceKey: keyof ComparisonState,
    value: string,
  ): boolean =>
    customAspectRatio[deviceKey] ??
    !ASPECT_RATIO_PRESETS.includes(value.trim());

  const handleAspectRatioSelect = (
    deviceKey: keyof ComparisonState,
    selected: string,
  ) => {
    if (selected === "__custom__") {
      setCustomAspectRatio((prev) => ({ ...prev, [deviceKey]: true }));
      return;
    }
    setCustomAspectRatio((prev) => ({ ...prev, [deviceKey]: false }));
    handleInputChange(deviceKey, "aspectRatio", selected);
  };

  const getDeviceColorClass = (key: string) => {
    if (key === "device1") return "text-teal-400 border-teal-500/20";
    if (key === "device2") return "text-purple-400 border-purple-500/20";
    return "text-amber-400 border-amber-500/20";
  };

  const moveDeviceDown = (deviceKey: keyof ComparisonState) => {
    setDeviceOrder((prev) => {
      const idx = prev.indexOf(deviceKey);
      if (idx === -1) return prev;

      const nextIdx = (idx + 1) % prev.length;
      const next = [...prev];
      [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
      return next;
    });
  };

  const moveDeviceUp = (deviceKey: keyof ComparisonState) => {
    setDeviceOrder((prev) => {
      const idx = prev.indexOf(deviceKey);
      if (idx === -1) return prev;

      const prevIdx = (idx - 1 + prev.length) % prev.length;
      const next = [...prev];
      [next[idx], next[prevIdx]] = [next[prevIdx], next[idx]];
      return next;
    });
  };

  return (
    <aside className="bg-[#111115] border-2 border-neutral-700 rounded-xl p-4 flex flex-col gap-3.5 shadow-2xl h-fit w-full">
      <div className="border-b border-neutral-900 pb-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider font-mono text-zinc-400">
          Screen Configurator
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {deviceOrder.map((deviceKey) => {
          const device = devices[deviceKey];
          const label =
            deviceKey === "device1"
              ? "Device 1"
              : deviceKey === "device2"
                ? "Device 2"
                : "Device 3";
          const colorClass = getDeviceColorClass(deviceKey);

          const diagonalValid = isValidDiagonal(device.diagonal);
          const aspectRatioValid = isValidAspectRatio(device.aspectRatio);

          const errorInputClass =
            "border-red-600/70 focus:border-red-500 bg-red-950/10";
          const okInputClass =
            "border-neutral-800 focus:border-neutral-700 bg-neutral-950";

          return (
            <div
              key={deviceKey}
              className="border border-neutral-800/60 bg-[#16161a]/30 rounded-lg p-3 flex flex-col gap-2.5"
            >
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs font-bold font-mono ${colorClass.split(" ")[0]}`}
                >
                  {label}
                </span>

                <div className="flex items-center gap-1.5">
                  {deviceKey === "device3" && (
                    <button
                      type="button"
                      onClick={() =>
                        setDeviceOrder((prev) =>
                          prev.filter((k) => k !== "device3"),
                        )
                      }
                      className="text-red-400 hover:text-red-300 text-[10px] font-mono font-bold bg-red-950/30 hover:bg-red-950/60 border border-red-900/40 px-2 py-0.5 rounded transition-all cursor-pointer dynamic-delete"
                    >
                      ✕ Remove
                    </button>
                  )}

                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => moveDeviceUp(deviceKey)}
                      aria-label={`Move ${label} up (wraps to bottom)`}
                      title="Move up"
                      className="text-neutral-600 hover:text-neutral-300 hover:border-neutral-700 text-[10px] bg-neutral-900/60 border border-neutral-800 px-1.5 py-0.5 rounded transition-all"
                    >
                      ▲
                    </button>
                    <button
                      type="button"
                      onClick={() => moveDeviceDown(deviceKey)}
                      aria-label={`Move ${label} down (wraps to top)`}
                      title="Move down"
                      className="text-neutral-600 hover:text-neutral-300 hover:border-neutral-700 text-[10px] bg-neutral-900/60 border border-neutral-800 px-1.5 py-0.5 rounded transition-all"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase font-mono tracking-wide">
                    Diagonal (In):
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={device.diagonal}
                    onChange={(e) =>
                      handleInputChange(deviceKey, "diagonal", e.target.value)
                    }
                    aria-invalid={!diagonalValid}
                    className={`border rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none font-mono w-full transition-colors ${
                      diagonalValid ? okInputClass : errorInputClass
                    }`}
                  />
                  {!diagonalValid && (
                    <span className="text-[9px] text-red-400 font-mono leading-tight">
                      Enter a number greater than 0
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase font-mono tracking-wide">
                    Aspect Ratio:
                  </label>

                  <select
                    value={
                      isCustomAspectRatio(deviceKey, device.aspectRatio)
                        ? "__custom__"
                        : device.aspectRatio.trim()
                    }
                    onChange={(e) =>
                      handleAspectRatioSelect(deviceKey, e.target.value)
                    }
                    className="bg-neutral-950 border border-neutral-800 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-neutral-700 font-mono w-full"
                  >
                    {ASPECT_RATIO_PRESETS.map((preset) => (
                      <option key={preset} value={preset}>
                        {preset}
                      </option>
                    ))}
                    <option value="__custom__">Custom…</option>
                  </select>

                  {isCustomAspectRatio(deviceKey, device.aspectRatio) && (
                    <input
                      type="text"
                      value={device.aspectRatio}
                      onChange={(e) =>
                        handleInputChange(
                          deviceKey,
                          "aspectRatio",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. 17:9"
                      aria-invalid={!aspectRatioValid}
                      className={`border rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none font-mono w-full transition-colors ${
                        aspectRatioValid ? okInputClass : errorInputClass
                      }`}
                    />
                  )}

                  {!aspectRatioValid && (
                    <span className="text-[9px] text-red-400 font-mono leading-tight">
                      Use format W:H, e.g. 16:9
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-neutral-500 uppercase font-mono tracking-wide">
                    Width (Mm):
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={device.width ? device.width.replace(".", ",") : "0"}
                    className="bg-neutral-950/40 border border-neutral-800 rounded px-2.5 py-1 text-xs text-neutral-500 cursor-not-allowed font-mono w-full"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-neutral-500 uppercase font-mono tracking-wide">
                    Height (Mm):
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={
                      device.height ? device.height.replace(".", ",") : "0"
                    }
                    className="bg-neutral-950/40 border border-neutral-800 rounded px-2.5 py-1 text-xs text-neutral-500 cursor-not-allowed font-mono w-full"
                  />
                </div>

                <div className="col-span-2 flex items-center justify-between mt-1 border-t border-neutral-900/60 pt-2 gap-2">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase font-mono tracking-wider shrink-0">
                    Corners:
                  </label>
                  <div className="flex gap-1.5 w-2/3 justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        handleInputChange(deviceKey, "cornerStyle", "rounded")
                      }
                      className={`px-2.5 py-0.5 rounded text-[10px] font-mono border transition-all cursor-pointer flex-1 text-center ${
                        device.cornerStyle === "rounded"
                          ? "bg-neutral-900 border-neutral-700 text-teal-400 font-bold shadow-sm"
                          : "bg-neutral-950 border-neutral-800 text-neutral-500 hover:text-neutral-400"
                      }`}
                    >
                      ◯ Rnd
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleInputChange(deviceKey, "cornerStyle", "square")
                      }
                      className={`px-2.5 py-0.5 rounded text-[10px] font-mono border transition-all cursor-pointer flex-1 text-center ${
                        device.cornerStyle === "square"
                          ? "bg-neutral-900 border-neutral-700 text-zinc-300 font-bold shadow-sm"
                          : "bg-neutral-950 border-neutral-800 text-neutral-500 hover:text-neutral-400"
                      }`}
                    >
                      ☐ Sq
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!deviceOrder.includes("device3") && (
        <div className="mt-0.5">
          <button
            type="button"
            onClick={() =>
              setDeviceOrder((prev) =>
                prev.includes("device3") ? prev : [...prev, "device3"],
              )
            }
            className="w-full bg-transparent hover:bg-neutral-900/40 border border-dashed border-neutral-800 text-neutral-500 hover:text-zinc-300 text-[10px] py-1.5 rounded font-mono font-bold transition-all uppercase tracking-wider cursor-pointer text-center"
          >
            + Add 3rd Device (Custom)
          </button>
        </div>
      )}
    </aside>
  );
}
