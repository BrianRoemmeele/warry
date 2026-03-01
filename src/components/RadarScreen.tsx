import React from "react";
import type { WarPlane } from "@/types/plane";

interface RadarScreenProps {
  planes: WarPlane[];
}

const threatColorMap: Record<WarPlane["threat"], string> = {
  low: "bg-emerald-400/80",
  medium: "bg-yellow-400/90",
  high: "bg-orange-400/90",
  critical: "bg-red-500/95"
};

export const RadarScreen: React.FC<RadarScreenProps> = ({ planes }) => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-cyan-500/30 bg-slate-950/80 p-4 shadow-glow-cyan backdrop-blur-xl">
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/70">Sector Overview</p>
          <p className="text-sm text-slate-300/90">Northern Air Defense Grid</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]" />
          <span>LIVE SIGNAL</span>
        </div>
      </div>

      <div className="relative mt-1 flex h-[480px] items-center justify-center rounded-2xl bg-slate-950/90">
        <div className="pointer-events-none absolute inset-8 rounded-full radar-grid" />
        <div className="pointer-events-none absolute inset-8 rounded-full border border-emerald-400/40" />
        <div className="pointer-events-none absolute inset-[22%] rounded-full border border-emerald-400/40" />
        <div className="pointer-events-none absolute inset-[38%] rounded-full border border-emerald-400/40" />
        <div className="pointer-events-none absolute inset-[54%] rounded-full border border-emerald-400/40" />

        <div className="pointer-events-none absolute left-1/2 top-8 h-[calc(100%-64px)] w-px -translate-x-1/2 bg-emerald-500/30" />
        <div className="pointer-events-none absolute left-8 top-1/2 w-[calc(100%-64px)] -translate-y-1/2 bg-emerald-500/30">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-2xl radar-overlay opacity-40 mix-blend-soft-light" />

        <div className="pointer-events-none absolute inset-[9%] origin-center animate-radar-sweep rounded-full bg-[conic-gradient(from_270deg,rgba(45,212,191,0.7),rgba(45,212,191,0)_50%,rgba(15,23,42,0)_100%)]" />

        <div className="pointer-events-none absolute inset-[9%] origin-center animate-radar-pulse rounded-full border border-emerald-400/50" />

        <div className="pointer-events-none absolute inset-[9%] origin-center animate-radar-pulse rounded-full border border-emerald-400/20 delay-700" />

        <div className="pointer-events-none absolute inset-[9%] origin-center animate-radar-pulse rounded-full border border-emerald-400/10 delay-[1400ms]" />

        <div className="absolute inset-[9%]">
          {planes.map((plane) => {
            const radius = Math.min(plane.distanceNm / 1.4, 26);
            const angleRad = ((plane.bearingDeg - 90) * Math.PI) / 180;

            const x = 50 + radius * Math.cos(angleRad);
            const y = 50 + radius * Math.sin(angleRad);

            const colorClass = threatColorMap[plane.threat];

            return (
              <div
                key={plane.id}
                className="pointer-events-none absolute"
                style={{
                  left: `${x}%`,
                  top: `${y}%`
                }}
              >
                <div className={`h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${colorClass} shadow-[0_0_10px_rgba(34,211,238,0.9)]`} />
                <div className="mt-1 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-slate-200/90">
                  {plane.callsign}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

