export interface DiseaseWeightBand {
  weightBracket: string;
  doseMg: string;
  volumeMl: string;
}

export interface DiseaseTreatmentEntry {
  category: string;
  disease: string;
  clinicalSigns: string;
  firstLineTreatment: string;
  doseMgKg: string;
  frequency: string;
  duration: string;
  volumeMlCalculation: string;
  notes: string;
  weightBands: DiseaseWeightBand[];
}

export const EDLIZ_DISEASE_DATASET: DiseaseTreatmentEntry[] = [
  {
    "category": "Acute Respiratory Infections",
    "disease": "Non-Severe Pneumonia (Outpatient)",
    "clinicalSigns": "Fast breathing without chest indrawing or general danger signs.",
    "firstLineTreatment": "Amoxicillin Syrup (125 mg / 5 mL)",
    "doseMgKg": "15 - 16 mg/kg per dose",
    "frequency": "8-hourly (3 times daily)",
    "duration": "5 days",
    "volumeMlCalculation": "(Weight * 16) / 25",
    "notes": "Fast breathing cut-offs: <2 mos >=60/min; 2-11 mos >=50/min; 12-59 mos >=40/min. Switch to oral or refer if non-responsive after 48h.",
    "weightBands": [
      {
        "weightBracket": "4 to <6 kg",
        "doseMg": "62.5 mg",
        "volumeMl": "2.5 mL"
      },
      {
        "weightBracket": "6 to <10 kg",
        "doseMg": "125 mg",
        "volumeMl": "5.0 mL"
      },
      {
        "weightBracket": "10 to <14 kg",
        "doseMg": "187.5 - 250 mg",
        "volumeMl": "7.5 - 10 mL"
      },
      {
        "weightBracket": "14 to 19 kg",
        "doseMg": "250 mg",
        "volumeMl": "10.0 mL"
      }
    ]
  },
  {
    "category": "Acute Respiratory Infections",
    "disease": "Severe Pneumonia (Inpatient / Pre-referral)",
    "clinicalSigns": "Chest indrawing, stridor in a calm child, or general danger signs (unable to drink, lethargy, convulsions).",
    "firstLineTreatment": "Benzylpenicillin Injection + Gentamicin Injection",
    "doseMgKg": "Benzylpenicillin: 50,000 - 100,000 U/kg (0.05-0.1 MU/kg) 6-hourly; Gentamicin: 7.5 mg/kg 24-hourly",
    "frequency": "Benzylpenicillin 6-hourly IV/IM; Gentamicin once daily IV/IM",
    "duration": "10 days",
    "volumeMlCalculation": "Benzylpenicillin 5MU vial in 6mL water = 0.8 MU/mL (500 mg/mL); Gentamicin 40 mg/mL",
    "notes": "If HIV positive or under 6 months with severe pneumonia, consider adding high-dose Cotrimoxazole for PCP coverage.",
    "weightBands": []
  },
  {
    "category": "Acute Respiratory Infections",
    "disease": "Pneumocystis jirovecii Pneumonia (PCP in HIV)",
    "clinicalSigns": "Severe respiratory distress, hypoxia, cyanosis in HIV-exposed/infected infant.",
    "firstLineTreatment": "High-Dose Cotrimoxazole Syrup (240 mg / 5 mL) + Prednisolone",
    "doseMgKg": "Cotrimoxazole: 60 mg/kg/day (TMP-SMX total) divided 8-hourly; Prednisolone: 1 - 2 mg/kg/day",
    "frequency": "Cotrimoxazole 8-hourly; Prednisolone once daily x 5 days then taper",
    "duration": "21 days",
    "volumeMlCalculation": "(Weight * 20) / 48 (for 240mg/5mL syrup)",
    "notes": "Provide high-flow oxygen. Nurse propped up. Follow with daily secondary Cotrimoxazole prophylaxis once recovered.",
    "weightBands": []
  },
  {
    "category": "Acute Respiratory Infections",
    "disease": "Severe Croup (Laryngotracheobronchitis)",
    "clinicalSigns": "Harsh stridor at rest, chest indrawing, barking cough, restlessness.",
    "firstLineTreatment": "Chloramphenicol Injection OR Ceftriaxone Injection + Cloxacillin Injection",
    "doseMgKg": "Chloramphenicol: 12.5 mg/kg 6-hourly; Ceftriaxone: 50 mg/kg once daily; Cloxacillin: 25-50 mg/kg 6-hourly",
    "frequency": "As specified above",
    "duration": "7 days",
    "volumeMlCalculation": "Chloramphenicol 1g vial in 10mL = 100 mg/mL; Ceftriaxone 1g vial in 10mL = 100 mg/mL",
    "notes": "Do not examine throat if Epiglottitis suspected (toxic, drooling). Keep child calm. Intubation equipment ready.",
    "weightBands": []
  },
  {
    "category": "Acute Respiratory Infections",
    "disease": "Acute Asthma & Wheeze Exacerbation",
    "clinicalSigns": "Wheezing, prolonged expiration, intercostal retractions.",
    "firstLineTreatment": "Nebulised Salbutamol (5 mg / mL) + Oral Prednisolone",
    "doseMgKg": "Salbutamol: 2.5 mg (<1 yr) or 5 mg (>1 yr) in 2 mL saline; Prednisolone: 10 mg (<1 yr) or 20 mg (>1 yr)",
    "frequency": "Salbutamol nebulised stat, repeat as needed; Prednisolone once daily",
    "duration": "3 - 5 days",
    "volumeMlCalculation": "Salbutamol 5mg/mL solution: 0.5 mL (<1yr) or 1.0 mL (>1yr) made up to 2-3 mL with Normal Saline",
    "notes": "If severe/life-threatening, give Subcutaneous Adrenaline 1:1000 at 0.01 mL/kg (max 0.25 mL) and transfer urgently.",
    "weightBands": []
  },
  {
    "category": "Gastrointestinal & Diarrhoeal Diseases",
    "disease": "Acute Watery Diarrhoea - Plan A (No Dehydration)",
    "clinicalSigns": "Alert child, normal eyes, drinks normally, skin pinch retracts immediately.",
    "firstLineTreatment": "Oral Rehydration Salts (ORS) / Sugar Salt Solution (SSS) + Zinc Sulphate",
    "doseMgKg": "ORS: Weight * 100 = mL over 24h; Zinc: 10 mg/day (<6 mos) or 20 mg/day (>=6 mos)",
    "frequency": "ORS sips after each stool; Zinc once daily",
    "duration": "Zinc for 10 - 14 days",
    "volumeMlCalculation": "50-100 mL after each loose stool (<2 yrs) or 100-200 mL (>=2 yrs)",
    "notes": "SSS Recipe: 6 level teaspoons sugar + 1/2 level teaspoon salt in 1 Litre boiled cooled water. Continue breastfeeding.",
    "weightBands": []
  },
  {
    "category": "Gastrointestinal & Diarrhoeal Diseases",
    "disease": "Acute Diarrhoea - Plan B (Moderate Dehydration)",
    "clinicalSigns": "Restless/irritable, sunken eyes, drinks eagerly/thirsty, skin pinch goes back slowly.",
    "firstLineTreatment": "Oral Rehydration Salts (ORS) + Zinc Sulphate",
    "doseMgKg": "ORS Total: 75 mL/kg over 4 hours",
    "frequency": "Frequent sips over 4 hours (approx. 15 - 20 mL/kg/hour)",
    "duration": "4 hours initial rehydration phase",
    "volumeMlCalculation": "Weight * 75 = total mL ORS in 4 hours",
    "notes": "Reassess hydration status after 4 hours. If signs of severe dehydration develop, switch to Plan C.",
    "weightBands": []
  },
  {
    "category": "Gastrointestinal & Diarrhoeal Diseases",
    "disease": "Severe Dehydration - Plan C (Inpatient Emergency)",
    "clinicalSigns": "Lethargic/unconscious, sunken eyes, unable to drink, skin pinch goes back very slowly (>2 sec).",
    "firstLineTreatment": "IV Ringer's Lactate OR 1/2 Strength Darrow's in 2.5% Dextrose",
    "doseMgKg": "Initial Bolus: 30 mL/kg over 1st hour; Continuation: 70 mL/kg over next 5 hours",
    "frequency": "Continuous IV infusion",
    "duration": "6 hours total rehydration phase",
    "volumeMlCalculation": "1st hour mL = Weight * 30; Next 5 hours mL = Weight * 70",
    "notes": "Repeat 30 mL/kg bolus if radial pulse remains weak or undetectable at 1 hour. Give ORS 5 mL/kg/h as soon as child can drink.",
    "weightBands": []
  },
  {
    "category": "Gastrointestinal & Diarrhoeal Diseases",
    "disease": "Bacillary Dysentery (Bloody Diarrhoea)",
    "clinicalSigns": "Visible blood in stool, fever, abdominal cramps, tenesmus.",
    "firstLineTreatment": "Ciprofloxacin Syrup (250 mg / 5 mL) OR Oral Tablets",
    "doseMgKg": "20 mg/kg per dose (Max 1.5 g/day)",
    "frequency": "12-hourly (Twice daily)",
    "duration": "3 days",
    "volumeMlCalculation": "(Weight * 20) / 50 = mL per dose",
    "notes": "Alternative: Nalidixic Acid po 15 mg/kg 6-hourly for 5 days. Never give anti-motility or anti-emetic drugs to children.",
    "weightBands": []
  },
  {
    "category": "Gastrointestinal & Diarrhoeal Diseases",
    "disease": "Cholera (Severe Watery Diarrhoea Outbreak)",
    "clinicalSigns": "Profuse rice-water stools, rapid severe dehydration, vomiting.",
    "firstLineTreatment": "IV Fluids (Plan C) + Oral Ciprofloxacin OR Azithromycin",
    "doseMgKg": "Ciprofloxacin: 20 mg/kg 12-hourly x 3 days; Azithromycin: 20 mg/kg single dose",
    "frequency": "Ciprofloxacin twice daily; Azithromycin stat single dose",
    "duration": "3 days (Ciprofloxacin) or 1 day (Azithromycin)",
    "volumeMlCalculation": "Rehydration is mainstay. Antibiotics given after vomiting stops.",
    "notes": "Notify Provincial Medical Director immediately. Rehydration is life-saving.",
    "weightBands": []
  },
  {
    "category": "Neonatal Conditions",
    "disease": "Early Neonatal Sepsis (< 48 Hours of Life)",
    "clinicalSigns": "Poor feeding, lethargy, hypothermia/fever, respiratory distress, prolonged ROM >18h.",
    "firstLineTreatment": "Benzylpenicillin IV/IM + Gentamicin IV/IM",
    "doseMgKg": "Benzylpenicillin: 100,000 U/kg (0.1 MU/kg) 12-hourly; Gentamicin: 2.5 - 5 mg/kg (gestational interval)",
    "frequency": "Benzylpenicillin 12-hourly; Gentamicin 24 to 48-hourly based on Table 4.3",
    "duration": "10 days",
    "volumeMlCalculation": "Gentamicin 10 mg/mL or 40 mg/mL vial; Benzylpenicillin 0.8 MU/mL",
    "notes": "Gestational intervals: <1000g = Gentamicin 48-hourly; 1000-2000g = 48-hourly (<1 wk) or 36-hourly (>1 wk); >2000g = 24-hourly.",
    "weightBands": []
  },
  {
    "category": "Neonatal Conditions",
    "disease": "Late Neonatal Sepsis (> 48 Hours of Life)",
    "clinicalSigns": "Hospital-acquired or community onset fever, irritability, abdominal distension.",
    "firstLineTreatment": "Cloxacillin IV/IM + Gentamicin IV/IM",
    "doseMgKg": "Cloxacillin: 30 mg/kg per dose; Gentamicin: 2.5 - 5 mg/kg",
    "frequency": "Cloxacillin 12-hourly (<1 wk) or 8-hourly (>1 wk); Gentamicin per weight/age interval",
    "duration": "10 days",
    "volumeMlCalculation": "Cloxacillin 500mg vial reconstituted in 5mL water = 100 mg/mL",
    "notes": "If Kanamycin used instead of Gentamicin: 7.5 mg/kg 12-hourly.",
    "weightBands": []
  },
  {
    "category": "Neonatal Conditions",
    "disease": "Neonatal Bacterial Meningitis",
    "clinicalSigns": "Bulging fontanelle, seizures, irritability, high-pitched cry, temperature instability.",
    "firstLineTreatment": "Benzylpenicillin IV + Gentamicin IV + Chloramphenicol IV",
    "doseMgKg": "Benzylpenicillin: 0.1 MU/kg 12-hourly; Gentamicin: 2.5 mg/kg; Chloramphenicol: 12.5 mg/kg 12-hourly",
    "frequency": "12-hourly",
    "duration": "14 - 21 days",
    "volumeMlCalculation": "Alternative: Ceftriaxone IV 50 mg/kg per dose 12-hourly",
    "notes": "Ampicillin IV 50 mg/kg can replace Benzylpenicillin if unavailable.",
    "weightBands": []
  },
  {
    "category": "Severe Acute Malnutrition",
    "disease": "SAM - Stabilization Phase Feeds (F-75 Formula)",
    "clinicalSigns": "WFL/H <= -3 SD, bilateral pitting oedema, severe wasting.",
    "firstLineTreatment": "F-75 Therapeutic Milk (75 kcal / 100 mL)",
    "doseMgKg": "130 mL/kg/day total volume (100 mL/kg/day if severe oedema)",
    "frequency": "2-hourly feeds (12 feeds/day) initially, progressing to 3-hourly (8 feeds/day)",
    "duration": "Until appetite returns and oedema subsides (approx. 2 - 7 days)",
    "volumeMlCalculation": "(Weight * 130) / number_of_feeds_per_day",
    "notes": "Preparation if commercial F-75 unavailable: 300 mL fresh cow's milk + 100 g sugar + 20 mL veg oil + 3 g CMV mix + water up to 1000 mL.",
    "weightBands": []
  },
  {
    "category": "Severe Acute Malnutrition",
    "disease": "SAM - Rehydration in Malnutrition (ReSoMal)",
    "clinicalSigns": "SAM child with profuse watery diarrhoea and signs of dehydration.",
    "firstLineTreatment": "ReSoMal (Rehydration Solution for Malnutrition - Low Sodium)",
    "doseMgKg": "5 mL/kg every 30 minutes for first 2 hours, then 5-10 mL/kg/hour",
    "frequency": "Every 30 minutes x 2 hours, then hourly for 4-10 hours",
    "duration": "Max 10 - 12 hours total",
    "volumeMlCalculation": "Weight * 5 = mL per 30-min feed",
    "notes": "DO NOT use standard IV fluids or standard WHO ORS (too high sodium). Alternate ReSoMal with F-75 at 4, 6, 8, 10 hours.",
    "weightBands": []
  },
  {
    "category": "Malaria & CNS Infections",
    "disease": "Severe Malaria (Inpatient / Pre-referral)",
    "clinicalSigns": "Impaired consciousness/coma, prostration, severe anaemia, jaundice, respiratory distress.",
    "firstLineTreatment": "IV / IM Artesunate Injection",
    "doseMgKg": "2.4 mg/kg per dose",
    "frequency": "Give at 0 hours, 12 hours, 24 hours, then once daily (24-hourly)",
    "duration": "Minimum 24 hours IV, then complete 3-day course with oral Artemether-Lumefantrine (Coartem)",
    "volumeMlCalculation": "Artesunate 60mg vial reconstituted in 1 mL 5% Sodium Bicarbonate + 5 mL Normal Saline = 10 mg/mL",
    "notes": "If IV Artesunate unavailable, give IM Artemether (3.2 mg/kg loading, then 1.6 mg/kg daily) or IV Quinine.",
    "weightBands": []
  },
  {
    "category": "Malaria & CNS Infections",
    "disease": "Acute Bacterial Meningitis (Post-Neonatal)",
    "clinicalSigns": "Neck stiffness, fever, photophobia, altered consciousness, Kernig's/Brudzinski's signs.",
    "firstLineTreatment": "Ceftriaxone Injection + Chloramphenicol Injection",
    "doseMgKg": "Ceftriaxone: 50 mg/kg 12-hourly (up to 100 mg/kg/day); Chloramphenicol: 25 mg/kg 6-hourly",
    "frequency": "Ceftriaxone 12-hourly; Chloramphenicol 6-hourly",
    "duration": "10 - 14 days",
    "volumeMlCalculation": "Ceftriaxone 1g in 10mL = 100 mg/mL",
    "notes": "Give Dexamethasone IV 0.15 mg/kg 6-hourly prior to or with 1st dose of antibiotics if pneumococcal meningitis suspected.",
    "weightBands": []
  },
  {
    "category": "Tuberculosis & HIV Regimens",
    "disease": "Active Pulmonary Tuberculosis (Children <25 kg)",
    "clinicalSigns": "Persistent cough >2 wks, night sweats, unexplained weight loss/failure to thrive, contact with TB case.",
    "firstLineTreatment": "RHZE Dispersible Fixed-Dose Combination Tablets (RHZ 50/30/150 + E 100)",
    "doseMgKg": "Rifampicin 10-15 mg/kg, Isoniazid 10 mg/kg, Pyrazinamide 30 mg/kg, Ethambutol 20 mg/kg",
    "frequency": "Once daily in the morning on an empty stomach",
    "duration": "2 months Intensive Phase (RHZE), then 4 months Continuation Phase (RH)",
    "volumeMlCalculation": "Dispersible tablets dissolved in 5-10 mL clean water",
    "notes": "Always prescribe Pyridoxine (Vitamin B6) 12.5 - 25 mg daily alongside Isoniazid to prevent peripheral neuropathy.",
    "weightBands": [
      {
        "weightBracket": "4 to 7.9 kg",
        "doseMg": "RHZ (50/30/150): 1 tab",
        "volumeMl": "1 dispersible tab"
      },
      {
        "weightBracket": "8 to 11.9 kg",
        "doseMg": "RHZ (50/30/150): 2 tabs",
        "volumeMl": "2 dispersible tabs"
      },
      {
        "weightBracket": "12 to 15.9 kg",
        "doseMg": "RHZ (50/30/150): 3 tabs",
        "volumeMl": "3 dispersible tabs"
      },
      {
        "weightBracket": "16 to 24.9 kg",
        "doseMg": "RHZ (50/30/150): 4 tabs",
        "volumeMl": "4 dispersible tabs"
      }
    ]
  },
  {
    "category": "Tuberculosis & HIV Regimens",
    "disease": "Pediatric HIV First-Line ART Regimen",
    "clinicalSigns": "Confirmed HIV infection (PCR in infants or rapid antibody test >=18 mos).",
    "firstLineTreatment": "Abacavir (ABC) + Lamivudine (3TC) + Dolutegravir (DTG 10mg scored tabs)",
    "doseMgKg": "Weight-band scored dispersible tablet dosing as per EDLIZ Table 9.5",
    "frequency": "Once daily (or 12-hourly for LPV/r in young infants)",
    "duration": "Lifelong ART",
    "volumeMlCalculation": "Dispersible tablets or solid oral granules/pellets",
    "notes": "For infants <30 days / <6 weeks: Zidovudine (AZT) + 3TC + Nevirapine (NVP) or Raltegravir (RAL).",
    "weightBands": [
      {
        "weightBracket": "3 to 5.9 kg",
        "doseMg": "ABC/3TC (120/60): 1 tab AM; DTG 10mg: 1 tab AM",
        "volumeMl": "Dispersible"
      },
      {
        "weightBracket": "6 to 9.9 kg",
        "doseMg": "ABC/3TC (120/60): 1.5 tabs AM; DTG 10mg: 1.5 tabs AM",
        "volumeMl": "Dispersible"
      },
      {
        "weightBracket": "10 to 13.9 kg",
        "doseMg": "ABC/3TC (120/60): 2 tabs AM; DTG 10mg: 2 tabs AM",
        "volumeMl": "Dispersible"
      },
      {
        "weightBracket": "14 to 19.9 kg",
        "doseMg": "ABC/3TC (120/60): 2.5 tabs AM; DTG 10mg: 2.5 tabs AM",
        "volumeMl": "Dispersible"
      },
      {
        "weightBracket": "20 to 24.9 kg",
        "doseMg": "ABC/3TC (120/60): 3 tabs AM; DTG 50mg: 1 tab AM",
        "volumeMl": "Film coated"
      }
    ]
  }
];
