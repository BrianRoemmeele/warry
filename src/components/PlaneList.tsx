import React from "react";
import type { WarPlane } from "@/types/plane";

interface PlaneListProps {
  planes: WarPlane[];
}

const threatLabel: Record<WarPlane["threat"], string> = {
  low: "Low",
  medium: "Elevated",
  high: "High",
  critical: "Critical"
};

const threatBadgeClass: Record<WarPlane["threat"], string> = {
  low: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
  medium: "bg-yellow-500/10 text-yellow-300 border-yellow-400/25",
  high: "bg-orange-500/10 text-orange-300 border-orange-400/30",
  critical: "bg-red-500/10 text-red-300 border-red-500/40"
};

export const PlaneList: React.FC<PlaneListProps> = ({ planes }) => {
  return (
    <div className="h-full rounded-3xl border border-slate-800/80 bg-slate-950/90 p-4 shadow-[0_0_40px_rgba(15,23,42,0.9)] backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Tracks</p>
          <p className="text-sm text-slate-200">Active War Planes</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
          <span>{planes.length} active</span>
        </div>
      </div>

      <div className="max-h-[460px] space-y-2 overflow-y-auto pr-2">
        {planes.map((plane) => (
          <div
            key={plane.id}
            className="group flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-slate-800/80 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-slate-900/5 px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-500/50 hover:bg-slate-900/80 hover:shadow-[0_0_24px_rgba(8,47,73,0.9)]"
          >
            <div className="flex flex-1 items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 ring-1 ring-slate-700/70 group-hover:ring-cyan-400/60">
                <div className="relative flex h-6 w-6 items-center justify-center">
                  <span className="absolute h-full w-px rotate-45 bg-cyan-400/70" />
                  <span className="absolute h-full w-px -rotate-45 bg-cyan-400/40" />
                  <span className="absolute inset-0 rounded-full border border-cyan-400/30" />
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[11px] font-semibold tracking-wide text-slate-100">
                    {plane.callsign}
                  </p>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    {plane.country}
                  </span>
                </div>
                <p className="truncate text-[11px] text-slate-400">{plane.type}</p>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-between gap-4 pl-4 text-[10px] text-slate-300">
              <div className="min-w-[70px]">
                <p className="font-mono text-[11px] text-cyan-300">
                  {plane.speedKts.toLocaleString()} <span className="text-[9px] text-slate-400">kts</span>
                </p>
                <p className="text-[10px] text-slate-500">Speed</p>
              </div>
              <div className="min-w-[80px]">
                <p className="font-mono text-[11px] text-emerald-300">
                  {Math.round(plane.altitudeFt / 1000)}k{" "}
                  <span className="text-[9px] text-slate-400">ft</span>
                </p>
                <p className="text-[10px] text-slate-500">Altitude</p>
              </div>
              <div className="min-w-[68px]">
                <p className="font-mono text-[11px] text-sky-300">
                  {plane.bearingDeg.toString().padStart(3, "0")}°
                </p>
                <p className="text-[10px] text-slate-500">Bearing</p>
              </div>
              <div className="min-w-[56px] text-right">
                <p className="font-mono text-[11px] text-fuchsia-300">
                  {plane.distanceNm.toFixed(1)}{" "}
                  <span className="text-[9px] text-slate-400">nm</span>
                </p>
                <p className="text-[10px] text-slate-500">Range</p>
              </div>
            </div>

            <div className="ml-3 flex flex-col items-end gap-1">
              <span
                className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] ${threatBadgeClass[plane.threat]}`}
              >
                {threatLabel[plane.threat]}
              </span>
              <span className="text-[9px] text-slate-500">Last ping {plane.lastSeen}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

