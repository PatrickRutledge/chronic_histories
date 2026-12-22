# Terminology — Émile Nelligan

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake, provisional working diagnosis | ICD-10-CM FY2026 | F29 | Unspecified psychosis not due to a substance or known physiological condition | S; anchored to the deterioration noticed by his family and friends and Dantin's account (D) and the disputed retrospective readings of his illness (R) |
| Problem added at the twelve-week visit | ICD-10-CM FY2026 | R63.5 | Abnormal weight gain | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |
| Same problem, second code | ICD-10-CM FY2026 | E86.0 | Dehydration | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312830 | risperidone 1 MG Oral Tablet (one at bedtime, weeks 1 to 4) |
| 312831 | risperidone 2 MG Oral Tablet (one at bedtime from four weeks) |
| 861007 | metformin hydrochloride 500 MG Oral Tablet (once daily with supper for a week, then twice daily, from twelve weeks) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2028-9, 2345-7, 3094-0, 2160-0, 98979-8, 17861-6 | Sodium, potassium, bicarbonate (total CO2), glucose, urea nitrogen, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2132-9, 2284-8 | Vitamin B12, folate | pg/mL, ng/mL | laboratory |
| 2842-3 | Prolactin | ng/mL | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. The BPRS, the AIMS and the C-SSRS screener have no LOINC score code in use here and are recorded in note text. TSH keeps the unit m[IU]/L, which the notes print as written; it is the correct UCUM unit (rule 52).

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Baseline ECG at intake |
| 40675008 | Serologic test for syphilis | Intake work-up, negative |
| 171121004 | HIV screening | Intake work-up, negative |
| 314077000 | Drugs of abuse urine screening test | Intake work-up, negative |
| 816077007 | MRI of brain | Consultation day, normal |
| 413107006 | Hepatitis C screening | Preventive visit, negative |
| 171122006 | Hepatitis B screening | Preventive visit, immune |
| 713603004 | Advance care planning | Preventive visit |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | At 12, from his school record |
| 147 | meningococcal MCV4, unspecified formulation | Booster at 16, from his school record |
| 08 | Hep B, adolescent or pediatric | Infant series, from his childhood record |
| 165 | HPV9 | First catch-up dose at the preventive visit |

## Encounters and other codes

| System | Code | Display | Use |
|---|---|---|---|
| SNOMED CT | 390906007 | Follow-up encounter | Focused chronic-care visits 2 to 4 |
| SNOMED CT | 185345009 | Encounter for symptom | Sick visit |
| SNOMED CT | 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 19 |
| SNOMED CT | 716186003 | No known allergy | Allergy assertion |

All codes were checked on December 21, 2026: RxNorm through the RxNav API (rxcui.json with search=0, then properties.json), and ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org CodeSystem/$lookup. Displays are the exact server displays.
