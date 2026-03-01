import React from "react";

const statusDotClass = "h-1.5 w-1.5 rounded-full";

export const Sidebar: React.FC = () => {
  return (
    <aside className="flex h-full w-full max-w-[260px] flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/95 p-4 shadow-[0_0_40px_rgba(15,23,42,0.9)] backdrop-blur-xl">
      <section>
        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
          Mission Overview
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-200">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3">
            <p className="text-[10px] text-slate-400">Tracked</p>
            <p className="mt-1 text-lg font-semibold text-sky-300">24</p>
            <p className="mt-0.5 text-[10px] text-slate-500">War planes</p>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3">
            <p className="text-[10px] text-slate-400">Locked</p>
            <p className="mt-1 text-lg font-semibold text-emerald-300">7</p>
            <p className="mt-0.5 text-[10px] text-slate-500">Priority</p>
          </div>
        </div>
      </section>

      <section>
        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
          Network Health
        </p>
        <div className="mt-3 space-y-2 text-[11px] text-slate-200">
          <div className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-900/80 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className={`${statusDotClass} bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]`} />
              <div>
                <p className="font-medium">Radar Grid</p>
                <p className="text-[10px] text-slate-500">Latency 21 ms</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              STABLE
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-900/80 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className={`${statusDotClass} bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.9)]`} />
              <div>
                <p className="font-medium">Satellite Link</p>
                <p className="text-[10px] text-slate-500">Signal 82%</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-yellow-300">
              WATCH
            </span>
          </div>
        </div>
      </section>

      <section className="mt-auto">
        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
          Quick Filters
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          {["All tracks", "High threat", "Inbound", "Patrol", "Stealth"].map((label, index) => (
            <button
              key={label}
              type="button"
              className={`rounded-full border px-3 py-1.5 transition ${
                index === 0
                  ? "border-cyan-500/60 bg-cyan-500/10 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                  : "border-slate-800/80 bg-slate-900/80 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
};

