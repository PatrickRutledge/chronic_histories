# Terminology — Ogino Ginko

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure and encounter codes and the main LOINC codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The vital-sign and panel codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R10.23 | Pelvic and perineal pain bilateral |
| Z91.49 | Other personal history of psychological trauma, not elsewhere classified |
| N70.11 | Chronic salpingitis |
| M79.18 | Myalgia, other site |
| N30.00 | Acute cystitis without hematuria |

All five are synthetic modern diagnoses (S). N70.11 covers hydrosalpinx and has no code for the side.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197805 | ibuprofen 400 MG Oral Tablet |
| 596930 | duloxetine 30 MG Delayed Release Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 596934 | duloxetine 60 MG Delayed Release Oral Capsule |
| 1648755 | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 301874004 | Taking vaginal swab |
| 171121004 | HIV screening |
| 27171005 | Urinalysis |
| 167252002 | Urine pregnancy test |
| 426491001 | Transvaginal ultrasound examination of female genital tract |
| 83607001 | Gynecologic examination |
| 117010004 | Urine culture |
| 700152009 | Human papilloma virus screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT codes appear only as billing text in the notes.

## Observations (LOINC)

| Code | Label | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 91148-7 | PEG pain score (0 to 10, lower is better) | Pain intensity, Enjoyment of life, General activity scale [PEG] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
