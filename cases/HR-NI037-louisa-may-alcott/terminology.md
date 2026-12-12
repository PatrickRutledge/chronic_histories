# Terminology — Louisa May Alcott

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 11, 2026 against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm), using the exact displays the servers return.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Resolved problem (presenting concern) | ICD-10-CM FY2026 | M25.50 | Pain in unspecified joint | S; active at the index visit, superseded by the diagnosis on June 22 |
| Resolved problem | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; dyspepsia from naproxen; resolved at the six-week visit on August 3 |
| Resolved problem | ICD-10-CM FY2026 | E03.2 | Hypothyroidism due to medicaments and other exogenous substances | S; subclinical, from a potassium iodide supplement; resolved August 3 |
| Active problem (both, with link) | ICD-10-CM FY2026 | M32.19 | Other organ or system involvement in systemic lupus erythematosus | S; linked to the disputed retrospective lupus hypothesis (R); recorded at the diagnosis visit on June 22 |
| Active problem | ICD-10-CM FY2026 | Z79.899 | Other long term (current) drug therapy | S; hydroxychloroquine; recorded June 22 |
| Resolved problem | ICD-10-CM FY2026 | J18.9 | Pneumonia, unspecified organism | S; right lower lobe pneumonia at the sick visit on September 8; resolved at the preventive visit on September 28 |

The family history entry (sister, scarlet fever followed by two years of illness) carries no code, because the cause of her death is not recorded in the cited source.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 849574 | naproxen sodium 220 MG Oral Tablet |
| 312539 | potassium iodide 130 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 2569283 | hydroxychloroquine sulfate 300 MG Oral Tablet |
| 312617 | prednisone 5 MG Oral Tablet |
| 308191 | amoxicillin 500 MG Oral Capsule |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7, 75626-2 | PHQ-2 and AUDIT-C (preventive visit) | {score} | survey |
| 72514-3 | Joint and limb pain, 0 to 10 numeric rating | {score} | survey |
| 718-7, 6690-2, 751-8, 731-0, 777-3 | Hemoglobin, white cells, neutrophils, lymphocytes, platelets | g/dL, 10*3/uL | laboratory |
| 2160-0, 98979-8, 3094-0, 2823-3, 1751-7, 1742-6 | Creatinine, eGFR (CKD-EPI 2021), urea nitrogen, potassium, albumin, ALT | mg/dL, mL/min/{1.73_m2}, mmol/L, g/dL, U/L | laboratory |
| 2157-6 | Creatine kinase | U/L | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), CRP | mm/h, mg/dL | laboratory |
| 2890-2, 13945-1 | Urine protein-to-creatinine ratio; urine red cells per high-power field | g/g, /[HPF] | laboratory |
| 3016-3, 3024-7, 8099-4 | TSH, free T4, thyroid peroxidase antibody | m[IU]/L, ng/dL, [IU]/mL | laboratory |
| 5048-4 | ANA titer by immunofluorescence | {titer} | laboratory |
| 5130-0, 11090-8 | Anti-dsDNA, anti-Sm | [IU]/mL, U/mL | laboratory |
| 17792-3, 17791-5 | Anti-Ro (SSA), anti-La (SSB) | U/mL | laboratory |
| 4485-9, 4498-2 | Complement C3, C4 | mg/dL | laboratory |
| 3181-5, 3182-3, 16135-6, 16136-4 | Anticardiolipin IgG and IgM; anti-beta-2 glycoprotein I IgG and IgM | U/mL | laboratory |
| 50410-0 | dRVVT screen-to-confirm ratio (lupus anticoagulant) | {ratio} | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL, and LDL cholesterol; triglycerides | mg/dL | laboratory |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. The ANA titer is stored as the reciprocal (640 for 1:640). SLEDAI-2K, CURB-65, and the EULAR/ACR criteria score have no LOINC code used here and are given in note text. Qualitative results (influenza and SARS-CoV-2 tests; hepatitis B, HIV, hepatitis C, and cervical screening, pending) are given in text, not as observations.

## Procedures, immunizations, and encounters

- Plain X-ray of chest: SNOMED CT 399208008 (sick visit). Optical coherence tomography of retina: 700070005 (baseline hydroxychloroquine eye examination, between visits).
- Immunizations: CVX 115 (Tdap, modern-frame history), 140 (influenza, trivalent, preservative free), 216 (PCV20), and 189 (HepB-CpG, dose 1).
- Encounter types: SNOMED CT 390906007 Follow-up encounter (chronic-care visits), 185345009 Encounter for symptom (sick visit), 86013001 Periodic reevaluation and management of healthy individual (adult preventive visit). No known allergy: 716186003.
