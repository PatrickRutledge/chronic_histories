# Terminology — Emily Brontë

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. The LOINC codes are those used and checked in earlier records of this dataset. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | Z20.1 | Contact with and (suspected) exposure to tuberculosis | S; linked to the documented consumption of her two eldest sisters (D) |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R05.3 | Chronic cough | S |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Informed refusal, resolved at the one-week visit | ICD-10-CM FY2026 | Z53.29 | Procedure and treatment not carried out because of patient's decision for other reasons | S |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | S61.452A | Open bite of left hand, initial encounter | S; echoes the documented dog bite (D) |
| Sick visit (external cause) | ICD-10-CM FY2026 | W54.0XXA | Bitten by dog, initial encounter | S |

No mental-health code is used: refusing care is not a diagnosis.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197832 | isoniazid 300 MG Oral Tablet (26 weeks) |
| 198202 | rifampin 300 MG Oral Capsule (600 mg daily, 26 weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, first eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (800 mg daily, first eight weeks) |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet (26 weeks) |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet (five days, sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit, eight weeks and the end of treatment |
| 399208008 | Plain X-ray of chest | Results visit and end of treatment |
| 171121004 | HIV screening | Results visit |
| 171122006 | Hepatitis B screening | Results visit |
| 413107006 | Hepatitis C screening | Results visit |
| 167252002 | Urine pregnancy test | Results visit |
| 16830007 | Visual acuity testing | Vision and color checks on ethambutol (the color check is in the display text) |
| 225116006 | Irrigation of wound | Sick visit |
| 700152009 | Human papilloma virus screening | Preventive visit, self-collected sample |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4, 1988-5 | Hemoglobin A1c, CRP | %, mg/L | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (smears, nucleic acid tests, cultures, susceptibility, HIV and hepatitis serology, the pregnancy test and the HPV test) and the Snellen and Ishihara results are recorded as procedures or in note text, not as numeric observations.
