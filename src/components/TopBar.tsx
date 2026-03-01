import React from "react";

export const TopBar: React.FC = () => {
  return (
    <header className="flex items-center justify-between border-b border-slate-800/80 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40 px-8 py-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900/90 ring-1 ring-cyan-500/60 shadow-[0_0_22px_rgba(34,211,238,0.55)]">
          <span className="absolute inset-1 rounded-2xl border border-cyan-400/40" />
          <div className="relative h-4 w-4 rotate-45 border-l border-t border-cyan-400/70" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
            STRIKE CONTROL
          </p>
          <p className="text-sm font-medium text-slate-100">War Plane Radar Dashboard</p>
        </div>
      </div>

      <div className="flex items-center gap-6 text-xs text-slate-300">
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
            System Status
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
            <span className="font-medium text-emerald-300">GRID ONLINE</span>
          </div>
        </div>
        <div className="hidden border-l border-slate-800/80 pl-6 sm:block">
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Op. Window
          </span>
          <p className="text-[11px] text-slate-200">ALPHA — Night Watch</p>
        </div>
      </div>
    </header>
  );
};

