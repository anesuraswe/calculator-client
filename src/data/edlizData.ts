// edlizData.ts - Complete EDLIZ 2020 Paediatric Guideline Data for React/TypeScript

export interface DrugConcentration {
  amountMg: number;
  volumeMl: number;
}

export interface WeightBandDose {
  minKg: number;
  maxKg: number;
  doseMg: number;
  volumeMl?: number;
  tabletCount?: number;
  ageText?: string;
}

export interface DrugDefinition {
  id: string;
  name: string;
  category: 'medications' | 'resuscitation' | 'fluids' | 'sam' | 'art' | 'tb';
  indication: string;
  formulation: string;
  stockConcentration?: DrugConcentration;
  doseMgKgPerDose?: number;
  doseMgKgPerDay?: number;
  frequency: string;
  maxDosePerDayMg?: number;
  minAgeMonths?: number;
  notes: string;
  weightBands?: WeightBandDose[];
  tags: string[];
}

export interface VitalSignRange {
  minMonths: number;
  maxMonths: number;
  ageLabel: string;
  hrRangeBpm: [number, number];
  rrRangeBpm: [number, number];
  sbpRangeMmHg: [number, number];
  fastBreathingCutoff: number;
}

export interface FluidPlanRule {
  id: 'plan_a' | 'plan_b' | 'plan_c' | 'neonatal_maintenance';
  title: string;
  indication: string;
  formulaMlKg: string;
  duration: string;
  fluidType: string;
  instructions: string[];
}

export interface NeonatalFluidEntry {
  weightBracket: '< 1000g' | '1000 - 1199g' | '1200 - 1499g' | '>= 1500g';
  day0MlKg: number;
  day1MlKg: number;
  day2MlKg: number;
  day3MlKg: number;
  day4MlKg: number;
  day5PlusMlKg: number;
}

export interface ArtWeightBandRegimen {
  weightMinKg: number;
  weightMaxKg: number;
  abc3tc60_30_tabs: number; // Abacavir/Lamivudine 60/30mg dispersible
  dtg10_tabs: number;       // Dolutegravir 10mg dispersible
  lpvr_pellets_sachets?: number; // Lopinavir/ritonavir 40/10mg
}

export interface TbPreventionBand {
  minKg: number;
  maxKg: number;
  inh100mgTabs: number;
  rh75_50mgTabs: number;
}

// ============================================================================
// 1. VITAL SIGNS & OBSERVATIONS
// ============================================================================
export const VITAL_SIGNS_EDLIZ: VitalSignRange[] = [
  {
    minMonths: 0,
    maxMonths: 2,
    ageLabel: '< 2 Months',
    hrRangeBpm: [110, 160],
    rrRangeBpm: [30, 60],
    sbpRangeMmHg: [60, 90],
    fastBreathingCutoff: 60,
  },
  {
    minMonths: 2,
    maxMonths: 12,
    ageLabel: '2 - 12 Months',
    hrRangeBpm: [100, 150],
    rrRangeBpm: [25, 50],
    sbpRangeMmHg: [70, 100],
    fastBreathingCutoff: 50,
  },
  {
    minMonths: 12,
    maxMonths: 60,
    ageLabel: '1 - 5 Years',
    hrRangeBpm: [80, 130],
    rrRangeBpm: [20, 40],
    sbpRangeMmHg: [80, 110],
    fastBreathingCutoff: 40,
  },
  {
    minMonths: 60,
    maxMonths: 144,
    ageLabel: '5 - 12 Years',
    hrRangeBpm: [70, 110],
    rrRangeBpm: [15, 30],
    sbpRangeMmHg: [90, 120],
    fastBreathingCutoff: 30,
  },
];

// ============================================================================
// 2. FLUID PROTOCOLS (PLANS A, B, C & NEONATAL)
// ============================================================================
export const FLUID_PLANS_EDLIZ: FluidPlanRule[] = [
  {
    id: 'plan_a',
    title: 'Plan A: Oral Fluid Maintenance at Home',
    indication: 'Diarrhoea without signs of dehydration',
    formulaMlKg: 'Weight (kg) x 100 mL / 24 hours',
    duration: '24 Hours',
    fluidType: 'Oral Rehydration Solution (ORS) or Sugar Salt Solution (SSS)',
    instructions: [
      'Give 50 - 100 mL ORS after every loose stool (< 2 years old).',
      'Give 100 - 200 mL ORS after every loose stool (>= 2 years old).',
      'SSS Recipe: 6 level teaspoons sugar + 1/2 level teaspoon salt in 1 Litre clean water.',
      'Continue breastfeeding or age-appropriate feeding.',
    ],
  },
  {
    id: 'plan_b',
    title: 'Plan B: ORS Rehydration for Moderate Dehydration',
    indication: 'Moderate Dehydration (restless, irritable, sunken eyes, skin pinch goes back slowly)',
    formulaMlKg: '75 mL / kg',
    duration: '4 Hours',
    fluidType: 'Oral Rehydration Solution (ORS)',
    instructions: [
      'Calculate total volume: Weight (kg) x 75 mL.',
      'Give 10 mL/kg in 1st hour, then 15-20 mL/kg/hr over remaining 3 hours.',
      'Reassess hydration status after 4 hours. If improved, switch to Plan A.',
    ],
  },
  {
    id: 'plan_c',
    title: 'Plan C: IV Rehydration for Severe Dehydration',
    indication: 'Severe Dehydration or Shock (lethargic, unconscious, skin pinch very slow >2s)',
    formulaMlKg: '100 mL / kg total (30 mL/kg 1st hr + 70 mL/kg next 5 hrs)',
    duration: '6 Hours total',
    fluidType: "Ringer's Lactate or 1/2 Strength Darrow's in 2.5% Dextrose",
    instructions: [
      'Step 1: Infuse 30 mL/kg IV over 1 hour (over 30 mins if shock present).',
      'Step 2: Infuse 70 mL/kg IV over next 5 hours.',
      'Reassess pulse every 15-30 mins. Repeat 30 mL/kg bolus if pulse remains weak.',
    ],
  },
];

export const NEONATAL_DAILY_FLUIDS_EDLIZ: NeonatalFluidEntry[] = [
  { weightBracket: '< 1000g', day0MlKg: 90, day1MlKg: 110, day2MlKg: 140, day3MlKg: 170, day4MlKg: 200, day5PlusMlKg: 200 },
  { weightBracket: '1000 - 1199g', day0MlKg: 80, day1MlKg: 100, day2MlKg: 130, day3MlKg: 160, day4MlKg: 180, day5PlusMlKg: 200 },
  { weightBracket: '1200 - 1499g', day0MlKg: 70, day1MlKg: 90, day2MlKg: 120, day3MlKg: 150, day4MlKg: 180, day5PlusMlKg: 200 },
  { weightBracket: '>= 1500g', day0MlKg: 60, day1MlKg: 90, day2MlKg: 120, day3MlKg: 150, day4MlKg: 180, day5PlusMlKg: 200 },
];

// ============================================================================
// 3. ESSENTIAL MEDICATIONS & DOSING
// ============================================================================
export const DRUGS_EDLIZ: DrugDefinition[] = [
  {
    id: 'paracetamol_syrup',
    name: 'Paracetamol Syrup',
    category: 'medications',
    indication: 'Fever & Mild-to-Moderate Pain',
    formulation: 'Syrup 120 mg / 5 mL',
    stockConcentration: { amountMg: 120, volumeMl: 5 },
    doseMgKgPerDose: 10,
    frequency: '6 - 8 hourly as needed',
    maxDosePerDayMg: 60,
    minAgeMonths: 3,
    notes: 'Do not exceed 4 doses in 24 hours. Avoid under 3 months unless advised.',
    weightBands: [
      { minKg: 4, maxKg: 6, doseMg: 50, volumeMl: 2.5 },
      { minKg: 6, maxKg: 10, doseMg: 100, volumeMl: 4.0 },
      { minKg: 10, maxKg: 14, doseMg: 120, volumeMl: 5.0 },
      { minKg: 14, maxKg: 20, doseMg: 250, volumeMl: 10.0 },
    ],
    tags: ['fever', 'pain', 'paracetamol', 'antipyretic'],
  },
  {
    id: 'amoxicillin_syrup',
    name: 'Amoxicillin Syrup',
    category: 'medications',
    indication: 'Non-severe Pneumonia & Acute Otitis Media',
    formulation: 'Syrup 125 mg / 5 mL',
    stockConcentration: { amountMg: 125, volumeMl: 5 },
    doseMgKgPerDose: 15,
    frequency: '8 hourly for 5 days',
    notes: 'For severe pneumonia or high resistance risk, double dose to 30 mg/kg 8-hourly.',
    weightBands: [
      { minKg: 4, maxKg: 6, doseMg: 62.5, volumeMl: 2.5 },
      { minKg: 6, maxKg: 12, doseMg: 125, volumeMl: 5.0 },
      { minKg: 12, maxKg: 19, doseMg: 250, volumeMl: 10.0 },
    ],
    tags: ['amoxicillin', 'pneumonia', 'antibiotic', 'cough'],
  },
  {
    id: 'gentamicin_inj',
    name: 'Gentamicin Injection',
    category: 'medications',
    indication: 'Severe Neonatal Sepsis & Severe Pneumonia',
    formulation: 'Injection 40 mg / mL',
    stockConcentration: { amountMg: 40, volumeMl: 1 },
    doseMgKgPerDose: 7.5,
    frequency: 'Once daily (24-hourly)',
    notes: 'In neonates < 7 days old, extend interval to 36 or 48-hourly based on gestational age.',
    tags: ['gentamicin', 'sepsis', 'neonatal', 'antibiotic'],
  },
  {
    id: 'cotrimoxazole_syrup',
    name: 'Cotrimoxazole Syrup',
    category: 'medications',
    indication: 'PCP Treatment & Prophylaxis, Dysentery',
    formulation: 'Syrup 240 mg / 5 mL (200mg SMX + 40mg TMP)',
    stockConcentration: { amountMg: 240, volumeMl: 5 },
    doseMgKgPerDose: 24,
    frequency: '12 hourly for treatment / Once daily for prophylaxis',
    notes: 'For PCP treatment: 60 mg/kg/day total divided 8-hourly for 21 days.',
    tags: ['cotrimoxazole', 'pcp', 'hiv', 'prophylaxis', 'dysentery'],
  },
  {
    id: 'adrenaline_arrest',
    name: 'Adrenaline (Cardiac Arrest / CPR)',
    category: 'resuscitation',
    indication: 'Cardiac Arrest & Severe Bradycardia',
    formulation: '1:10,000 Dilution (0.1 mg / mL)',
    stockConcentration: { amountMg: 0.1, volumeMl: 1 },
    doseMgKgPerDose: 0.01,
    frequency: 'Every 3 - 5 minutes during CPR',
    notes: 'IV/IO dose: 0.1 mL/kg of 1:10,000 solution. Flush with 5 mL Normal Saline.',
    tags: ['adrenaline', 'epinephrine', 'cpr', 'arrest', 'resuscitation'],
  },
  {
    id: 'dextrose_10_percent',
    name: '10% Dextrose Bolus',
    category: 'resuscitation',
    indication: 'Acute Hypoglycaemia (Blood Glucose < 2.5 mmol/L)',
    formulation: '10% Dextrose IV Solution',
    doseMgKgPerDose: 0.2,
    frequency: 'Stat IV slow push over 3 - 5 mins',
    notes: 'Dose: 2 - 5 mL/kg IV. Prep: Mix 25 mL 25% Dextrose + 75 mL 5% Dextrose to make 100 mL 10% Dextrose.',
    tags: ['dextrose', 'hypoglycaemia', 'sugar', 'resuscitation'],
  },
];

// ============================================================================
// 4. HIV ART & TB PREVENTIVE WEIGHT BANDS
// ============================================================================
export const ART_WEIGHT_BANDS_EDLIZ: ArtWeightBandRegimen[] = [
  { weightMinKg: 3.0, weightMaxKg: 5.9, abc3tc60_30_tabs: 1, dtg10_tabs: 0.5, lpvr_pellets_sachets: 1 },
  { weightMinKg: 6.0, weightMaxKg: 9.9, abc3tc60_30_tabs: 1.5, dtg10_tabs: 1, lpvr_pellets_sachets: 1.5 },
  { weightMinKg: 10.0, weightMaxKg: 13.9, abc3tc60_30_tabs: 2, dtg10_tabs: 1.5, lpvr_pellets_sachets: 2 },
  { weightMinKg: 14.0, weightMaxKg: 19.9, abc3tc60_30_tabs: 2.5, dtg10_tabs: 2, lpvr_pellets_sachets: 2.5 },
  { weightMinKg: 20.0, weightMaxKg: 24.9, abc3tc60_30_tabs: 3, dtg10_tabs: 2.5 },
  { weightMinKg: 25.0, weightMaxKg: 34.9, abc3tc60_30_tabs: 4, dtg10_tabs: 3 },
];

export const TB_PREVENTION_BANDS_EDLIZ: TbPreventionBand[] = [
  { minKg: 0, maxKg: 5.0, inh100mgTabs: 0.5, rh75_50mgTabs: 0.5 },
  { minKg: 5.1, maxKg: 9.9, inh100mgTabs: 1.0, rh75_50mgTabs: 1.0 },
  { minKg: 10.0, maxKg: 13.9, inh100mgTabs: 1.5, rh75_50mgTabs: 2.0 },
  { minKg: 14.0, maxKg: 19.9, inh100mgTabs: 2.0, rh75_50mgTabs: 3.0 },
  { minKg: 20.0, maxKg: 24.9, inh100mgTabs: 2.5, rh75_50mgTabs: 4.0 },
  { minKg: 25.0, maxKg: 35.0, inh100mgTabs: 3.0, rh75_50mgTabs: 4.0 },
];
