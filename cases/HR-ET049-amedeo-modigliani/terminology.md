# Terminology — Amedeo Modigliani

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | Z86.11 | Personal history of tuberculosis | S; linked to his documented pleurisy, typhoid fever and teenage tuberculosis (D) |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R05.3 | Chronic cough | S |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to his documented heavy drinking (D); DSM-5-TR moderate alcohol use disorder |
| Active problem | ICD-10-CM FY2026 | F12.10 | Cannabis abuse, uncomplicated | S; linked to his documented hashish use (D); DSM-5-TR mild cannabis use disorder |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented teenage tuberculosis and death from tuberculous meningitis (D) |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | M10.271 | Drug-induced gout, right ankle and foot | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (intake to the end of treatment) |
| 198202 | rifampin 300 MG Oral Capsule (600 mg daily, six months) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (800 mg, then 1200 mg daily from eight weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg, then 1500 mg daily from eight weeks; six months) |
| 311296 | levofloxacin 750 MG Oral Tablet (six months) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (666 mg three times daily, twelve months) |
| 197541 | colchicine 0.6 MG Oral Tablet (gout flare, then once daily until pyrazinamide ended) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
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
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit and the eight-week visit |
| 169069000 | CT of chest | Results visit |
| 29303009 | Electrocardiographic procedure | Results visit, before levofloxacin |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 2324-2, 1975-2, 6768-6, 1751-7, 6301-6 | ALT, AST, GGT, total bilirubin, alkaline phosphatase, albumin, INR | U/L, mg/dL, g/dL, {INR} | laboratory |
| 2160-0, 98979-8, 2951-2, 2823-3, 19123-9, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), sodium, potassium, magnesium, glucose | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5, 3084-1 | Hemoglobin A1c, CRP, uric acid (urate) | %, mg/L, mg/dL | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (sputum smears, nucleic acid tests, the rapid molecular resistance test, cultures, phenotypic susceptibility, HIV and hepatitis serology) are recorded as procedures or in note text, not as numeric observations. Color vision (Ishihara plates) and the QTc are given in text. Every unit has a plain display in the notes; no "[IU]" unit is used (rule 52).
