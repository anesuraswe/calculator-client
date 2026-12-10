import type { PatientState, CalculationResult } from '../types';

export function calculateEdliz(patient: PatientState, searchQuery: string): CalculationResult[] {
  const { weightKg, ageYears, ageMonths } = patient;
  const results: CalculationResult[] = [];

  const weight = weightKg || 0;
  const ageYr = ageYears || 0;
  const totalMonths = (ageYr * 12) + (ageMonths || 0);

  // -------------------------------------------------------------
  // 1. OBSERVATIONS (Age-Based Vital Signs)
  // -------------------------------------------------------------
  let hrRange = '110 - 160 bpm';
  let rrRange = '30 - 60 breaths/min';
  let sbpRange = '70 - 90 mmHg';

  if (totalMonths > 12 && totalMonths <= 36) {
    hrRange = '90 - 140 bpm';
    rrRange = '24 - 40 breaths/min';
    sbpRange = '80 - 100 mmHg';
  } else if (totalMonths > 36 && totalMonths <= 72) {
    hrRange = '80 - 120 bpm';
    rrRange = '22 - 34 breaths/min';
    sbpRange = '90 - 110 mmHg';
  } else if (totalMonths > 72) {
    hrRange = '70 - 110 bpm';
    rrRange = '18 - 30 breaths/min';
    sbpRange = '100 - 120 mmHg';
  }

  results.push({
    category: 'observations',
    title: 'Normal Vital Signs Range',
    indication: 'Paediatric Baseline',
    doseMg: `Heart Rate: ${hrRange}`,
    volumeMl: `Respiratory Rate: ${rrRange}`,
    frequency: `Systolic BP: ${sbpRange}`,
    notes: 'Reference ranges for clinical monitoring as per EDLIZ Chapter 4.',
    tags: ['hr', 'rr', 'bp', 'vitals', 'pulse']
  });

  // -------------------------------------------------------------
  // 2. FLUID CALCULATIONS (Plan A, B, C & Maintenance)
  // -------------------------------------------------------------
  if (weight > 0) {
    const planBMl = Math.round(75 * weight);
    const planAMl24h = Math.round(100 * weight);
    const planC1stHr = Math.round(30 * weight);
    const planC5Hr = Math.round(70 * weight);

    results.push({
      category: 'fluids',
      title: 'Plan B: ORS Rehydration (Moderate Dehydration)',
      indication: 'Diarrhoea & Vomiting Rehydration',
      doseMg: `${planBMl} mL total ORS`,
      volumeMl: `${Math.round(planBMl / 4)} mL / hour`,
      frequency: 'Administer continuously over 4 hours',
      notes: 'Give small frequent sips. Reassess dehydration status after 4 hours.',
      tags: ['ors', 'rehydration', 'diarrhoea', 'dehydration', 'plan b']
    });

    results.push({
      category: 'fluids',
      title: 'Plan C: IV Ringer Lactate / Normal Saline (Severe Dehydration)',
      indication: 'Shock & Severe Dehydration',
      doseMg: `Initial Bolus: ${planC1stHr} mL (1st hour)`,
      volumeMl: `Maintenance Phase: ${planC5Hr} mL (next 5 hours)`,
      frequency: 'Immediate IV Infusion',
      notes: 'Repeat initial 30 mL/kg bolus if radial pulse remains weak or undetectable.',
      tags: ['iv fluids', 'ringer lactate', 'saline', 'plan c', 'shock']
    });

    results.push({
      category: 'fluids',
      title: 'Plan A: Oral Fluid Maintenance',
      indication: 'Diarrhoea Home Management',
      doseMg: `${planAMl24h} mL / 24 hours`,
      volumeMl: '50 - 100 mL after each loose stool',
      frequency: 'After every loose bowel movement',
      notes: 'Provide extra ORS sachets for home preparation.',
      tags: ['plan a', 'maintenance', 'home care']
    });
  }

  // -------------------------------------------------------------
  // 3. EQUIPMENT SIZING
  // -------------------------------------------------------------
  const ettUncuffed = ageYr > 0 ? (ageYr / 4) + 4 : 3.5;
  const ettDepth = ageYr > 0 ? (ageYr / 2) + 12 : (weight > 0 ? (weight / 2) + 6 : 9);

  results.push({
    category: 'equipment',
    title: 'Endotracheal Tube (ETT) Size & Depth',
    indication: 'Airway Management & Intubation',
    doseMg: `Internal Diameter: ${ettUncuffed.toFixed(1)} mm (Uncuffed)`,
    volumeMl: `Lip Depth: ${ettDepth.toFixed(1)} cm`,
    frequency: 'Sizing aid for emergency airway',
    notes: 'Have one size smaller and one size larger readily available.',
    tags: ['ett', 'intubation', 'airway', 'tube']
  });

  // -------------------------------------------------------------
  // 4. RESUSCITATION
  // -------------------------------------------------------------
  if (weight > 0) {
    const adrenalineMl = (0.1 * weight).toFixed(2);
    const nsBolusMl = Math.round(10 * weight);
    const dextrose10Ml = Math.round(2 * weight);

    results.push({
      category: 'resuscitation',
      title: 'Adrenaline 1:10,000 (0.1 mg/mL)',
      indication: 'Cardiac Arrest & Severe Anaphylaxis',
      doseMg: `${(0.01 * weight).toFixed(2)} mg`,
      volumeMl: `${adrenalineMl} mL IV/IO`,
      frequency: 'Every 3 - 5 minutes during CPR',
      notes: 'Flush with 5 mL Normal Saline after administration.',
      tags: ['adrenaline', 'epinephrine', 'cpr', 'arrest']
    });

    results.push({
      category: 'resuscitation',
      title: '10% Dextrose Bolus (Hypoglycaemia)',
      indication: 'Blood Glucose < 2.5 mmol/L or Unconscious',
      doseMg: `${(0.2 * weight).toFixed(1)} g Dextrose`,
      volumeMl: `${dextrose10Ml} - ${(5 * weight).toFixed(0)} mL IV`,
      frequency: 'Stat IV slow push',
      notes: 'Recheck blood glucose after 15 minutes.',
      tags: ['dextrose', 'hypoglycaemia', 'sugar']
    });

    results.push({
      category: 'resuscitation',
      title: 'Fluid Resuscitation Bolus (0.9% Saline)',
      indication: 'Septic or Hypovolaemic Shock',
      doseMg: `${nsBolusMl} mL (10 mL/kg)`,
      volumeMl: 'Give rapid IV push over 10-15 mins',
      frequency: 'Repeat once if signs of shock persist',
      notes: 'Monitor for signs of fluid overload.',
      tags: ['shock', 'saline bolus', 'resuscitation']
    });
  }

  // -------------------------------------------------------------
  // 5. MEDICATIONS (EDLIZ Weight-Based Dosing)
  // -------------------------------------------------------------
  if (weight > 0) {
    // Paracetamol Syrup (120 mg / 5 mL)
    const paraMg = Math.round(10 * weight);
    const paraMl = ((paraMg / 120) * 5).toFixed(1);
    results.push({
      category: 'medications',
      title: 'Paracetamol Syrup (120 mg / 5 mL)',
      indication: 'Fever & Mild-to-Moderate Pain',
      doseMg: `${paraMg} mg per dose`,
      volumeMl: `${paraMl} mL`,
      frequency: '6 to 8 hourly as needed (Max 4 doses/day)',
      notes: 'Do not exceed 60 mg/kg/day total.',
      tags: ['paracetamol', 'fever', 'pain', 'antipyretic']
    });

    // Amoxicillin Syrup (125 mg / 5 mL)
    const amoxMg = Math.round(15 * weight);
    const amoxMl = ((amoxMg / 125) * 5).toFixed(1);
    results.push({
      category: 'medications',
      title: 'Amoxicillin Syrup (125 mg / 5 mL)',
      indication: 'Pneumonia & Otitis Media',
      doseMg: `${amoxMg} mg per dose`,
      volumeMl: `${amoxMl} mL`,
      frequency: '8 hourly for 5 days',
      notes: 'Double dose to 30 mg/kg per dose for high-risk severe pneumonia.',
      tags: ['amoxicillin', 'pneumonia', 'antibiotic']
    });

    // Gentamicin IV (40 mg / mL)
    const gentMg = (7.5 * weight).toFixed(1);
    results.push({
      category: 'medications',
      title: 'Gentamicin Injection (40 mg / mL)',
      indication: 'Severe Neonatal Sepsis & Severe Pneumonia',
      doseMg: `${gentMg} mg`,
      volumeMl: `${((Number(gentMg) / 40)).toFixed(2)} mL IV`,
      frequency: 'Once Daily (24 hourly)',
      notes: 'Slow IV injection over 3-5 minutes.',
      tags: ['gentamicin', 'sepsis', 'neonatal']
    });
  }

  // -------------------------------------------------------------
  // 6. CLINICAL ASSESSMENT THRESHOLDS
  // -------------------------------------------------------------
  let fastBreathingCutoff = '60 breaths/min';
  if (totalMonths >= 2 && totalMonths < 12) {
    fastBreathingCutoff = '50 breaths/min';
  } else if (totalMonths >= 12 && totalMonths < 60) {
    fastBreathingCutoff = '40 breaths/min';
  }

  results.push({
    category: 'clinical',
    title: 'Fast Breathing Cut-off Threshold',
    indication: 'IMCI Pneumonia Classification',
    doseMg: `Cut-off: ≥ ${fastBreathingCutoff}`,
    volumeMl: 'Count rate for 1 full minute when calm',
    frequency: 'Assess with chest indrawing',
    notes: 'Fast breathing with chest indrawing indicates severe pneumonia.',
    tags: ['imci', 'pneumonia', 'respiratory', 'breathing']
  });

  // Filter results if search query is entered
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    return results.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.indication && r.indication.toLowerCase().includes(q)) ||
        (r.tags && r.tags.some((t) => t.includes(q)))
    );
  }

  return results;
}
