# Terminology — Fukuzawa Yukichi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included, except the family codes FTH and NBRO, which were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I69.120 | Aphasia following nontraumatic intracerebral hemorrhage |
| I69.122 | Dysarthria following nontraumatic intracerebral hemorrhage |
| I69.151 | Hemiplegia and hemiparesis following nontraumatic intracerebral hemorrhage affecting right dominant side |
| I10 | Essential (primary) hypertension |
| Z79.82 | Long term (current) use of aspirin |
| F17.291 | Nicotine dependence, other tobacco product, in remission |
| R29.818 | Other symptoms and signs involving the nervous system |
| E86.0 | Dehydration |

I69.120, I69.122 and I69.151 stand for the lasting effects of the brain bleed on language, clarity of speech and the right hand. R29.818 stands for the sudden return of these signs in the summer.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 876524 | amlodipine 5 MG / telmisartan 40 MG Oral Tablet |
| 876529 | amlodipine 5 MG / telmisartan 80 MG Oral Tablet |
| 197815 | indapamide 1.25 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 303653007 | CT of head |
| 84728005 | Neurological examination |
| 46973005 | Blood pressure taking |
| 29303009 | Electrocardiographic procedure |
| 816077007 | MRI of brain |
| 410155007 | Occupational therapy assessment |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |

Scan reports and negative tests are recorded as procedures. Counts of pictures, kanji and kana, grip and pegboard times are given in text only.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 98979-8 | eGFR | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | `mL/min/{1.73_m2}` |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | `10*3/uL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | `mg/dL` |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | `%` |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | `mg/g` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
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
