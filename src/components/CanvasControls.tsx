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

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center bg-neutral-950 border-2 border-neutral-700 rounded-lg p-0.5 gap-0.5">
          <button
            type="button"
            onClick={() => setIsStacked(false)}
            aria-pressed={!isStacked}
            className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
              !isStacked
                ? "bg-purple-950/40 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.15)]"
                : "text-neutral-500 hover:text-zinc-300"
            }`}
          >
            🔳 Side by Side
          </button>
          <button
            type="button"
            onClick={() => setIsStacked(true)}
            aria-pressed={isStacked}
            className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
              isStacked
                ? "bg-purple-950/40 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.15)]"
                : "text-neutral-500 hover:text-zinc-300"
            }`}
          >
            🔲 Overlapped
          </button>
        </div>

        <div className="flex items-center bg-neutral-950 border-2 border-neutral-700 rounded-lg p-0.5 gap-0.5">
          <button
            type="button"
            onClick={() => setIsRotated(false)}
            aria-pressed={!isRotated}
            className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider transition-all duration-200 ${
              !isRotated
                ? "bg-amber-950/40 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]"
                : "text-neutral-500 hover:text-zinc-300"
            }`}
          >
            Portrait
          </button>
          <button
            type="button"
            onClick={() => setIsRotated(true)}
            aria-pressed={isRotated}
            className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider transition-all duration-200 ${
              isRotated
                ? "bg-amber-950/40 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]"
                : "text-neutral-500 hover:text-zinc-300"
            }`}
          >
            Landscape
          </button>
        </div>
      </div>
    </div>
  );
}
