# Terminology — Louis Braille

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented tuberculosis (D) |
| Finding at intake, resolved at the sixteen-week review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Problem recorded at intake | ICD-10-CM FY2026 | H54.0X55 | Blindness right eye category 5, blindness left eye category 5 | S; linked to his documented injury and blindness (D) and the retrospective reading of sympathetic ophthalmia (R) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | R11.0 | Nausea | S |
| Second code on the same problem | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Third code on the same problem | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 242671 | rifapentine 150 MG Oral Tablet (eight tablets, 1200 mg, daily for 17 weeks) |
| 311787 | moxifloxacin 400 MG Oral Tablet (one tablet daily for 17 weeks) |
| 197832 | isoniazid 300 MG Oral Tablet (one tablet daily for 17 weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (two tablets daily, then three from four weeks, for the eight-week intensive phase) |
| 639566 | vitamin B6 50 MG Oral Tablet (pyridoxine, daily with isoniazid) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2160-0, 98979-8, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), glucose | mg/dL, mL/min/{1.73_m2} | laboratory |
| 2823-3, 17861-6 | Potassium, calcium | mmol/L, mg/dL | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. Qualitative results (acid-fast smears, Xpert MTB/RIF Ultra, Xpert MTB/XDR, cultures, phenotypic susceptibility, HIV, hepatitis B and C) and the sensory examination (two-point discrimination, monofilament, vibration) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Chest X-ray: SNOMED CT 399208008 (Plain X-ray of chest), at intake and at sixteen weeks.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395, 99497 and 99214; CPT is not used as a coded value.
- Immunizations: CVX 165 (HPV9, doses 1 and 2) and 189 (HepB-CpG, two doses).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 19, 2026. They do not imply that Louis Braille received these diagnoses, tests, or medications during his lifetime.
