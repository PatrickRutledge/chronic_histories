# Terminology — Gaetano Donizetti

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The codes were looked up on December 28, 2026 (tx.fhir.org or RxNav), except the vital-sign codes and the family relationship codes, which were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| H91.93 | Unspecified hearing loss, bilateral |
| A51.39 | Other secondary syphilis of skin |
| A51.49 | Other secondary syphilitic conditions |
| H90.3 | Sensorineural hearing loss, bilateral |
| Z63.4 | Disappearance and death of family member |
| H60.332 | Swimmer's ear, left ear |

H91.93 stands for the hearing loss at intake, before the hearing test; H90.3 replaces it at the consultation. ICD-10-CM has no code for early otosyphilis: A51.49 is used, and A52.15 (Late syphilitic neuropathy) was rejected because the infection is under a year old. H91.23 (Sudden idiopathic hearing loss, bilateral) was rejected because the cause is known.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 863538 | penicillin G potassium 1000000 UNT/ML Injectable Solution |
| 242446 | ofloxacin 3 MG/ML Otic Solution |

Penicillin is written as 24 mL (24 million units) a day, because units of penicillin have no plain UCUM display. The ear drops use route "topical", because the schema has no ear route.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 84728005 | Neurological examination |
| 104334001 | Treponema pallidum antibody confirmatory test |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 398452009 | Chlamydia trachomatis nucleic acid assay |
| 398381009 | Neisseria gonorrhoeae nucleic acid detection |
| 252577008 | Pure tone audiometry |
| 425196008 | Insertion of peripherally inserted central catheter |
| 431625000 | MRI of internal auditory meatus with contrast |
| 424606007 | Removal of peripherally inserted central catheter |
| 43362002 | Fitting of hearing aid |
| 713603004 | Advance care planning |

Positive and negative results are recorded as procedures. Word recognition, the average thresholds and the PG-13-R are given in text only.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 31147-2 | RPR titer | Reagin Ab [Titer] in Serum by RPR | {titer} |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 89025-1 | Hearing threshold, right ear, 500 Hz | Hearing threshold Ear - right --500 Hz | dB |
| 89017-8 | Hearing threshold, right ear, 1000 Hz | Hearing threshold Ear - right --1000 Hz | dB |
| 89019-4 | Hearing threshold, right ear, 2000 Hz | Hearing threshold Ear - right --2000 Hz | dB |
| 89023-6 | Hearing threshold, right ear, 4000 Hz | Hearing threshold Ear - right --4000 Hz | dB |
| 89024-4 | Hearing threshold, left ear, 500 Hz | Hearing threshold Ear - left --500 Hz | dB |
| 89016-0 | Hearing threshold, left ear, 1000 Hz | Hearing threshold Ear - left --1000 Hz | dB |
| 89018-6 | Hearing threshold, left ear, 2000 Hz | Hearing threshold Ear - left --2000 Hz | dB |
| 89022-8 | Hearing threshold, left ear, 4000 Hz | Hearing threshold Ear - left --4000 Hz | dB |
| 751-8 | Neutrophils | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Hearing thresholds use category "imaging", as earlier records do. RPR titers are numbers with unit {titer}, the text range "Nonreactive" and the flag A.

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

## Family history (HL7 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| MTH | mother |
| SON | natural son |
| NCHILD | natural child |
