# Terminology — Yi Sang

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (the reason for the referral) | ICD-10-CM FY2026 | Z20.1 | Contact with and (suspected) exposure to tuberculosis | S; linked to his documented birth, upbringing and training in Seoul (D) |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S; echoes his documented hemoptysis in 1933 (D) |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented hemoptysis and tuberculosis and his death from tuberculosis (D) |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | L27.0 | Generalized skin eruption due to drugs and medicaments taken internally | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197832 | isoniazid 300 MG Oral Tablet (nine months) |
| 198202 | rifampin 300 MG Oral Capsule (600 mg daily, nine months) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, first eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (800 mg daily, first eight weeks) |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet (nine months) |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet (sick visit to the eight-week visit) |

The oral nutrition supplement and the fragrance-free moisturizer are described in note text only: they are over-the-counter products with no prescribed product or strength.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 165 | HPV9 |
| 21 | varicella |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake |
| 413107006 | Hepatitis C screening | Intake |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit, eight weeks, four months and the end of treatment |
| 1119522008 | Ishihara color perception test | Results visit, sick visit and eight weeks, on ethambutol |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 711-2, 718-7, 787-2, 777-3 | White cells, eosinophils, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 2160-0, 98979-8, 2951-2, 2823-3, 2345-7, 3084-1 | Creatinine, eGFR (CKD-EPI 2021), sodium, potassium, glucose, uric acid | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5 | Hemoglobin A1c, CRP | %, mg/L | laboratory |
| 79876-9, 79877-7 | Visual acuity best corrected, right and left eye, by ETDRS chart | {letters} | imaging |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (sputum smears, nucleic acid tests, the rapid molecular resistance test, cultures, phenotypic susceptibility, HIV and hepatitis serology, Ishihara plates) and the two-hour drug levels are recorded as procedures or in note text, not as numeric observations. The hepatitis B surface antibody level is given in text. Every unit has a plain display in the notes except "{letters}" for the acuity scores, which other records also use; no "[IU]" unit is used (rule 52).
