"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SpecsSidebar from "@/components/layout/SpecsSidebar";
import AdUnit from "@/components/monetization/AdUnit";
import CanvasControls from "@/components/CanvasControls";
import { useElementSize } from "@/hooks/useElementSize";

export interface DeviceValues {
  diagonal: string;
  aspectRatio: string;
  width: string;
  height: string;
  cornerStyle: "rounded" | "square";
}

export interface ComparisonState {
  device1: DeviceValues;
  device2: DeviceValues;
  device3: DeviceValues;
}

interface PopularComparison {
  label: string;
  order: Array<keyof ComparisonState>;
  devices: ComparisonState;
}

const POPULAR_COMPARISONS: PopularComparison[] = [
  {
    label: 'Monitor 24" vs 27" (16:9)',
    order: ["device1", "device2"],
    devices: {
      device1: {
        diagonal: "24",
        aspectRatio: "16:9",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device2: {
        diagonal: "27",
        aspectRatio: "16:9",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device3: {
        diagonal: "5.4",
        aspectRatio: "18.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
    },
  },
  {
    label: 'Monitor 27" vs 34" Ultrawide',
    order: ["device1", "device2"],
    devices: {
      device1: {
        diagonal: "27",
        aspectRatio: "16:9",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device2: {
        diagonal: "34",
        aspectRatio: "21:9",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device3: {
        diagonal: "5.4",
        aspectRatio: "18.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
    },
  },
  {
    label: 'MacBook Air 13.6" vs Pro 16.2"',
    order: ["device1", "device2"],
    devices: {
      device1: {
        diagonal: "13.6",
        aspectRatio: "16:10",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device2: {
        diagonal: "16.2",
        aspectRatio: "16:10",
        width: "",
        height: "",
        cornerStyle: "square",
      },
      device3: {
        diagonal: "5.4",
        aspectRatio: "18.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
    },
  },
  {
    label: "iPhone 16e vs Galaxy S24+",
    order: ["device1", "device2"],
    devices: {
      device1: {
        diagonal: "6.1",
        aspectRatio: "19.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
      device2: {
        diagonal: "6.7",
        aspectRatio: "19.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
      device3: {
        diagonal: "5.4",
        aspectRatio: "18.5:9",
        width: "",
        height: "",
        cornerStyle: "rounded",
      },
    },
  },
];

const calculateDimensions = (diagonalInch: number, ratioStr: string) => {
  if (!diagonalInch || !ratioStr.includes(":")) return { width: 0, height: 0 };
  const [ratioX, ratioY] = ratioStr.split(":").map(Number);
  if (!ratioX || !ratioY) return { width: 0, height: 0 };

  const diagonalMm = diagonalInch * 25.4;
  const k = diagonalMm / Math.sqrt(ratioX * ratioX + ratioY * ratioY);

  return { width: ratioX * k, height: ratioY * k };
};

export default function Home() {
  const [devices, setDevices] = useState<ComparisonState>({
    device1: {
      diagonal: "24",
      aspectRatio: "16:9",
      width: "",
      height: "",
      cornerStyle: "square",
    },
    device2: {
      diagonal: "27",
      aspectRatio: "16:9",
      width: "",
      height: "",
      cornerStyle: "square",
    },
    device3: {
      diagonal: "5.4",
      aspectRatio: "18.5:9",
      width: "",
      height: "",
      cornerStyle: "rounded",
    },
  });

  const [deviceOrder, setDeviceOrder] = useState<Array<keyof ComparisonState>>([
    "device1",
    "device2",
  ]);

  const [isStacked, setIsStacked] = useState<boolean>(false);
  const [isRotated, setIsRotated] = useState<boolean>(false);
  const [overlapAlign, setOverlapAlign] = useState<"center" | "corner">(
    "center",
  );

  const [canvasRef, canvasSize] = useElementSize<HTMLDivElement>();

  const handleLoadPreset = (
    presetDevices: ComparisonState,
    presetOrder: Array<keyof ComparisonState>,
  ) => {
    setDevices(presetDevices);
    setDeviceOrder(presetOrder);
  };

  const d1Specs = calculateDimensions(
    Number(devices.device1.diagonal),
    devices.device1.aspectRatio,
  );
  const d2Specs = calculateDimensions(
    Number(devices.device2.diagonal),
    devices.device2.aspectRatio,
  );
  const d3Specs = calculateDimensions(
    Number(devices.device3.diagonal),
    devices.device3.aspectRatio,
  );

  const activeDeviceSpecs = deviceOrder.map((key) => {
    const spec =
      key === "device1" ? d1Specs : key === "device2" ? d2Specs : d3Specs;
    return {
      w: isRotated ? spec.height : spec.width,
      h: isRotated ? spec.width : spec.height,
    };
  });

  const maxActiveHeightMm = Math.max(...activeDeviceSpecs.map((d) => d.h), 1);

  let totalActiveWidthMm = 0;
  if (isStacked) {
    totalActiveWidthMm = Math.max(...activeDeviceSpecs.map((d) => d.w), 1);
  } else {
    totalActiveWidthMm = activeDeviceSpecs.reduce((sum, d) => sum + d.w, 0);
  }

  const CANVAS_PADDING = 64;
  const MAX_CANVAS_HEIGHT_PX = Math.max(canvasSize.height - CANVAS_PADDING, 1);
  const MAX_CANVAS_WIDTH_PX = Math.max(canvasSize.width - CANVAS_PADDING, 1);

  const scaleFactorH = MAX_CANVAS_HEIGHT_PX / maxActiveHeightMm;
  const scaleFactorW = MAX_CANVAS_WIDTH_PX / totalActiveWidthMm;

  const scaleFactor = Math.min(scaleFactorH, scaleFactorW);

  const getDevicePixels = (wMm: number, hMm: number) => {
    const width = (isRotated ? hMm : wMm) * scaleFactor;
    const height = (isRotated ? wMm : hMm) * scaleFactor;
    return { width, height };
  };

  const d1Px = getDevicePixels(d1Specs.width, d1Specs.height);
  const d2Px = getDevicePixels(d2Specs.width, d2Specs.height);
  const d3Px = getDevicePixels(d3Specs.width, d3Specs.height);

  const LEGEND_PREFIX: Record<keyof ComparisonState, string> = {
    device1: "D1",
    device2: "D2",
    device3: "D3",
  };
  const LEGEND_STYLES: Record<keyof ComparisonState, string> = {
    device1: "text-teal-400 border-teal-500/30",
    device2: "text-purple-400 border-purple-500/30",
    device3: "text-amber-400 border-amber-500/30",
  };
  const pxByKey: Record<keyof ComparisonState, { height: number }> = {
    device1: d1Px,
    device2: d2Px,
    device3: d3Px,
  };
  const legendItems = deviceOrder
    .filter((key) => pxByKey[key].height > 0)
    .map((key) => ({ key, diagonal: devices[key].diagonal }));

  const devicesWithCalculatedSpecs = {
    device1: {
      ...devices.device1,
      width: d1Specs.width.toFixed(1),
      height: d1Specs.height.toFixed(1),
    },
    device2: {
      ...devices.device2,
      width: d2Specs.width.toFixed(1),
      height: d2Specs.height.toFixed(1),
    },
    device3: {
      ...devices.device3,
      width: d3Specs.width.toFixed(1),
      height: d3Specs.height.toFixed(1),
    },
  };

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-zinc-100 font-sans flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-5">
          <CanvasControls
            isStacked={isStacked}
            setIsStacked={setIsStacked}
            isRotated={isRotated}
            setIsRotated={setIsRotated}
          />

          <div
            ref={canvasRef}
            className="relative w-full min-h-125 bg-[#111115] border-2 border-neutral-700 rounded-xl p-8 flex items-end justify-center shadow-2xl transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none opacity-10">
              {[...Array(72)].map((_, i) => (
                <div
                  key={i}
                  className="border-[0.5px] border-neutral-500"
                ></div>
              ))}
            </div>

            {isStacked && (
              <div className="absolute top-4 left-5 flex bg-neutral-900/90 border border-neutral-700 rounded p-0.5 z-20 font-mono text-[10px] items-center gap-1 shadow-md">
                <button
                  onClick={() => setOverlapAlign("center")}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer font-bold ${
                    overlapAlign === "center"
                      ? "bg-purple-600/30 text-purple-400 border border-purple-500/40"
                      : "text-neutral-400 hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  Center
                </button>
                <button
                  onClick={() => setOverlapAlign("corner")}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer font-bold ${
                    overlapAlign === "corner"
                      ? "bg-purple-600/30 text-purple-400 border border-purple-500/40"
                      : "text-neutral-400 hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  Corner Alignment
                </button>
              </div>
            )}

            <span className="absolute top-4 right-5 font-mono text-[10px] text-neutral-400 border border-neutral-700 bg-neutral-900/80 px-2 py-0.5 rounded tracking-widest uppercase">
              {isRotated ? "Landscape Mode" : "Portrait Mode"}
            </span>

            {legendItems.length > 0 && (
              <div className="absolute top-14 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-2 z-30 pointer-events-none max-w-[85%]">
                {legendItems.map(({ key, diagonal }) => (
                  <span
                    key={key}
                    className={`text-xs font-bold font-mono bg-[#111115]/90 px-2 py-0.5 border rounded whitespace-nowrap ${LEGEND_STYLES[key]}`}
                  >
                    {LEGEND_PREFIX[key]}: {diagonal}"
                  </span>
                ))}
              </div>
            )}

            <div
              className={`w-full h-full flex items-end justify-center transition-all duration-500 ${
                isStacked
                  ? "relative min-h-95"
                  : "gap-3 sm:gap-5 flex-row animate-scale-up"
              }`}
            >
              {deviceOrder.map((key, idx) => {
                if (key === "device1" && d1Px.height > 0) {
                  const bStyle =
                    devices.device1.cornerStyle === "square"
                      ? "rounded-sm"
                      : "rounded-[2rem]";
                  return (
                    <div
                      key="device1"
                      style={{
                        width: `${d1Px.width}px`,
                        height: `${d1Px.height}px`,
                        order: idx,
                        zIndex: idx,
                      }}
                      className={`border-2 border-teal-400 flex flex-col items-center pt-2 transition-all duration-300 hover:scale-[1.02] group shrink-0 ${bStyle} ${
                        isStacked
                          ? `absolute bottom-0 bg-teal-950/10 backdrop-blur-[1px] mix-blend-screen shadow-[0_0_25px_rgba(45,212,191,0.08)] ${
                              overlapAlign === "corner"
                                ? "left-0"
                                : "left-1/2 -translate-x-1/2"
                            }`
                          : "relative bg-teal-950/20 shadow-[0_0_20px_rgba(45,212,191,0.1)]"
                      }`}
                    />
                  );
                }

                if (key === "device2" && d2Px.height > 0) {
                  const bStyle =
                    devices.device2.cornerStyle === "square"
                      ? "rounded-sm"
                      : "rounded-[2rem]";
                  return (
                    <div
                      key="device2"
                      style={{
                        width: `${d2Px.width}px`,
                        height: `${d2Px.height}px`,
                        order: idx,
                        zIndex: idx,
                      }}
                      className={`border-2 border-purple-400 flex flex-col items-center pt-2 transition-all duration-300 hover:scale-[1.02] group shrink-0 ${bStyle} ${
                        isStacked
                          ? `absolute bottom-0 bg-purple-950/10 backdrop-blur-[1px] mix-blend-screen shadow-[0_0_25px_rgba(192,132,252,0.08)] ${
                              overlapAlign === "corner"
                                ? "left-0"
                                : "left-1/2 -translate-x-1/2"
                            }`
                          : "relative bg-purple-950/20 shadow-[0_0_20px_rgba(192,132,252,0.1)]"
                      }`}
                    />
                  );
                }

                if (key === "device3" && d3Px.height > 0) {
                  const bStyle =
                    devices.device3.cornerStyle === "square"
                      ? "rounded-sm"
                      : "rounded-[2rem]";
                  return (
                    <div
                      key="device3"
                      style={{
                        width: `${d3Px.width}px`,
                        height: `${d3Px.height}px`,
                        order: idx,
                        zIndex: idx,
                      }}
                      className={`border-2 border-amber-400 flex flex-col items-center pt-2 transition-all duration-300 hover:scale-[1.02] group shrink-0 ${bStyle} ${
                        isStacked
                          ? `absolute bottom-0 bg-amber-950/10 backdrop-blur-[1px] mix-blend-screen shadow-[0_0_25px_rgba(251,191,36,0.08)] ${
                              overlapAlign === "corner"
                                ? "left-0"
                                : "left-1/2 -translate-x-1/2"
                            }`
                          : "relative bg-amber-950/20 shadow-[0_0_20px_rgba(251,191,36,0.1)]"
                      }`}
                    />
                  );
                }

                return null;
              })}
            </div>
          </div>

          <div className="mt-2 select-none">
            <h3 className="font-semibold text-neutral-400 mb-3 tracking-wide uppercase text-xs font-mono">
              Popular Comparisons
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {POPULAR_COMPARISONS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLoadPreset(item.devices, item.order)}
                  className="bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-zinc-200 px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer active:scale-95"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <AdUnit type="leaderboard" />
        </div>

        <SpecsSidebar
          devices={devicesWithCalculatedSpecs}
          setDevices={setDevices}
          deviceOrder={deviceOrder}
          setDeviceOrder={setDeviceOrder}
        />
      </main>

      <Footer />
    </div>
  );
}
