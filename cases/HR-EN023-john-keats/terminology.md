# Terminology — John Keats

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (the reason for the referral) | ICD-10-CM FY2026 | Z20.1 | Contact with and (suspected) exposure to tuberculosis | S; linked to his documented care of his mother and brother, who died of tuberculosis, and his hospital training (D) |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S; echoes his documented hemoptysis of 3 February 1820 (D) |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Active problem | ICD-10-CM FY2026 | Z63.4 | Disappearance and death of family member | S; linked to the documented deaths of his father, mother and brother (D) |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented hemoptysis, family history and death from tuberculosis (D) |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | R11.0 | Nausea | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 242671 | rifapentine 150 MG Oral Tablet (1200 mg daily, 17 weeks) |
| 197832 | isoniazid 300 MG Oral Tablet (17 weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, first eight weeks) |
| 311787 | moxifloxacin 400 MG Oral Tablet (17 weeks) |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet (17 weeks) |
| 310273 | famotidine 20 MG Oral Tablet (sick visit to the eight-week visit) |

The aluminum and magnesium hydroxide antacid he bought himself and stopped at the sick visit is described in note text only: it was never prescribed, its product and strength are not known to the clinic, and it was taken for five days between visits.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 165 | HPV9 |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake |
| 413107006 | Hepatitis C screening | Intake |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit, the eight-week visit and the end of treatment |
| 169069000 | CT of chest | Results visit (with intravenous contrast) |
| 29303009 | Electrocardiographic procedure | Results visit, before moxifloxacin |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7, 6301-6 | ALT, AST, total bilirubin, alkaline phosphatase, albumin, INR | U/L, mg/dL, g/dL, {INR} | laboratory |
| 2160-0, 98979-8, 2951-2, 2823-3, 19123-9, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), sodium, potassium, magnesium, glucose | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5 | Hemoglobin A1c, CRP | %, mg/L | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (sputum smears, nucleic acid tests, the rapid molecular resistance test, cultures, phenotypic susceptibility, HIV and hepatitis serology) are recorded as procedures or in note text, not as numeric observations. The QTc and the hepatitis B surface antibody level are given in text. Every unit has a plain display in the notes; no "[IU]" unit is used (rule 52).
