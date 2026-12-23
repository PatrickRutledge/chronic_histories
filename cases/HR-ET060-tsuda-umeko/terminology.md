# Terminology — Tsuda Umeko

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, and the newer survey and procedure codes, were looked up on December 22, 2026 (tx.fhir.org or RxNav). The routine laboratory codes, and any other code already used in this dataset, were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I69.154 | Hemiplegia and hemiparesis following nontraumatic intracerebral hemorrhage affecting left non-dominant side |
| I69.110 | Attention and concentration deficit following nontraumatic intracerebral hemorrhage |
| R53.83 | Other fatigue |
| I10 | Essential (primary) hypertension |
| E11.65 | Type 2 diabetes mellitus with hyperglycemia |
| J45.20 | Mild intermittent asthma, uncomplicated |
| E78.00 | Pure hypercholesterolemia, unspecified |
| R80.9 | Proteinuria, unspecified |
| J45.21 | Mild intermittent asthma with (acute) exacerbation |

I69.154 assumes that she is right-handed, which is synthetic. I69.110 is paired with R53.83 because no sequela code names fatigue. R80.9 is a finding, closed after a normal repeat.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet |
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 308135 | amlodipine 10 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 312615 | prednisone 20 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 189 | HepB-CpG |
| 187 | zoster recombinant |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 383371000119108 | CT of head without contrast |
| 702430003 | CT angiography of head and neck with contrast |
| 268400002 | 12 lead ECG |
| 401191002 | Diabetic foot examination |
| 816077007 | MRI of brain |
| 410155007 | Occupational therapy assessment |
| 225893004 | Fit to return to work with restrictions |
| 1363526004 | Type 4 home sleep apnea test |
| 78831002 | Comprehensive eye examination |
| 127783003 | Spirometry |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 713603004 | Advance care planning |
| 35904009 | Human papillomavirus DNA detection |
| 24623002 | Screening mammography |
| 104435004 | Screening for occult blood in feces |
| 312681000 | Bone density scan |

871553007 names SARS-CoV-2; the same swab also tested for influenza A and B.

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
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 72172-0 | MoCA (0 to 30) | Total score [MoCA] | {score} |
| 72089-6 | NIH Stroke Scale | Total score [NIH Stroke Scale] | {score} |
| 75859-9 | Modified Rankin Scale | Modified rankin scale | {score} |
| 83157-8 | Nine-hole peg test, right hand | 9-Hole Pegboard Dexterity Test Time Hand - right [NIH Toolbox] | s |
| 83156-0 | Nine-hole peg test, left hand | 9-Hole Pegboard Dexterity Test Time Hand - left [NIH Toolbox] | s |
| 77864-7 | PROMIS fatigue T-score (population mean 50) | PROMIS fatigue - version 1.0 Tscore | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 82668-5 | Asthma Control Test (5 to 25) | Total score [ACT] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 19935-6 | Peak expiratory flow | Maximum expiratory gas flow Respiratory system airway by Peak flow meter | L/min |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 38263-0 | Femoral neck T-score (DXA) | DXA Femur [T-score] Bone density | {T-score} |
