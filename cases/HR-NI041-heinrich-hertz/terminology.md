# Terminology — Heinrich Hertz

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | J32.9 | Chronic sinusitis, unspecified | S; linked to his documented nasal illness (D) |
| Presenting finding, resolved at the consultation | ICD-10-CM FY2026 | R31.29 | Other microscopic hematuria | S |
| Active problem | ICD-10-CM FY2026 | H90.12 | Conductive hearing loss, unilateral, left ear, with unrestricted hearing on the contralateral side | S; linked to his documented mastoid operation (D) |
| Active problem, from the consultation | ICD-10-CM FY2026 | M31.31 | Wegener's granulomatosis with renal involvement | S; linked to the retrospective diagnosis (R) |
| Active problem, from the consultation | ICD-10-CM FY2026 | Z79.52 | Long term (current) use of systemic steroids | S |
| Active problem, from the consultation | ICD-10-CM FY2026 | D84.821 | Immunodeficiency due to drugs | S |
| Sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | H95.192 | Other disorders following mastoidectomy, left ear | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 312615 | prednisone 20 MG Oral Tablet (60 mg, then 30 mg) |
| 312617 | prednisone 5 MG Oral Tablet (25 mg tapering to 5 mg) |
| 1657867 | 50 ML rituximab 10 MG/ML Injection (1000 mg twice, then 500 mg every six months) |
| 198334 | sulfamethoxazole 400 MG / trimethoprim 80 MG Oral Tablet |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 242446 | ofloxacin 3 MG/ML Otic Solution (ten days, sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (two doses) |
| 189 | HepB-CpG (two doses) |
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 787-2, 6690-2, 751-8, 731-0, 777-3 | Hemoglobin, MCV, white cells, neutrophils, lymphocytes, platelets | g/dL, fL, 10*3/uL | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), C-reactive protein | mm/h, mg/L | laboratory |
| 2160-0, 98979-8, 2823-3 | Creatinine, eGFR (CKD-EPI 2021), potassium | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 1742-6, 1920-8, 1751-7 | ALT, AST, albumin | U/L, g/dL | laboratory |
| 2890-2 | Urine protein-to-creatinine ratio | mg/g | laboratory |
| 13945-1 | Urine red cells by microscopy | /[HPF] | laboratory |
| 2465-3 | Immunoglobulin G | mg/dL | laboratory |
| 1558-6, 4548-4 | Fasting glucose, hemoglobin A1c | mg/dL, % | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores without a LOINC code used here (BVAS/WG, the Vasculitis Damage Index, the 2022 classification score, AUDIT-C) are given in note text. ANCA, antinuclear and anti-GBM antibodies, complement, hepatitis B and C and HIV serology, the interferon-gamma release assay, ear swab cultures and the kidney biopsy are given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 399208008 | Plain X-ray of chest |
| 252577008 | Pure tone audiometry |
| 169069000 | CT of chest (twice) |
| 241526005 | CT of paranasal sinuses |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |
| 185345009 | Encounter for symptom (sick visit) |
