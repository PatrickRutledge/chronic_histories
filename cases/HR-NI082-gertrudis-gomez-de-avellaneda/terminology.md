# Terminology — Gertrudis Gómez de Avellaneda

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Diagnosis, medicine and vaccine codes, the vitamin B12, methylmalonic acid, TSH, AST, ALT, white cell, urine albumin, pain and questionnaire codes, and the codes for diabetic foot examination, 12 lead ECG, retinopathy screening and the stool test were looked up on December 28, 2026 (tx.fhir.org or RxNav). The remaining laboratory, vital-sign and procedure codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| E11.65 | Type 2 diabetes mellitus with hyperglycemia |
| E11.42 | Type 2 diabetes mellitus with diabetic polyneuropathy |
| E53.8 | Deficiency of other specified B group vitamins |
| T38.3X5A | Adverse effect of insulin and oral hypoglycemic [antidiabetic] drugs, initial encounter |
| I10 | Essential (primary) hypertension |
| E78.2 | Mixed hyperlipidemia |
| E66.811 | Obesity, class 1 |
| G43.009 | Migraine without aura, not intractable, without status migrainosus |
| A46 | Erysipelas |
| B35.3 | Tinea pedis |

T38.3X5A marks the vitamin B12 deficiency as an effect of metformin. A46 covers erysipelas of any part of the body.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 596930 | duloxetine 30 MG Delayed Release Oral Capsule |
| 309594 | vitamin B12 1 MG/ML Injectable Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 596934 | duloxetine 60 MG Delayed Release Oral Capsule |
| 309593 | vitamin B12 1 MG Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 2619152 | 0.25 MG, 0.5 MG Dose 3 ML semaglutide 0.68 MG/ML Pen Injector |
| 309114 | cephalexin 500 MG Oral Capsule |
| 992528 | terbinafine hydrochloride 10 MG/ML Topical Cream |
| 2398841 | 3 ML semaglutide 1.34 MG/ML Pen Injector |

MED-010 and MED-011 use the same semaglutide pen, which gives 0.25 mg or 0.5 mg. RxNorm names cyanocobalamin as vitamin B12.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 401191002 | Diabetic foot examination |
| 268400002 | 12 lead ECG |
| 68793005 | Serologic test |
| 134395001 | Diabetic retinopathy screening |
| 171122006 | Hepatitis B screening |
| 700152009 | Human papilloma virus screening |
| 24623002 | Screening mammography |
| 71711000112103 | Occult blood detected in feces by immunoassay |
| 312681000 | Bone density scan |

The intrinsic factor antibody, hepatitis, HIV, papillomavirus and stool tests give positive or negative answers, so they are recorded as procedures, not as numbers. PROC-006 covers three blood tests under the code for hepatitis B screening.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV (red cell size) | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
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
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 13964-2 | Methylmalonic acid | Methylmalonate [Moles/volume] in Serum or Plasma | umol/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 72514-3 | Foot pain at its worst in the past week (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
