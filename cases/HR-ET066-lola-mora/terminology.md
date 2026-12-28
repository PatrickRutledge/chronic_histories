# Terminology — Lola Mora

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R41.89 | Other symptoms and signs involving cognitive functions and awareness | S; linked to reported memory failure (D) |
| PRB-002, active | ICD-10-CM FY2026 | F01.A0 | Vascular dementia, mild, without behavioral disturbance, psychotic disturbance, mood disturbance, and anxiety | S; vascular reading is ours (R) |
| PRB-003, active | ICD-10-CM FY2026 | I69.314 | Frontal lobe and executive function deficit following cerebral infarction | S; linked to a reported cerebral event (D) |
| PRB-004, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| PRB-005, active | ICD-10-CM FY2026 | R26.89 | Other abnormalities of gait and mobility | S; linked to reported difficulty walking (D) |
| PRB-006, active | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| PRB-007, active | ICD-10-CM FY2026 | Z59.6 | Low income | S; linked to documented poverty (D) |
| PRB-008, resolved | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |
| PRB-009, resolved | ICD-10-CM FY2026 | N17.9 | Acute kidney failure, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 997229 | donepezil hydrochloride 5 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 816077007 | MRI of brain |
| 1178980000 | Duplex ultrasonography of carotid artery |
| 35161000087102 | 14 day ambulatory electrocardiographic monitoring |
| 433236007 | Transthoracic echocardiography |
| 228653003 | Occupational therapy home visit |
| 91251008 | Physical therapy procedure |
| 36228007 | Ophthalmic examination and evaluation |
| 713603004 | Advance care planning |
| 384151000119104 | Screening mammography of bilateral breasts |
| 241686001 | Dual energy X-ray absorptiometry |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 281038008 | Geriatric annual health check |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | mg/g | laboratory |
| 72172-0 | Total score [MoCA] | {score} | survey |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 72088-8 | Clinical Dementia Rating scale [CDR] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 38263-0 | DXA Femur [T-score] Bone density | {T-score} | imaging |
| 38267-1 | DXA Lumbar spine [T-score] Bone density | {T-score} | imaging |

Oral rehydration solution is described in text only. The Zarit Burden Interview, Functional Activities Questionnaire and Timed Up and Go scores, the stool test and the hepatitis C antibody are given in text.
