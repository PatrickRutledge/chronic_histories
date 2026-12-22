# Terminology — Noel Rosa

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | M26.04 | Mandibular hypoplasia | S; linked to his documented jaw difference (D) |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R05.3 | Chronic cough | S |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Active problem | ICD-10-CM FY2026 | F10.10 | Alcohol abuse, uncomplicated | S; linked to his documented drinking (D); DSM-5-TR mild alcohol use disorder |
| Active problem | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to his documented smoking (D) |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented tuberculosis (D) |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | K01.1 | Impacted teeth | S |
| Sick visit (the specific condition) | SNOMED CT | 91863007 | Acute pericoronitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 359818 | nicotine 4 MG Oral Lozenge (twelve weeks) |
| 242671 | rifapentine 150 MG Oral Tablet (1200 mg daily, 119 doses) |
| 311787 | moxifloxacin 400 MG Oral Tablet (119 doses) |
| 197832 | isoniazid 300 MG Oral Tablet (119 doses) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, 56 doses) |
| 639566 | vitamin B6 50 MG Oral Tablet (with isoniazid) |
| 834127 | chlorhexidine gluconate 1.2 MG/ML Mouthwash (seven days) |
| 198440 | acetaminophen 500 MG Oral Tablet (up to four days) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |
| 189 | HepB-CpG |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake |
| 413107006 | Hepatitis C screening | Intake |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Results, eight-week and end-of-treatment visits |
| 169069000 | CT of chest | Results visit |
| 29303009 | Electrocardiographic procedure | Results visit, before moxifloxacin |
| 234935009 | Irrigation of gingival operculum | Sick visit |
| 89846007 | Orthopantogram | Sick visit |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 2324-2, 1975-2, 6768-6, 1751-7, 6301-6 | ALT, AST, GGT, total bilirubin, alkaline phosphatase, albumin, INR | U/L, mg/dL, g/dL, {INR} | laboratory |
| 2160-0, 98979-8, 2951-2, 2823-3, 19123-9, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), sodium, potassium, magnesium, glucose | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5 | Hemoglobin A1c, CRP | %, mg/L | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (smears, nucleic acid tests, molecular and phenotypic susceptibility, cultures, HIV and hepatitis serology), mouth opening and the QTc are given in procedures or note text, not as numeric observations.
