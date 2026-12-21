# Terminology — Oliverio Girondo

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | S06.2X3S | Diffuse traumatic brain injury with loss of consciousness of 1 hour to 5 hours 59 minutes, sequela | S; linked to his documented road accident and disability (D) |
| Residual deficits of the brain injury | ICD-10-CM FY2026 | R41.840 | Attention and concentration deficit | S |
| Residual deficits of the brain injury | ICD-10-CM FY2026 | R41.844 | Frontal lobe and executive function deficit | S |
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | S72.002D | Fracture of unspecified part of neck of left femur, subsequent encounter for closed fracture with routine healing | S; linked to his documented accident (D) |
| Hip prosthesis | ICD-10-CM FY2026 | Z96.642 | Presence of left artificial hip joint | S |
| Gait after the fracture | ICD-10-CM FY2026 | R26.89 | Other abnormalities of gait and mobility | S |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active problem | ICD-10-CM FY2026 | G44.309 | Post-traumatic headache, unspecified, not intractable | S |
| Resolved at the seven-month review | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S |
| Resolved at the four-month review | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Recorded at the six-week review | ICD-10-CM FY2026 | M85.851 | Other specified disorders of bone density and structure, right thigh | S |
| Recorded at the sick visit | ICD-10-CM FY2026 | Z91.81 | History of falling | S |
| Sick visit, resolved at the four-month review | ICD-10-CM FY2026 | S01.81XA | Laceration without foreign body of other part of head, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 314076 | lisinopril 10 MG Oral Tablet (before intake; stopped at intake) |
| 314077 | lisinopril 20 MG Oral Tablet (from intake) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, no more than ten headache days a month) |
| 801663 | cholecalciferol 0.05 MG Oral Tablet (2000 units daily, from intake) |
| 1091497 | methylphenidate hydrochloride 5 MG Oral Tablet (twice daily, consultation to the six-week review) |
| 1091150 | methylphenidate hydrochloride 10 MG Oral Tablet (twice daily, from the six-week review) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap (sick visit) |
| 135 | Influenza, high-dose, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 312681000 | Bone density scan | Six-week review |
| 303653007 | CT of head | Sick visit |
| 713021002 | Plain X-ray of pelvis | Sick visit |
| 427546003 | Glue closure of skin wound | Sick visit |
| 713603004 | Advance care planning | Wellness visit |
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 281038008 | Geriatric annual health check | Subsequent annual wellness visit |
| 716186003 | No known allergy | Allergy assertion |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 2951-2, 2823-3, 3094-0, 2160-0, 98979-8, 2345-7 | Sodium, potassium, urea nitrogen, creatinine, eGFR (CKD-EPI 2021), glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 17861-6, 1751-7, 62292-8 | Calcium, albumin, 25-hydroxyvitamin D | mg/dL, g/dL, ng/mL | laboratory |
| 3016-3, 2132-9, 4548-4 | TSH, vitamin B12, hemoglobin A1c | m[IU]/L, pg/mL, % | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 38263-0, 38267-1 | DXA femur and lumbar spine T-scores | {T-score} | imaging |
| 72172-0 | MoCA total score (Spanish version) | {score} | survey |
| 44261-6, 55758-7, 70274-6, 75626-2 | PHQ-9, PHQ-2, GAD-7 and AUDIT-C total scores | {score} | survey |

Timed Up and Go, postural blood pressure, FRAX and the neuropsychological results are given in note text, not as observations: LOINC 89422-0 is a panel, not a timed result, and FRAX is a calculation. The vital-sign sets use the nine LOINC codes of the other records. TSH keeps the UCUM unit m[IU]/L, which the notes print as written (rule 52).
