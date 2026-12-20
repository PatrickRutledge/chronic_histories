# Terminology — Robert Schumann

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F31.81 | Bipolar II disorder | S; anchored to his documented depressive breakdowns (D), his documented bursts of composition (D) and the usual retrospective reading of a bipolar mood disorder (R) |
| Problem recorded at intake, provisional | ICD-10-CM FY2026 | G24.8 | Other dystonia | S; anchored to the documented right-hand disorder of 1832 (D) and its retrospective reading as focal dystonia (R) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J02.0 | Streptococcal pharyngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 616487 | quetiapine 50 MG Oral Tablet (starting week, 50 to 150 mg at bedtime) |
| 317174 | quetiapine 200 MG Oral Tablet (one at bedtime, weeks 2 to 4) |
| 312745 | quetiapine 300 MG Oral Tablet (one at bedtime from four weeks) |
| 308191 | amoxicillin 500 MG Oral Capsule (one twice daily for ten days) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets as needed, no more than 3,000 mg a day) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6 | AST, ALT | U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. The Mood Disorder Questionnaire, the C-SSRS screener and the Abnormal Involuntary Movement Scale have no LOINC score code in use here and are recorded in note text. The rapid streptococcal antigen test, HIV, hepatitis C and hepatitis B results are qualitative and appear as narrative or procedures. TSH keeps the unit m[IU]/L, which the notes print as written; it is the correct UCUM unit and the record's other TSH values use it.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99395, 99497, 87880 and 90471 appear only as plain text in billing notes.
- Immunizations: CVX 115 (Tdap, from his record), 140 (influenza, trivalent).
- No known allergy: SNOMED CT 716186003.
- Family history relationships: HL7 v3 RoleCode SIS, FTH, BRO.

## Vital signs

LOINC 8302-2 (height), 29463-7 (weight), 39156-5 (BMI), 8480-6 and 8462-4 (blood pressure), 8867-4 (heart rate), 9279-1 (respiratory rate), 8310-5 (temperature), 59408-5 (oxygen saturation), at every visit.
