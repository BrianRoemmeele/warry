export type ThreatLevel = "low" | "medium" | "high" | "critical";

export interface WarPlane {
  id: string;
  callsign: string;
  country: string;
  type: string;
  speedKts: number;
  altitudeFt: number;
  bearingDeg: number;
  distanceNm: number;
  threat: ThreatLevel;
  lastSeen: string;
}

