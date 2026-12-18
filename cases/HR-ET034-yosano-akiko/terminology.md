# Terminology — Yosano Akiko

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem at intake | ICD-10-CM FY2026 | I69.151 | Hemiplegia and hemiparesis following nontraumatic intracerebral hemorrhage affecting right dominant side | S; linked to her documented stroke and confinement to bed (D) and the reported right-sided paralysis (D, probable) |
| Problem at intake | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Problem at intake | ICD-10-CM FY2026 | N18.31 | Chronic kidney disease, stage 3a | S; chosen to fit her late-pregnancy kidney illness (D) and the reported uremia at death (R) |
| Problem at intake | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| Problem at intake | ICD-10-CM FY2026 | Z74.01 | Bed confinement status | S; linked to her documented confinement to bed (D) |
| Finding at intake, resolved at the seven-month review | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Problem added at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | N30.00 | Acute cystitis without hematuria | S |

Her possible preeclampsia (R) is recorded in the past medical history as narrative and is not coded as a problem.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet (from hospital discharge to the consultation) |
| 308135 | amlodipine 10 MG Oral Tablet (from the consultation) |
| 314076 | lisinopril 10 MG Oral Tablet (intake to the six-week review) |
| 314077 | lisinopril 20 MG Oral Tablet (from the six-week review) |
| 617310 | atorvastatin 20 MG Oral Tablet (from the consultation) |
| 801663 | cholecalciferol 0.05 MG Oral Tablet (2,000 units daily from intake) |
| 198440 | acetaminophen 500 MG Oral Tablet (1,000 mg up to three times daily as needed) |
| 1648755 | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule (100 mg twice daily for five days) |

OnabotulinumtoxinA is recorded as a procedure (chemodenervation), not as a medication, because RxNorm offers no clinical drug at the unit strength used.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2075-0, 2028-9, 3094-0 | Sodium, potassium, chloride, total CO2, urea nitrogen | mmol/L, mg/dL | laboratory |
| 2160-0, 98979-8, 2345-7 | Creatinine, eGFR (CKD-EPI creatinine equation without race), glucose | mg/dL, mL/min/{1.73_m2} | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g{creat} | laboratory |
| 17861-6, 2777-1, 2731-8, 62292-8 | Calcium, phosphate, intact parathyroid hormone, 25-hydroxyvitamin D | mg/dL, pg/mL, ng/mL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total cholesterol, HDL, LDL (calculated), triglycerides | mg/dL | laboratory |
| 10835-7 | Lipoprotein(a) | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 58410-2, 718-7 | CBC panel (organizer), hemoglobin | g/dL | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 75859-9 | Modified Rankin Scale | {score} | survey |
| 96761-2 | Barthel Index total score | {score} | survey |
| 72172-0 | MoCA total score | {score} | survey |
| 38227-5 | Braden scale total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating (right shoulder) | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. The Modified Ashworth Scale and STOP-Bang have no LOINC code used here and are given in note text. Qualitative results (urine dipstick, urine culture, HIV and hepatitis C) are recorded as narrative or procedures.

## Procedures, immunizations, and encounter types

- ECG: SNOMED CT 268400002 (12 lead ECG), at intake.
- Botulinum toxin injections: SNOMED CT 64874008 (Chemodenervation), at the consultation and twice between visits.
- MRI of the brain: SNOMED CT 816077007 (MRI of brain), between the consultation and the six-week review.
- Urinalysis: SNOMED CT 27171005; urine culture: SNOMED CT 117010004, at the sick visit.
- Bone density: SNOMED CT 312681000 (Bone density scan), after the preventive visit.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care follow-ups, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99396, 99497 and 99214; CPT is not used as a coded value.
- Immunizations: CVX 216 (PCV20), 187 (zoster recombinant, two doses), 140 (Influenza, split virus, trivalent, PF) and 303 (RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.
