# Terminology — Hildegard of Bingen

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| G43.101 | Migraine with aura, not intractable, with status migrainosus |
| R53.1 | Weakness |
| N17.9 | Acute kidney failure, unspecified |
| E86.0 | Dehydration |

G43.101 stands for migraine with aura whose attacks last longer than 72 hours. It is kept for the lasting problem and used for the one long attack. G43.109, without that feature, was looked up and not used. N17.9 stands for the acute kidney injury; ICD-10-CM has no code for its stage. No code is used for her visions, for faith, or for fasting. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet |
| 311666 | metoclopramide 10 MG Oral Tablet |
| 153823 | candesartan cilexetil 8 MG Oral Tablet |
| 314227 | sumatriptan 20 MG/ACTUAT Nasal Spray |
| 577776 | candesartan cilexetil 16 MG Oral Tablet |
| 2058872 | 1 ML galcanezumab-gnlm 120 MG/ML Auto-Injector |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 816077007 | MRI of brain |
| 700152009 | Human papilloma virus screening |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

The ECG and the scan have results in words. The nerve block in hospital is told in the text only. We found no LOINC code for the common headache impact scores, so headache days and days in bed are told in the text. CPT 99396 and 90471 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode MTH (mother) and FTH (father).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 4537-7 | Sedimentation rate (ESR) | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | mm/h |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 3094-0 | Urea nitrogen (BUN) | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |

eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
