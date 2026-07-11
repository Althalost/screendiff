type AdType = "leaderboard" | "rectangle";

interface AdConfig {
  classes: string;
  label: string;
}

interface AdUnitProps {
  type?: AdType;
}

export default function AdUnit({ type = "rectangle" }: AdUnitProps) {
  const adSizes: Record<AdType, AdConfig> = {
    leaderboard: {
      classes: "w-[728px] h-[90px] min-w-[728px] min-h-[90px]",
      label: "Leaderboard - 728x90",
    },
    rectangle: {
      classes: "w-[300px] h-[250px] min-w-[300px] min-h-[250px]",
      label: "Medium Rectangle - 300x250",
    },
  };

  const currentAd = adSizes[type];

  return (
    <div className="w-full flex justify-center">
      <div
        className={`${currentAd.classes} bg-neutral-950 border border-dashed border-neutral-800/80 rounded-lg flex flex-col items-center justify-center text-[10px] text-neutral-600 tracking-widest uppercase select-none`}
      >
        <span className="font-mono text-[9px] text-neutral-700 mb-1">
          Ad Space
        </span>
        {currentAd.label}
      </div>
    </div>
  );
}
