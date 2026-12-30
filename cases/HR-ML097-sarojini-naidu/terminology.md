# Terminology — Sarojini Naidu

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I49.3 | Ventricular premature depolarization |
| R06.09 | Other forms of dyspnea |
| R93.1 | Abnormal findings on diagnostic imaging of heart and coronary circulation |
| A08.4 | Viral intestinal infection, unspecified |
| E87.6 | Hypokalemia |
| R73.03 | Prediabetes |
| Z71.84 | Encounter for health counseling related to travel |

I49.3 does not say where the extra beats come from; the record gives the right ventricular outflow tract in the text. R93.1 is used for the slightly low ejection fraction, because no heart muscle disease or heart failure was diagnosed. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet |
| 864675 | atovaquone 250 MG / proguanil hydrochloride 100 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 52 | Hep A, adult |
| 101 | typhoid, ViCPs |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 35171000087106 | 7 day ambulatory electrocardiographic monitoring |
| 46136006 | Electrocardiogram with exercise test |
| 433236007 | Transthoracic echocardiography |
| 736793003 | MRI of heart with contrast |
| 167252002 | Urine pregnancy test |
| 18286008 | Catheter ablation of tissue of heart |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

SNOMED CT also has narrower wordings for some of these procedures that our searches did not find. CPT 99396, 90471, 90472 and 93000 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode MTH and FTH, as in earlier records.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 10230-1 | Ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

The burden of extra beats (percent of all heartbeats) is in the text only: the LOINC codes found count beats or give a rate. TSH prints in the UCUM form m[IU]/L, which means mU/L. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
