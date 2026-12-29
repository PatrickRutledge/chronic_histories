# Terminology — Pandita Ramabai

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, procedure, vaccine, medicine, hearing threshold and methylmalonic acid codes were looked up on December 28 and 29, 2026 (tx.fhir.org or RxNav). The other result codes were looked up the same day or carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| H91.93 | Unspecified hearing loss, bilateral |
| Z73.6 | Limitation of activities due to disability |
| E53.8 | Deficiency of other specified B group vitamins |
| H80.03 | Otosclerosis involving oval window, nonobliterative, bilateral |
| H90.0 | Conductive hearing loss, bilateral |
| J06.9 | Acute upper respiratory infection, unspecified |
| Z96.29 | Presence of other otological and audiological implants |
| H90.12 | Conductive hearing loss, unilateral, left ear, with unrestricted hearing on the contralateral side |

H91.93 stands for what was known at intake and is resolved at the second visit. H80.03 is used because the scan shows disease at the oval window on both sides without blockage. H90.0 is replaced by H90.12 once the right ear is within normal limits. Z73.6 records the effect of hearing loss on work and study. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 309593 | vitamin B12 1 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

RxNorm names cyanocobalamin tablets "vitamin B12"; 1 MG is 1,000 mcg.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 03 | MMR |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 165 | HPV9 |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 20521004 | Basic pure tone audiometry, air and bone |
| 252592009 | Speech audiometry |
| 91573000 | Tympanometry testing |
| 527231000119104 | CT of temporal bone without contrast |
| 43362002 | Fitting of hearing aid |
| 232190000 | Small fenestra stapedectomy |
| 713603004 | Advance care planning |
| 1148678002 | Screening for malignant neoplasm of cervix done |
| 171126009 | Tuberculosis screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

"Small fenestra stapedectomy" is the SNOMED CT name for stapedotomy; the side is in the display text. CPT 99395, 99497 and 90471 appear only as plain text in the preventive visit. The allergy entry uses SNOMED CT 716186003 (No known allergy).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 13964-2 | Methylmalonic acid | Methylmalonate [Moles/volume] in Serum or Plasma | umol/L |
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 91374-9 | Right ear 250 Hz threshold | Hearing threshold Ear - right --250 Hz | dB |
| 91375-6 | Left ear 250 Hz threshold | Hearing threshold Ear - left --250 Hz | dB |
| 89025-1 | Right ear 500 Hz threshold | Hearing threshold Ear - right --500 Hz | dB |
| 89024-4 | Left ear 500 Hz threshold | Hearing threshold Ear - left --500 Hz | dB |
| 89017-8 | Right ear 1000 Hz threshold | Hearing threshold Ear - right --1000 Hz | dB |
| 89016-0 | Left ear 1000 Hz threshold | Hearing threshold Ear - left --1000 Hz | dB |
| 89019-4 | Right ear 2000 Hz threshold | Hearing threshold Ear - right --2000 Hz | dB |
| 89018-6 | Left ear 2000 Hz threshold | Hearing threshold Ear - left --2000 Hz | dB |
| 89023-6 | Right ear 4000 Hz threshold | Hearing threshold Ear - right --4000 Hz | dB |
| 89022-8 | Left ear 4000 Hz threshold | Hearing threshold Ear - left --4000 Hz | dB |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. For hearing thresholds, 25 dB or better is taken as normal. eGFR (CKD-EPI 2021) is calculated from the record's own values. Bone conduction, speech scores, reflexes and screening results are in text. Units without a plain UCUM display follow earlier records: eGFR in mL/min/{1.73_m2}, scores in {score}, TSH in m[IU]/L.
