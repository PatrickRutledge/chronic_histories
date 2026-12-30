# Terminology — Harriet Martineau

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R19.00 | Intra-abdominal and pelvic swelling, mass and lump, unspecified site |
| R06.09 | Other forms of dyspnea |
| R00.2 | Palpitations |
| R35.1 | Nocturia |
| H90.3 | Sensorineural hearing loss, bilateral |
| R43.0 | Anosmia |
| D27.1 | Benign neoplasm of left ovary |
| Z90.722 | Acquired absence of ovaries, bilateral |
| H61.21 | Impacted cerumen, right ear |

R19.00 is used for the swelling until the cause was known, and D27.1 from the visit at which the tissue result was given. R06.09 is used for breathlessness on effort; the text adds that she was also breathless when lying flat. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 197805 | ibuprofen 400 MG Oral Tablet |
| 702050 | carbamide peroxide 65 MG/ML Otic Solution |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 399208008 | Plain X-ray of chest |
| 35171000087106 | 7 day ambulatory electrocardiographic monitoring |
| 429915000 | Transvaginal ultrasonography of pelvis |
| 418394000 | Ultrasonography of abdomen and pelvis |
| 433236007 | Transthoracic echocardiography |
| 699582003 | Magnetic resonance imaging of abdomen and pelvis with contrast |
| 29827000 | Excision of bilateral fallopian tubes and ovaries |
| 66363008 | Irrigation of ear |
| 252577008 | Pure tone audiometry |
| 127783003 | Spirometry |
| 43362002 | Fitting of hearing aid |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99396, 69209, 90471 and 90472 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode FTH and NBRO.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 10334-1 | CA-125 | Cancer Ag 125 [Units/volume] in Serum or Plasma | U/mL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

The levels and word scores of the hearing test, and the risk score RMI, are in the text only. TSH prints in the UCUM form m[IU]/L, which means mU/L. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
