
import {
  Activity,
  HeartPulse,
  Wind,
  Timer,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { VitalSignRange } from "./edlizData";

export interface ObservationConfig {
  id: string;
  title: string;
  abbreviation: string;
  icon: LucideIcon;
  unit: string;

  colors: {
    bg: string;
    color: string;
    border: string;
  };

  getValue: (range: VitalSignRange) => string;
}

export const OBSERVATION_CONFIG: ObservationConfig[] = [
  {
    id: "heart-rate",
    title: "Heart Rate",
    abbreviation: "HR",
    icon: HeartPulse,
    unit: "beats/min",

    colors: {
      bg: "#FEF2F2",
      color: "#B91C1C",
      border: "#FECACA",
    },

    getValue: (range) =>
      range.hrRangeBpm.join(" – "),
  },

  {
    id: "respiratory-rate",
    title: "Respiratory Rate",
    abbreviation: "RR",
    icon: Wind,
    unit: "breaths/min",

    colors: {
      bg: "#F0F9FF",
      color: "#0369A1",
      border: "#BAE6FD",
    },

    getValue: (range) =>
      range.rrRangeBpm.join(" – "),
  },

  {
    id: "systolic-bp",
    title: "Systolic BP",
    abbreviation: "SBP",
    icon: Activity,
    unit: "mmHg",

    colors: {
      bg: "#F5F3FF",
      color: "#6D28D9",
      border: "#DDD6FE",
    },

    getValue: (range) =>
      range.sbpRangeMmHg.join(" – "),
  },

  {
    id: "fast-breathing",
    title: "Fast Breathing",
    abbreviation: "Age-specific cutoff",
    icon: Timer,
    unit: "breaths/min",

    colors: {
      bg: "#FFFBEB",
      color: "#B45309",
      border: "#FDE68A",
    },

    getValue: (range) =>
      `≥ ${range.fastBreathingCutoff}`,
  },
];
