# Terminology — Maria Malibran

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the aPTT, pain and MoCA codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other laboratory and questionnaire codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| S06.5X1A | Traumatic subdural hemorrhage with loss of consciousness of 30 minutes or less, initial encounter |
| G44.319 | Acute post-traumatic headache, not intractable |
| Z79.1 | Long term (current) use of non-steroidal anti-inflammatories (NSAID) |
| M54.2 | Cervicalgia |
| J02.0 | Streptococcal pharyngitis |
| Z31.69 | Encounter for other general counseling and advice on procreation |

S06.5X1A covers a traumatic subdural hemorrhage with a short loss of consciousness, during active treatment. The problem list keeps this one code; a claim for the later visits would use the seventh character D. The cause of the fall (V80.010A, thrown from a horse) is in the text only. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 834061 | penicillin V potassium 250 MG Oral Tablet |
| 198640 | folic acid 0.4 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 167252002 | Urine pregnancy test |
| 303653007 | CT of head |
| 816077007 | MRI of brain |
| 446705006 | Trephination of cranium and drainage of chronic hematoma from intracranial subdural space |
| 122121004 | Streptococcus pyogenes antigen assay |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99395, 90471 and 87880 appear only as plain text. The family relationship uses HL7 v3 RoleCode FTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 6301-6 | INR | INR in Platelet poor plasma by Coagulation assay | {INR} |
| 14979-9 | aPTT | aPTT in Platelet poor plasma by Coagulation assay | s |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 72514-3 | Headache (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 72172-0 | MoCA | Total score [MoCA] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Hematoma thickness, midline shift and Glasgow Coma Scale are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, INR in {INR} and scores in {score}.
