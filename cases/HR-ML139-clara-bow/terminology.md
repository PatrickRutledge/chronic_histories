# Terminology — Clara Bow

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included, except the family codes MTH and NSIS, which were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| F51.01 | Primary insomnia |
| Z79.899 | Other long term (current) drug therapy |
| Z76.89 | Persons encountering health services in other specified circumstances |
| R10.84 | Generalized abdominal pain |
| R63.5 | Abnormal weight gain |
| R73.03 | Prediabetes |
| N10 | Acute pyelonephritis |
| F13.930 | Sedative, hypnotic or anxiolytic use, unspecified with withdrawal, uncomplicated |

F51.01 stands for chronic insomnia disorder. Z76.89 stands for the review of an unconfirmed diagnosis; F20.9 is not used. Z79.899 stands for long use of lorazepam as prescribed.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197902 | lorazepam 2 MG Oral Tablet |
| 616487 | quetiapine 50 MG Oral Tablet |
| 312744 | quetiapine 25 MG Oral Tablet |
| 311376 | lorazepam 2 MG/ML Oral Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1665021 | ceftriaxone 1000 MG Injection |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |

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
| 167252002 | Urine pregnancy test |
| 10197000 | Psychiatric interview and evaluation |
| 868185009 | Cognitive behavioral therapy for insomnia |
| 183452005 | Emergency hospital admission |
| 117010004 | Urine culture |
| 1345060009 | Ultrasonography of kidney, ureter and urinary bladder |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |
| 24623002 | Screening mammography |
| 104435004 | Screening for occult blood in feces |

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | `10*3/uL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 98979-8 | eGFR | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | `mL/min/{1.73_m2}` |
| 1742-6 | ALT (liver) | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | `U/L` |
| 3016-3 | TSH (thyroid) | Thyrotropin [Units/volume] in Serum or Plasma | `u[IU]/mL` |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | `ng/mL` |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | `mg/dL` |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | `%` |
| 1558-6 | Fasting glucose | Fasting glucose [Mass/volume] in Serum or Plasma | `mg/dL` |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | `mg/dL` |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | `mg/dL` |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | `mg/dL` |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | `mg/dL` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | `{score}` |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | `{score}` |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | `{score}` |
| 8302-2 | Body height | Body height | `cm` |
| 29463-7 | Body weight | Body weight | `kg` |
| 39156-5 | Body mass index (BMI) [Ratio] | Body mass index (BMI) [Ratio] | `kg/m2` |
| 8480-6 | Systolic blood pressure | Systolic blood pressure | `mm[Hg]` |
| 8462-4 | Diastolic blood pressure | Diastolic blood pressure | `mm[Hg]` |
| 8867-4 | Heart rate | Heart rate | `/min` |
| 9279-1 | Respiratory rate | Respiratory rate | `/min` |
| 8310-5 | Body temperature | Body temperature | `Cel` |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | Oxygen saturation in Arterial blood by Pulse oximetry | `%` |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
