# Terminology — Niccolò Paganini

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | M35.7 | Hypermobility syndrome | S; linked to his documented hand laxity (D) and the retrospective readings (R) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | M79.642 | Pain in left hand | S |
| Active problem | ICD-10-CM FY2026 | K08.499 | Partial loss of teeth due to other specified cause, unspecified class | S; linked to his documented jaw osteitis and tooth loss (D) |
| Active problem, from the consultation | ICD-10-CM FY2026 | M35.7 | Hypermobility syndrome (generalized hypermobility spectrum disorder) | S |
| From the four-week visit, resolved after treatment | ICD-10-CM FY2026 | A53.0 | Latent syphilis, unspecified as early or late | S; follows from his documented mercury treatment (D), not evidence for the disputed diagnosis (R) |
| Sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | J04.0 | Acute laryngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel (as needed) |
| 2671695 | penicillin G benzathine 2400000 UNT Injection (three weekly doses) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 189 | HepB-CpG (two doses) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), C-reactive protein | mm/h, mg/L | laboratory |
| 11572-5, 53027-9 | Rheumatoid factor, anti-CCP antibody | [IU]/mL, U/mL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 78176-5, 18012-5 | Aortic root and ascending aorta diameters by echocardiography | mm | imaging |
| 10230-1 | Left ventricular ejection fraction | % | imaging |
| 72514-3 | Pain severity, 0 to 10 numeric rating | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores without a LOINC code used here (Beighton score, Ghent systemic score, QuickDASH and its performing arts module, AUDIT-C) are given in note text. The syphilis serology (treponemal immunoassay, RPR, TP-PA), the HIV test, the hepatitis B and C screening and the fecal immunochemical test are qualitative and are given as procedures or in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 713027003 | Plain X-ray of hand |
| 433236007 | Transthoracic echocardiography |
| 55468007 | Ocular slit lamp examination |
| 40675008 | Serologic test for syphilis |
| 171122006 | Hepatitis B screening |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |
| 185345009 | Encounter for symptom (sick visit) |
