# Terminology — Kalākaua

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. They were looked up on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R80.9 | Proteinuria, unspecified |
| I10 | Essential (primary) hypertension |
| E78.00 | Pure hypercholesterolemia, unspecified |
| I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease |
| N18.31 | Chronic kidney disease, stage 3a |
| E87.5 | Hyperkalemia |
| M10.071 | Idiopathic gout, right ankle and foot |

R80.9 stands for the albumin in the urine until it was known to be lasting. I10 is closed on the day when kidney disease is confirmed, because ICD-10-CM codes high blood pressure with chronic kidney disease as I12.9 together with the stage (N18.31). The albumin group A3 has no code and is told in words. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 979492 | losartan potassium 50 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 1488569 | dapagliflozin 10 MG Oral Tablet |
| 197541 | colchicine 0.6 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 105360009 | Urinalysis, reagent strip with microscopy |
| 306005 | Echography of kidney |
| 40701008 | Echocardiography |
| 410450009 | Direct ophthalmoscopy |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

The blood tests for other causes of albumin in the urine have results in words. CPT 99396, 90471 and 90472 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode NBRO (natural brother) and NSIS (natural sister).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 1963-8 | Bicarbonate | Bicarbonate [Moles/volume] in Serum or Plasma | mmol/L |
| 3094-0 | Urea nitrogen | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 1558-6 | Fasting glucose | Fasting glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 3084-1 | Uric acid | Urate [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
