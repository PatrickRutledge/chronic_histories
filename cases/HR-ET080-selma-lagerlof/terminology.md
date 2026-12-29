# Terminology — Selma Lagerlöf

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 29, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | M16.32 | Unilateral osteoarthritis resulting from hip dysplasia, left hip | S; bad hip, limp and leg pain documented (D); arthritis, side and grade synthetic |
| PRB-002, active | ICD-10-CM FY2026 | Q65.89 | Other specified congenital deformities of hip | S; hip fault from birth reported by later writers (R) |
| PRB-003, resolved | ICD-10-CM FY2026 | M21.752 | Unequal limb length (acquired), left femur | S; limp documented (D); measurement synthetic |
| PRB-004, resolved | ICD-10-CM FY2026 | J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | S |
| PRB-005, active | ICD-10-CM FY2026 | Z96.642 | Presence of left artificial hip joint | S |
| PRB-006, resolved | ICD-10-CM FY2026 | M54.50 | Low back pain, unspecified | S |
| PRB-007, active | ICD-10-CM FY2026 | N95.1 | Menopausal and female climacteric states | S; symptoms mentioned by her biographer (D); details synthetic |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 312122 | oseltamivir 75 MG Oral Capsule |
| 1114198 | rivaroxaban 10 MG Oral Tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 783628002 | Plain X-ray of hip |
| 449616006 | Plain X-ray of lower limb for bone length measurement |
| 313123007 | Provision of shoe raise |
| 410158009 | Physical therapy assessment |
| 118089005 | Influenza A and B virus antigen assay |
| 241571002 | CT of hip |
| 770606008 | Total replacement of left hip joint |
| 713603004 | Advance care planning |
| 24623002 | Screening mammography |
| 104435004 | Screening for occult blood in feces |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} | survey |
| 82323-7 | Total interval score [HOOSJR] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |

X-ray, CT, influenza swab, mammogram and stool test results are recorded with the procedures. Timed Up and Go times are given in text: no LOINC code for the result was found. The implant is recorded by the operation and by Z96.642.
