"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SpecsSidebar from "@/components/layout/SpecsSidebar";
import AdUnit from "@/components/monetization/AdUnit";
import CanvasControls from "@/components/CanvasControls";
import DeviceBox from "@/components/DeviceBox";
import ComparisonStats from "@/components/ComparisonStats";
import { useElementSize } from "@/hooks/useElementSize";
import { useDeviceGeometry, LABEL_GAP_PX } from "@/hooks/useDeviceGeometry";
import { ComparisonState, PopularComparison } from "@/lib/types";
import { LEGEND_PREFIX, LEGEND_STYLES } from "@/lib/deviceStyles";

export type { DeviceValues, ComparisonState } from "@/lib/types";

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

const INITIAL_DEVICES: ComparisonState = {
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
};

export default function Home() {
  const [devices, setDevices] = useState<ComparisonState>(INITIAL_DEVICES);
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

  const {
    pxByKey,
    maxActiveHeightPx,
    devicesWithCalculatedSpecs,
    legendItems,
  } = useDeviceGeometry({
    devices,
    deviceOrder,
    isStacked,
    isRotated,
    canvasSize,
  });

  const handleLoadPreset = (
    presetDevices: ComparisonState,
    presetOrder: Array<keyof ComparisonState>,
  ) => {
    setDevices(presetDevices);
    setDeviceOrder(presetOrder);
  };

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-zinc-100 font-sans flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto] gap-8">
        <div className="order-1 lg:order-1 lg:col-span-2 lg:row-start-1 flex flex-col gap-5">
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
                <div key={i} className="border-[0.5px] border-neutral-500" />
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

            {isStacked && legendItems.length > 0 && (
              <div
                style={{ bottom: `${maxActiveHeightPx + LABEL_GAP_PX}px` }}
                className={`absolute flex flex-wrap items-center gap-2 z-30 pointer-events-none max-w-[85%] ${
                  overlapAlign === "corner"
                    ? "left-5"
                    : "left-1/2 -translate-x-1/2 justify-center"
                }`}
              >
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
              {deviceOrder.map((key, idx) => (
                <DeviceBox
                  key={key}
                  deviceKey={key}
                  device={devices[key]}
                  px={pxByKey[key]}
                  order={idx}
                  isStacked={isStacked}
                  overlapAlign={overlapAlign}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="order-2 lg:order-2 lg:col-start-3 lg:row-start-1 lg:row-span-2">
          <SpecsSidebar
            devices={devicesWithCalculatedSpecs}
            setDevices={setDevices}
            deviceOrder={deviceOrder}
            setDeviceOrder={setDeviceOrder}
          />
        </div>

        <div className="order-3 lg:order-3 lg:col-span-2 lg:col-start-1 lg:row-start-2 flex flex-col gap-5">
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

          <ComparisonStats
            devices={devicesWithCalculatedSpecs}
            deviceOrder={deviceOrder}
          />

          <AdUnit type="leaderboard" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
