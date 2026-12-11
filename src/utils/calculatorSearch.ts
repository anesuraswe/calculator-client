
import {
  VITAL_SIGNS_EDLIZ,
  FLUID_PLANS_EDLIZ,
  DRUGS_EDLIZ,
} from "../data/edlizData";

import {
  EDLIZ_DISEASE_DATASET,
} from "../data/edlizDiseaseData";

import type {
  Calculator,
} from "../data/calculators";

// Normalize search text
export const normalizeSearch = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
};

// Support multiple search words
export const matchesSearch = (
  values: string[],
  query: string,
): boolean => {
  const normalizedQuery = normalizeSearch(query);

  if (!normalizedQuery) return true;

  const searchTerms = normalizedQuery.split(" ");
  const searchableText = normalizeSearch(values.join(" "));

  return searchTerms.every((term) =>
    searchableText.includes(term),
  );
};

// Separate searchable data by calculator
const calculatorSearchData: Record<string, string[]> = {
  observations: [
    "vital signs",
    "heart rate",
    "respiratory rate",
    "blood pressure",
    "pulse",
    "fast breathing",
    "HR RR SBP BPM",
    ...VITAL_SIGNS_EDLIZ.map(
      (item) => item.ageLabel,
    ),
  ],

  fluids: [
    "fluid balance",
    "rehydration",
    "oral rehydration",
    "ORS",
    ...FLUID_PLANS_EDLIZ.map(
      (item) =>
        `${item.title} ${item.indication} ${item.fluidType}`,
    ),
  ],

  equipment: [
    "equipment sizing",
    "paediatric equipment",
  ],

  resuscitation: [
    "emergency",
    "CPR",
    "cardiac arrest",
    ...DRUGS_EDLIZ.filter(
      (item) => item.category === "resuscitation",
    ).map(
      (item) =>
        `${item.name} ${item.indication} ${item.formulation} ${item.tags.join(" ")}`,
    ),
  ],

  medications: [
    "drugs",
    "medicines",
    "dosage",
    "antibiotics",
    ...DRUGS_EDLIZ.filter(
      (item) => item.category === "medications",
    ).map(
      (item) =>
        `${item.name} ${item.indication} ${item.formulation} ${item.tags.join(" ")}`,
    ),
  ],

  assessment: [
    "HIV",
    "ART",
    "antiretroviral therapy",
    "tuberculosis",
    "TB prevention",
    "abacavir",
    "lamivudine",
    "dolutegravir",
    "lopinavir",
    "ritonavir",
    "isoniazid",
    "rifampicin",
  ],

  diseases: [
    "disease management",
    "treatment protocols",
    ...EDLIZ_DISEASE_DATASET.map(
      (item) =>
        `${item.disease} ${item.category} ${item.clinicalSigns} ${item.firstLineTreatment}`,
    ),
  ],
};

// Filter calculators using their own searchable data
export const searchCalculators = (
  calculators: Calculator[],
  query: string,
): Calculator[] => {
  return calculators.filter((calculator) => {
    const relatedData =
      calculatorSearchData[calculator.id] ?? [];

    return matchesSearch(
      [
        calculator.title,
        calculator.description,
        calculator.category,
        ...relatedData,
      ],
      query,
    );
  });
};
