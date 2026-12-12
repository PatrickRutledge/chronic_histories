# Terminology — S. I. Padmavati

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem | ICD-10-CM FY2026 | I25.10 | Atherosclerotic heart disease of native coronary artery without angina pectoris | S; linked to her documented bypass surgery (D) |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active problem | ICD-10-CM FY2026 | R29.6 | Repeated falls | S; echoes the reported restriction of her physical abilities |
| Resolved problem | ICD-10-CM FY2026 | I95.1 | Orthostatic hypotension | S; resolved at the three-month review |
| Resolved problem | ICD-10-CM FY2026 | E87.1 | Hypo-osmolality and hyponatremia | S; resolved at the two-week visit |
| Active problem | ICD-10-CM FY2026 | R54 | Age-related physical debility | S; frailty recorded at the consultation |
| Resolved problem | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S; recorded at the consultation, resolved at the three-month review |
| Active problem | ICD-10-CM FY2026 | M81.0 | Age-related osteoporosis without current pathological fracture | S; recorded at the three-month review |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet (halved at intake) |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet (two weeks, then stopped) |
| 197361 | amlodipine 5 MG Oral Tablet |
| 429503 | hydrochlorothiazide 12.5 MG Oral Tablet (stopped at intake) |
| 199362 | cholecalciferol 0.025 MG Oral Tablet (vitamin D3 1000 IU) |
| 993452 | 1 ML denosumab 60 MG/ML Prefilled Syringe (every six months) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2075-0, 2028-9 | Sodium, potassium, chloride, total carbon dioxide (bicarbonate) | mmol/L | laboratory |
| 3094-0, 2160-0, 2345-7 | Urea nitrogen, creatinine, glucose | mg/dL | laboratory |
| 98979-8 | eGFR (CKD-EPI 2021) | mL/min/{1.73_m2} | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2, 718-7, 777-3 | White blood cell count, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 3016-3, 2132-9 | TSH, vitamin B12 | m[IU]/L, pg/mL | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 2571-8, 13457-7 | Total cholesterol, HDL cholesterol, triglycerides, LDL cholesterol (calculated) | mg/dL | laboratory |
| 62292-8 | 25-hydroxyvitamin D (D2 + D3) | ng/mL | laboratory |
| 17861-6, 2777-1, 19123-9 | Calcium, phosphate, magnesium | mg/dL | laboratory |
| 2731-8, 6768-6 | Parathyroid hormone (intact), alkaline phosphatase | pg/mL, U/L | laboratory |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | % | imaging |
| 38263-0, 38267-1 | DXA femur (femoral neck) and lumbar spine T-scores | {T-score} | imaging |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 72233-0 | Mini-Cog total score | {score} | survey |
| 75626-2 | AUDIT-C total score (annual wellness visit) | {score} | survey |

eGFR values are calculated from the synthetic creatinine with the 2021 CKD-EPI creatinine equation for a woman of 101 (102 at the six-month review). Creatinine clearance by Cockcroft-Gault (about 25 mL/min at 44 kg), used for the bone-drug choice, is given in note text. Reference ranges are typical adult ranges chosen for the teaching record; interpretation flags follow them, and validation checks that every flag agrees with its range. The T-score range marks -1.0 as the lower limit of normal. The Clinical Frailty Scale (5), Timed Up and Go (19, 15 and 14 seconds), gait speed, tandem stance, chair rises, the Mini Nutritional Assessment short form (12 of 14), orthostatic blood pressures and the whispered-voice test are reported in note text because they are not coded as observations in this record.

## Procedures, immunizations, and encounters

- 12-lead ECG at intake: SNOMED CT 29303009 (Electrocardiographic procedure). Transthoracic echocardiogram at the consultation: SNOMED CT 40701008 (Echocardiography). DXA with vertebral fracture assessment at the three-month review: SNOMED CT 312681000 (Bone density scan).
- Immunizations: CVX 187 (recombinant zoster), 115 (Tdap), 216 (PCV20), 135 (high-dose influenza; last season and this season), 309 (COVID-19 mRNA; last season and the 2026-2027 formula), and 305 (RSV, bivalent RSVpreF).
- No known allergy: SNOMED CT 716186003.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits and 281038008 (geriatric annual health check) for the annual wellness visit. The services are named in plain text as HCPCS G0439 and CPT 99497; HCPCS and CPT are not used as coded values. There is no sick visit (recent-death rule).
- No family history entries: no relative's health is recorded in the sources read.

## Vital signs

The five visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units. Recorded blood pressures are seated; standing values are in the notes.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Padmavati received these diagnoses, tests, or medications during her lifetime.
