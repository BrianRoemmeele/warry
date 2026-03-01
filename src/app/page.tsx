import { RadarScreen } from "@/components/RadarScreen";
import { PlaneList } from "@/components/PlaneList";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import type { WarPlane } from "@/types/plane";

const MOCK_PLANES: WarPlane[] = [
  {
    id: "1",
    callsign: "Viper-11",
    country: "ALLY",
    type: "F-16C Fighting Falcon",
    speedKts: 420,
    altitudeFt: 24000,
    bearingDeg: 15,
    distanceNm: 32,
    threat: "medium",
    lastSeen: "8s"
  },
  {
    id: "2",
    callsign: "Raven-21",
    country: "ALLY",
    type: "F-35A Lightning II",
    speedKts: 510,
    altitudeFt: 31000,
    bearingDeg: 290,
    distanceNm: 21,
    threat: "low",
    lastSeen: "12s"
  },
  {
    id: "3",
    callsign: "Shadow-31",
    country: "UNKNOWN",
    type: "Stealth Platform",
    speedKts: 570,
    altitudeFt: 28000,
    bearingDeg: 210,
    distanceNm: 14,
    threat: "high",
    lastSeen: "4s"
  },
  {
    id: "4",
    callsign: "Raider-41",
    country: "HOSTILE",
    type: "Bomber Group",
    speedKts: 380,
    altitudeFt: 22000,
    bearingDeg: 130,
    distanceNm: 18,
    threat: "critical",
    lastSeen: "2s"
  },
  {
    id: "5",
    callsign: "Ghost-51",
    country: "ALLY",
    type: "Electronic Warfare",
    speedKts: 430,
    altitudeFt: 26000,
    bearingDeg: 330,
    distanceNm: 42,
    threat: "medium",
    lastSeen: "19s"
  }
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <TopBar />

      <main className="flex flex-1 flex-col gap-6 px-6 pb-6 pt-4 lg:px-10">
        <section className="grid flex-1 gap-6 lg:grid-cols-[260px,minmax(0,1.6fr),minmax(0,1.2fr)]">
          <div className="hidden h-full lg:block">
            <Sidebar />
          </div>
          <div className="h-full">
            <RadarScreen planes={MOCK_PLANES} />
          </div>
          <div className="h-full">
            <PlaneList planes={MOCK_PLANES} />
          </div>
        </section>

        <section className="grid gap-4 text-[11px] text-slate-300 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Threat Summary
            </p>
            <div className="mt-3 flex items-end gap-4">
              <div>
                <p className="text-3xl font-semibold text-red-400">1</p>
                <p className="text-[11px] text-slate-400">Critical inbound formation</p>
              </div>
              <div className="flex gap-4 text-[11px] text-slate-300">
                <div>
                  <p className="font-mono text-emerald-300">2</p>
                  <p className="text-[10px] text-slate-500">Low</p>
                </div>
                <div>
                  <p className="font-mono text-yellow-300">1</p>
                  <p className="text-[10px] text-slate-500">Elevated</p>
                </div>
                <div>
                  <p className="font-mono text-orange-300">1</p>
                  <p className="text-[10px] text-slate-500">High</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Sector Telemetry
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="text-[11px] text-slate-400">Average speed</p>
                <p className="font-mono text-sm text-cyan-300">
                  462 <span className="text-[9px] text-slate-500">kts</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Average altitude</p>
                <p className="font-mono text-sm text-emerald-300">
                  26k <span className="text-[9px] text-slate-500">ft</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Closest contact</p>
                <p className="font-mono text-sm text-fuchsia-300">
                  14.2 <span className="text-[9px] text-slate-500">nm</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Grid coverage</p>
                <p className="font-mono text-sm text-sky-300">97.4%</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Activity Log
            </p>
            <div className="mt-3 space-y-2 text-[11px]">
              <div className="flex items-center justify-between rounded-xl bg-slate-900/80 px-3 py-2">
                <p className="text-slate-200">
                  <span className="text-emerald-300">Raven-21</span> entered patrol pattern.
                </p>
                <span className="text-[10px] text-slate-500">00:13</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-900/80 px-3 py-2">
                <p className="text-slate-200">
                  <span className="text-red-300">Raider-41</span> now priority one target.
                </p>
                <span className="text-[10px] text-slate-500">00:09</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-900/80 px-3 py-2">
                <p className="text-slate-200">
                  Satellite uplink bandwidth rebalanced.
                </p>
                <span className="text-[10px] text-slate-500">00:04</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

