# Terminology — Ishikawa Takuboku

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R18.8 | Other ascites | S; echoes his documented chronic peritonitis of 1911 (D), diagnosed in the true frame five days after the intake visit |
| Presenting problem, resolved at the results visit | ICD-10-CM FY2026 | R91.8 | Other nonspecific abnormal finding of lung field | S |
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | Z59.41 | Food insecurity | S; linked to his documented poverty (D) |
| Active problem (same problem) | ICD-10-CM FY2026 | Z59.86 | Financial insecurity | S; linked to his documented poverty (D) |
| Intake, resolved at the end of treatment | ICD-10-CM FY2026 | E44.0 | Moderate protein-calorie malnutrition | S |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A18.31 | Tuberculous peritonitis | S; linked to the documented chronic peritonitis (D) and to the R possible interpretation that it was tuberculous |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented death from pulmonary tuberculosis (D) |
| Sick visit, resolved at the end of treatment | ICD-10-CM FY2026 | G62.0 | Drug-induced polyneuropathy | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197832 | isoniazid 300 MG Oral Tablet (six months) |
| 198201 | rifampin 150 MG Oral Capsule (three capsules, 450 mg daily, six months) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, first eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (800 mg daily, first eight weeks) |
| 639566 | vitamin B6 50 MG Oral Tablet (pyridoxine 50 mg daily, then 100 mg daily from the sick visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, at most 2 g a day, results visit to four months) |

The oral nutrition supplement supplied by the clinic is described in note text only: it is a food product with no RxNorm clinical drug, and its brand is not recorded.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 189 | HepB-CpG |
| 165 | HPV9 |
| 115 | Tdap |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 712868000 | Ultrasonography guided puncture and aspiration of abdomen | Diagnostic paracentesis at intake |
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake |
| 413107006 | Hepatitis C screening | Intake |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum and ascitic fluid results at the results visit, eight weeks and four months |
| 1148701004 | Computed tomography of abdomen and pelvis with intravenous contrast | Results visit |
| 1119522008 | Ishihara color perception test | Before ethambutol and at eight weeks |
| 45036003 | Ultrasonography of abdomen | Eight weeks, four months and the end of treatment |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7, 6301-6 | ALT, AST, total bilirubin, alkaline phosphatase, albumin, INR | U/L, mg/dL, g/dL, {INR} | laboratory |
| 2160-0, 98979-8, 2951-2, 2823-3, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), sodium, potassium, glucose | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5, 3084-1 | Hemoglobin A1c, CRP, uric acid | %, mg/L, mg/dL | laboratory |
| 10334-1 | CA-125 | U/mL | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 810-2 | Ascitic fluid white cells | /uL | laboratory |
| 14821-3 | Ascitic fluid lymphocytes (share of white cells) | % | laboratory |
| 2883-7 | Ascitic fluid total protein | g/dL | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

The ascitic fluid albumin, glucose, lactate dehydrogenase and adenosine deaminase, the serum-ascites albumin gradient, cytology, smears, Xpert results and cultures are given in procedure text, not as observations: the adenosine deaminase and culture results came after the intake visit and every observation must carry a visit date, and the fluid chemistry has no reference range that reads cleanly as high or low. The Hunger Vital Sign has no observation; its result is in the social history.
