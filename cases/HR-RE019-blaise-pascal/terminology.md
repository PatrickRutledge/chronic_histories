# Terminology — Blaise Pascal

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the LOINC codes for calcium, ALT and urine mercury were looked up on December 27, 2026 (tx.fhir.org or RxNav). The other LOINC codes, and the code for no known allergy, were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R68.81 | Early satiety |
| R10.13 | Epigastric pain |
| R13.10 | Dysphagia, unspecified |
| R63.4 | Abnormal weight loss |
| G43.009 | Migraine without aura, not intractable, without status migrainosus |
| Z77.018 | Contact with and (suspected) exposure to other hazardous metals |
| K30 | Functional dyspepsia |
| R13.19 | Other dysphagia |
| K04.02 | Irreversible pulpitis |
| K02.9 | Dental caries, unspecified |

The symptom codes R68.81, R10.13 and R13.10 stand until the diagnoses are made; K30 and R13.19 are used from then on. ICD-10-CM has no code for functional dysphagia.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 849574 | naproxen sodium 220 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 311725 | mirtazapine 15 MG Oral Tablet |
| 197805 | ibuprofen 400 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 164791003 | Helicobacter pylori breath test |
| 171121004 | HIV screening |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 20816008 | Esophageal manometry |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 713603004 | Advance care planning |

20816008 is the general code for esophageal manometry. A code for the high-resolution test exists (1388836007) but is new, so the general one is used and the text says which test it was.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2028-9 | Bicarbonate (total carbon dioxide) | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 31017-7 | Celiac test (tissue transglutaminase IgA) | Tissue transglutaminase IgA Ab [Units/volume] in Serum | U/mL |
| 2458-8 | Total IgA | IgA [Mass/volume] in Serum or Plasma | mg/dL |
| 5689-5 | Urine mercury | Mercury [Mass/volume] in Urine | ug/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 72514-3 | Pain now or in the past week (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

The fullness score is the patient's own diary score, given in note text only.
