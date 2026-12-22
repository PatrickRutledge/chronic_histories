# Terminology — Yamashita Kiyoshi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| PRB-002, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| PRB-003, active | ICD-10-CM FY2026 | F70 | Mild intellectual disabilities | S; linked to CLM-0002, CLM-0003 |
| PRB-004, active | ICD-10-CM FY2026 | R47.89 | Other speech disturbances | S; linked to CLM-0002 |
| PRB-005, active | ICD-10-CM FY2026 | Z82.3 | Family history of stroke | S; linked to CLM-0006 |
| PRB-006, active | ICD-10-CM FY2026 | H35.033 | Hypertensive retinopathy, bilateral | S |
| PRB-007, resolved | ICD-10-CM FY2026 | L03.115 | Cellulitis of right lower limb | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 730869 | amlodipine 5 MG / olmesartan medoxomil 20 MG Oral Tablet (completed) |
| 730872 | amlodipine 5 MG / olmesartan medoxomil 40 MG Oral Tablet (active) |
| 310965 | ibuprofen 200 MG Oral Tablet (stopped) |
| 309114 | cephalexin 500 MG Oral Capsule (completed) |
| 198440 | acetaminophen 500 MG Oral Tablet (completed) |

## Results (LOINC 2.81)

| Code | Measure | Unit |
|---|---|---|
| 718-7 | Hemoglobin | g/dL |
| 2951-2 | Sodium | mmol/L |
| 2823-3 | Potassium | mmol/L |
| 2160-0 | Creatinine | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | mL/min/{1.73_m2} |
| 2345-7 | Glucose (fasting) | mg/dL |
| 4548-4 | Hemoglobin A1c | % |
| 2093-3 | Total cholesterol | mg/dL |
| 2085-9 | HDL cholesterol | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | mg/dL |
| 2571-8 | Triglycerides | mg/dL |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g |
| 3016-3 | TSH | m[IU]/L |
| 44261-6 | PHQ-9 | {score} |
| 75626-2 | AUDIT-C | {score} |
| 6690-2 | White cell count | 10*3/uL |
| 55758-7 | PHQ-2 | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. TSH uses the UCUM unit m[IU]/L, which the notes print as written. Home and ambulatory readings, PREVENT, the adaptive behavior interview, and the stool, HIV and hepatitis results are narrative.

## Procedures, immunizations, and encounter types

- Procedure: SNOMED CT 29303009 (Electrocardiographic procedure).
- Procedure: SNOMED CT 164783007 (Ambulatory blood pressure recording).
- Procedure: SNOMED CT 40701008 (Echocardiography).
- Procedure: SNOMED CT 20067007 (Ocular fundus photography).
- Procedure: SNOMED CT 252577008 (Pure tone audiometry).
- Procedure: SNOMED CT 225358003 (Wound care).
- Encounter types: SNOMED CT 390906007 (follow-up encounter), 86013001 (periodic reevaluation and management of healthy individual) and 185345009 (encounter for symptom). CPT 99396 appears only as plain text.
- Immunizations: CVX 115 (Tdap), 189 (HepB-CpG, twice) and 140 (influenza).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav, or copied from records already checked there. They do not imply that Yamashita Kiyoshi received these diagnoses, tests, or medications during his lifetime.
