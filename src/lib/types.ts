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

export interface PopularComparison {
  label: string;
  order: Array<keyof ComparisonState>;
  devices: ComparisonState;
}
