"use client";

interface CanvasControlsProps {
  isStacked: boolean;
  setIsStacked: (value: boolean) => void;
  isRotated: boolean;
  setIsRotated: (value: boolean) => void;
}

export default function CanvasControls({
  isStacked,
  setIsStacked,
  isRotated,
  setIsRotated,
}: CanvasControlsProps) {
  return (
    <div className="w-full bg-[#121215] border-2 border-neutral-700 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-md select-none font-mono text-xs">
      <div className="flex items-center gap-2 text-neutral-400 pl-1">
        <span className="text-purple-500">⚙</span>
        <span>View Modes:</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsStacked(!isStacked)}
          className={`px-4 py-2 rounded-lg border-2 font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
            isStacked
              ? "bg-purple-950/40 border-purple-400 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
              : "bg-neutral-950 border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-zinc-200"
          }`}
        >
          <span>{isStacked ? "🔲 Overlapped" : "🔳 Side by Side"}</span>
        </button>

        <button
          onClick={() => setIsRotated(!isRotated)}
          className={`px-4 py-2 rounded-lg border-2 font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
            isRotated
              ? "bg-amber-950/40 border-amber-400 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
              : "bg-neutral-950 border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-zinc-200"
          }`}
        >
          <span>🔄 Rotate 90°</span>
          <span className="text-[10px] opacity-60">
            ({isRotated ? "Landscape" : "Portrait"})
          </span>
        </button>
      </div>
    </div>
  );
}
