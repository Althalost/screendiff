import { ComparisonState } from "@/lib/types";
import { calculateDimensions, Dimensions } from "@/lib/geometry";

const CANVAS_PADDING = 64;
export const LABEL_GAP_PX = 14;

interface UseDeviceGeometryArgs {
  devices: ComparisonState;
  deviceOrder: Array<keyof ComparisonState>;
  isStacked: boolean;
  isRotated: boolean;
  canvasSize: { width: number; height: number };
}

export function useDeviceGeometry({
  devices,
  deviceOrder,
  isStacked,
  isRotated,
  canvasSize,
}: UseDeviceGeometryArgs) {
  const specsByKey: Record<keyof ComparisonState, Dimensions> = {
    device1: calculateDimensions(
      Number(devices.device1.diagonal),
      devices.device1.aspectRatio,
    ),
    device2: calculateDimensions(
      Number(devices.device2.diagonal),
      devices.device2.aspectRatio,
    ),
    device3: calculateDimensions(
      Number(devices.device3.diagonal),
      devices.device3.aspectRatio,
    ),
  };

  const activeDeviceSpecs = deviceOrder.map((key) => {
    const spec = specsByKey[key];
    return {
      w: isRotated ? spec.height : spec.width,
      h: isRotated ? spec.width : spec.height,
    };
  });

  const maxActiveHeightMm = Math.max(...activeDeviceSpecs.map((d) => d.h), 1);

  const totalActiveWidthMm = isStacked
    ? Math.max(...activeDeviceSpecs.map((d) => d.w), 1)
    : activeDeviceSpecs.reduce((sum, d) => sum + d.w, 0);

  const maxCanvasHeightPx = Math.max(canvasSize.height - CANVAS_PADDING, 1);
  const maxCanvasWidthPx = Math.max(canvasSize.width - CANVAS_PADDING, 1);

  const scaleFactorH = maxCanvasHeightPx / maxActiveHeightMm;
  const scaleFactorW = maxCanvasWidthPx / totalActiveWidthMm;
  const scaleFactor = Math.min(scaleFactorH, scaleFactorW);

  const getDevicePixels = (wMm: number, hMm: number) => ({
    width: (isRotated ? hMm : wMm) * scaleFactor,
    height: (isRotated ? wMm : hMm) * scaleFactor,
  });

  const pxByKey: Record<
    keyof ComparisonState,
    { width: number; height: number }
  > = {
    device1: getDevicePixels(
      specsByKey.device1.width,
      specsByKey.device1.height,
    ),
    device2: getDevicePixels(
      specsByKey.device2.width,
      specsByKey.device2.height,
    ),
    device3: getDevicePixels(
      specsByKey.device3.width,
      specsByKey.device3.height,
    ),
  };

  const maxActiveHeightPx = maxActiveHeightMm * scaleFactor;

  const devicesWithCalculatedSpecs: ComparisonState = {
    device1: {
      ...devices.device1,
      width: specsByKey.device1.width.toFixed(1),
      height: specsByKey.device1.height.toFixed(1),
    },
    device2: {
      ...devices.device2,
      width: specsByKey.device2.width.toFixed(1),
      height: specsByKey.device2.height.toFixed(1),
    },
    device3: {
      ...devices.device3,
      width: specsByKey.device3.width.toFixed(1),
      height: specsByKey.device3.height.toFixed(1),
    },
  };

  const legendItems = deviceOrder
    .filter((key) => pxByKey[key].height > 0)
    .map((key) => ({ key, diagonal: devices[key].diagonal }));

  return {
    pxByKey,
    scaleFactor,
    maxActiveHeightPx,
    devicesWithCalculatedSpecs,
    legendItems,
  };
}
