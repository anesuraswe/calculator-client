export type CalculationMethod =
  | "weight-based"
  | "weight-band"
  | "age-based"
  | "combination"
  | "fluid-based";

export interface DiseaseValidation {
  disease: string;
  methods: CalculationMethod[];
  status: "pending" | "verified" | "requires-review";
  sourcePage: number | null;
  issues: string[];
}

export const DISEASE_VALIDATION: DiseaseValidation[] = [
  {
    disease: "Non-Severe Pneumonia (Outpatient)",
    methods: ["weight-based", "weight-band"],
    status: "requires-review",
    sourcePage: null,
    issues: [
      "Weight-based formula and weight-band doses differ.",
      "Maximum dosage requires verification.",
    ],
  },
  {
    disease: "Severe Pneumonia (Inpatient / Pre-referral)",
    methods: ["weight-based", "combination"],
    status: "requires-review",
    sourcePage: null,
    issues: [
      "Support international units as well as milligrams.",
      "Verify medication concentrations and dose limits.",
    ],
  },
  {
    disease: "Pneumocystis jirovecii Pneumonia (PCP in HIV)",
    methods: ["weight-based", "combination"],
    status: "requires-review",
    sourcePage: null,
    issues: [
      "Verify combination medication dosage basis.",
    ],
  },
  {
    disease: "Severe Croup (Laryngotracheobronchitis)",
    methods: ["weight-based", "combination"],
    status: "requires-review",
    sourcePage: null,
    issues: [
      "Distinguish alternative treatment regimens.",
      "Verify treatment indications.",
    ],
  },
  {
    disease: "Acute Asthma & Wheeze Exacerbation",
    methods: ["age-based", "weight-based"],
    status: "requires-review",
    sourcePage: null,
    issues: [
      "Verify age boundaries, including exactly one year.",
      "Verify administration and repeat-dose instructions.",
    ],
  },
];