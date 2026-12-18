# Terminology — Masaoka Shiki

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the results visit | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S; echoes his documented hemoptysis (D) |
| Presenting problem at intake, resolved at the results visit | ICD-10-CM FY2026 | M54.50 | Low back pain, unspecified | S |
| Problem recorded at the results visit | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented tuberculosis (D) |
| Problem recorded at the results visit | ICD-10-CM FY2026 | A18.01 | Tuberculosis of spine | S; linked to his documented spinal caries (D) and its identification as Pott disease (R) |
| Finding at intake, resolved at the seven-month review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | M25.50 | Pain in unspecified joint | S |
| Second code on the same problem | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197832 | isoniazid 300 MG Oral Tablet (one tablet daily for nine months) |
| 198202 | rifampin 300 MG Oral Capsule (two capsules daily for nine months) |
| 198181 | pyrazinamide 500 MG Oral Tablet (two tablets daily for eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (two tablets daily for five weeks) |
| 639566 | vitamin B6 50 MG Oral Tablet (pyridoxine, daily with isoniazid) |
| 198440 | acetaminophen 500 MG Oral Tablet (1000 mg up to twice daily as needed) |
| 197805 | ibuprofen 400 MG Oral Tablet (three times daily for up to ten days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2160-0, 98979-8, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), glucose | mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), C-reactive protein | mm/h, mg/L | laboratory |
| 3084-1 | Uric acid | mg/dL | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating (back pain) | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. Qualitative results (acid-fast smears, Xpert MTB/RIF Ultra, cultures, phenotypic and molecular susceptibility, HIV, hepatitis B and C, Ishihara color vision) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Chest X-ray: SNOMED CT 399208008 (Plain X-ray of chest), at intake and at seven months.
- MRI of the spine: SNOMED CT 448641007 (MRI of thoracic and lumbar spine with contrast), at intake and at seven months.
- Advance care planning: SNOMED CT 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395, 99497 and 99214; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 189 (HepB-CpG, two doses), and 140 (Influenza, split virus, trivalent, PF).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 16, 2026. They do not imply that Masaoka Shiki received these diagnoses, tests, or medications during his lifetime.
