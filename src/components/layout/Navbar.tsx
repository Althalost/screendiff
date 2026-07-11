// src/components/layout/Navbar.js

export default function Navbar() {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-neutral-900 bg-[#0c0c0e]">
      {/* Logo y Nombre de la Marca */}
      <div className="flex items-center gap-2 select-none">
        <span className="text-purple-500 font-bold text-xl animate-pulse">
          ▲
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          ScreenDiff{" "}
          <span className="font-serif italic text-purple-400 font-normal ml-1">
            Compare
          </span>
        </h2>
      </div>

      {/* Etiqueta de Versión o Estado */}
      <div className="text-[10px] font-mono text-neutral-500 bg-neutral-900/50 px-2.5 py-1 rounded-md border border-neutral-800/60 tracking-wider uppercase">
        v1.0.0
      </div>
    </header>
  );
}
