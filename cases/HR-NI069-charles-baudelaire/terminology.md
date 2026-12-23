# Terminology — Charles Baudelaire

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, most procedure codes and the stroke, alcohol, depression, C-reactive protein and lipoprotein(a) codes were looked up on December 23, 2026 (tx.fhir.org or RxNav). The other laboratory codes, and any other code already used in this dataset, were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I69.320 | Aphasia following cerebral infarction |
| I69.351 | Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side |
| R00.2 | Palpitations |
| I10 | Essential (primary) hypertension |
| E78.00 | Pure hypercholesterolemia, unspecified |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| Z72.89 | Other problems related to lifestyle |
| Z86.19 | Personal history of other infectious and parasitic diseases |
| I48.0 | Paroxysmal atrial fibrillation |
| L03.115 | Cellulitis of right lower limb |

I69.351 assumes that he is right-handed, which is synthetic. Z72.89 records a drinking pattern that does not meet the definition of alcohol use disorder. Z86.19 records a past, treated infection; no active syphilis code is used.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 1364445 | apixaban 5 MG Oral Tablet |
| 309114 | cephalexin 500 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 189 | HepB-CpG |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 816077007 | MRI of brain |
| 702430003 | CT angiography of head and neck with contrast |
| 433236007 | Transthoracic echocardiography |
| 40675008 | Serologic test for syphilis |
| 277762005 | Lumbar puncture |
| 171121004 | HIV screening |
| 268400002 | 12 lead ECG |
| 427047002 | Holter extended electrocardiographic recording |
| 410161005 | Speech therapy assessment |
| 710845003 | Assessment of decision making ability |
| 1363526004 | Type 4 home sleep apnea test |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 228595003 | Provision of orthosis |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

427047002 is used for the adhesive 14-day monitors. The Western Aphasia Battery, the Oxford Cognitive Screen and the SADQ-H10 are given in text only: the first is recorded under 410161005, and no LOINC code for them was used.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 10835-7 | Lipoprotein(a) | Lipoprotein a [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 72089-6 | NIH Stroke Scale | Total score [NIH Stroke Scale] | {score} |
| 75859-9 | Modified Rankin Scale | Modified rankin scale | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
