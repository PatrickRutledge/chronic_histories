# Terminology — Kaʻiulani

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| E05.90 | Thyrotoxicosis, unspecified without thyrotoxic crisis or storm |
| G43.109 | Migraine with aura, not intractable, without status migrainosus |
| J30.1 | Allergic rhinitis due to pollen |
| R01.1 | Cardiac murmur, unspecified |
| E05.00 | Thyrotoxicosis with diffuse goiter without thyrotoxic crisis or storm |
| L50.0 | Allergic urticaria |
| E03.2 | Hypothyroidism due to medicaments and other exogenous substances |

E05.90 stands for the overactive thyroid until its cause was known, and E05.00 for Graves disease. No code for eye disease is used, because raised lids alone are not eye disease. L50.0 is used for the hives and E03.2 for the underactive thyroid caused by methimazole. No anxiety code is used. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 856457 | propranolol hydrochloride 20 MG Oral Tablet |
| 198014 | naproxen 500 MG Oral Tablet |
| 1797907 | fluticasone propionate 0.05 MG/ACTUAT Metered Dose Nasal Spray |
| 197942 | methimazole 5 MG Oral Tablet |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet |
| 856569 | 24 HR propranolol hydrochloride 80 MG Extended Release Oral Capsule |
| 313161 | sumatriptan 50 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 165 | HPV9 |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 167252002 | Urine pregnancy test |
| 54495009 | Antibody to TSH receptor measurement |
| 433175006 | Ultrasonography of thyroid and parathyroid |
| 40701008 | Echocardiography |
| 416107004 | Cervical cytology test |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

The TSH receptor antibody is recorded as a procedure at intake, because its result came between two visits; the value stands in the text of the second visit. The two scans and the pregnancy tests have results in words. CPT 99395, 90471 and 90472 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode MTH (mother) and HSIS (half-sister).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 3024-7 | Free T4 | Thyroxine (T4) free [Mass/volume] in Serum or Plasma | ng/dL |
| 3053-6 | Total T3 | Triiodothyronine (T3) [Mass/volume] in Serum or Plasma | ng/dL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 751-8 | Absolute neutrophil count | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
