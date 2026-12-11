import type { DiseaseWeightBand } from "../data/edlizDiseaseData";

export interface WeightBasedDoseRule {
  id: string;
  medication: string;
  indication: string;

  doseMgKg: number;
  basis: "per-dose" | "per-day";

  dosesPerDay: number;

  minAgeMonths: number;
  maxAgeMonthsExclusive: number;

  minWeightKg: number;
  maxWeightKgExclusive: number;

  maxSingleDoseMg: number;
  maxDailyDoseMg: number;

  concentrationMgMl?: number;

  source: {
    document: string;
    edition: string;
    page: number;
  };

  clinicallyValidated: boolean;
}

export interface DoseCalculationResult {
  doseMg: number;
  dailyDoseMg: number;
  volumeMl: number | null;
}

export const calculateMedicationDose = (
  weight: number | null,
  ageMonths: number | null,
  rule: WeightBasedDoseRule,
): DoseCalculationResult | null => {
  if (!rule.clinicallyValidated) return null;

  if (
    weight === null ||
    !Number.isFinite(weight) ||
    weight <= 0 ||
    ageMonths === null ||
    !Number.isFinite(ageMonths) ||
    ageMonths < 0
  ) {
    return null;
  }

  if (
    weight < rule.minWeightKg ||
    weight >= rule.maxWeightKgExclusive ||
    ageMonths < rule.minAgeMonths ||
    ageMonths >= rule.maxAgeMonthsExclusive
  ) {
    return null;
  }

  const positiveValues = [
    rule.doseMgKg,
    rule.dosesPerDay,
    rule.maxSingleDoseMg,
    rule.maxDailyDoseMg,
  ];

  if (
    positiveValues.some(
      (value) =>
        !Number.isFinite(value) || value <= 0,
    ) ||
    !Number.isInteger(rule.dosesPerDay)
  ) {
    return null;
  }

  const rawDose =
    rule.basis === "per-day"
      ? (weight * rule.doseMgKg) /
        rule.dosesPerDay
      : weight * rule.doseMgKg;

  const doseMg = Math.min(
    rawDose,
    rule.maxSingleDoseMg,
    rule.maxDailyDoseMg / rule.dosesPerDay,
  );

  const dailyDoseMg =
    doseMg * rule.dosesPerDay;

  const concentration = rule.concentrationMgMl;

  const volumeMl =
    concentration !== undefined &&
    Number.isFinite(concentration) &&
    concentration > 0
      ? doseMg / concentration
      : null;

  return {
    doseMg,
    dailyDoseMg,
    volumeMl,
  };
};

export const getMatchingWeightBand = (
  weight: number | null,
  weightBands: DiseaseWeightBand[],
): DiseaseWeightBand | undefined => {
  if (weight === null || !Number.isFinite(weight) || weight <= 0) {
    return undefined;
  }

  return weightBands.find((band) => {
    const match = band.weightBracket.match(
      /^(\d+(?:\.\d+)?)\s*to\s*(<)?\s*(\d+(?:\.\d+)?)\s*kg$/i,
    );

    if (!match) return false;

    const minWeight = Number(match[1]);
    const exclusiveUpper = match[2] === "<";
    const maxWeight = Number(match[3]);

    return (
      weight >= minWeight &&
      (exclusiveUpper ? weight < maxWeight : weight <= maxWeight)
    );
  });
};

export const getAgeInDays = (dateOfBirth?: string | null): number | null => {
  if (!dateOfBirth) return null;

  const dob = new Date(`${dateOfBirth}T00:00:00Z`);

  if (!Number.isFinite(dob.getTime())) {
    return null;
  }

  const today = new Date();

  const currentDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const difference = currentDate - dob.getTime();

  if (difference < 0) return null;

  return Math.floor(difference / (1000 * 60 * 60 * 24));
};
