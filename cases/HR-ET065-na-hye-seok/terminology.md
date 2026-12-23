# Terminology — Na Hye-seok

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, and the newer survey and procedure codes, were looked up on December 23, 2026 (tx.fhir.org or RxNav). The routine laboratory codes, and any other code already used in this dataset, were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| G20.C | Parkinsonism, unspecified |
| R25.1 | Tremor, unspecified |
| E44.0 | Moderate protein-calorie malnutrition |
| E61.1 | Iron deficiency |
| K59.00 | Constipation, unspecified |
| Z59.41 | Food insecurity |
| Z59.811 | Housing instability, housed, with risk of homelessness |
| Z60.4 | Social exclusion and rejection |
| G20.A1 | Parkinson's disease without dyskinesia, without mention of fluctuations |
| E53.1 | Pyridoxine deficiency |
| A08.4 | Viral intestinal infection, unspecified |
| T45.0X5A | Adverse effect of antiallergic and antiemetic drugs, initial encounter |

G20.C is used until the consultation and closed when G20.A1 is recorded. T45.0X5A is the adverse-effect code for antiemetic drugs; the FY2026 Table of Drugs entry for metoclopramide was not opened. G21.19 was not used, because the reaction came on top of Parkinson's disease and passed. E53.1 records a low level without symptoms.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet |
| 197444 | carbidopa 25 MG / levodopa 100 MG Oral Tablet |
| 311666 | metoclopramide 10 MG Oral Tablet |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 57401000087101 | Measurement of orthostatic blood pressure |
| 1002224003 | Assessment for food insecurity |
| 310243009 | Nutritional assessment |
| 816077007 | MRI of brain |
| 718707009 | Assessment using Hoehn and Yahr Scale |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 171126009 | Tuberculosis screening |
| 268400002 | 12 lead ECG |
| 713603004 | Advance care planning |
| 35904009 | Human papillomavirus DNA detection |
| 24623002 | Screening mammography |
| 104435004 | Screening for occult blood in feces |

No code was found for the MDS-UPDRS score, so it is given in text beside the Hoehn and Yahr assessment. 713603004 and the screening codes name the activity; results are in the text.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 2777-1 | Phosphate | Phosphate [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 30552-4 | Vitamin B6 (pyridoxal phosphate) | Pyridoxal phosphate [Mass/volume] in Serum or Plasma | ug/L |
| 2064-4 | Ceruloplasmin | Ceruloplasmin [Mass/volume] in Serum or Plasma | mg/dL |
| 46128-5 | Celiac antibody (tissue transglutaminase IgA) | Tissue transglutaminase IgA Ab [Units/volume] in Serum by Immunoassay | U/mL |
| 83156-0 | Nine-hole peg test, left hand | 9-Hole Pegboard Dexterity Test Time Hand - left [NIH Toolbox] | s |
| 83157-8 | Nine-hole peg test, right hand | 9-Hole Pegboard Dexterity Test Time Hand - right [NIH Toolbox] | s |
| 104047-6 | Ten-meter walk, usual pace | 10-meter walking distance [Time] | s |
| 72172-0 | MoCA (0 to 30) | Total score [MoCA] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
