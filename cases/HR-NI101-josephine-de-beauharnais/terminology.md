# Terminology — Joséphine de Beauharnais

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R51.9 | Headache, unspecified |
| N95.1 | Menopausal and female climacteric states |
| K02.9 | Dental caries, unspecified |
| Z63.5 | Disruption of family by separation and divorce |
| G43.829 | Menstrual migraine, not intractable, without status migrainosus |
| R42 | Dizziness and giddiness |
| T43.216A | Underdosing of selective serotonin and norepinephrine reuptake inhibitors, initial encounter |

R51.9 stands for the headaches until their kind was known, and G43.829 for menstrual migraine. The international headache classification separates pure menstrual from menstrually-related migraine; ICD-10-CM has one code for both. R42 stands for the symptoms of the sick visit, with T43.216A for the missed capsules. Z63.5 records the divorce as a life event; no mental-health diagnosis is coded. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 313583 | 24 HR venlafaxine 37.5 MG Extended Release Oral Capsule |
| 313585 | 24 HR venlafaxine 75 MG Extended Release Oral Capsule |
| 349462 | frovatriptan 2.5 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 173307000 | Restoration of tooth |
| 171149006 | Screening for malignant neoplasm of cervix |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99396 and 90471 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode FTH (father), MTH (mother) and SIS (sister).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
