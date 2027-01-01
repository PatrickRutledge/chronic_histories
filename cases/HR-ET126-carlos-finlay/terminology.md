# Terminology — Carlos Finlay

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on December 31, 2026 (tx.fhir.org or RxNav), the vital-sign codes included, except the family codes FTH and MTH, which were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R47.82 | Fluency disorder in conditions classified elsewhere |
| Z86.79 | Personal history of other diseases of the circulatory system |
| R45.82 | Worries |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| R93.1 | Abnormal findings on diagnostic imaging of heart and coronary circulation |
| J02.0 | Streptococcal pharyngitis |

R47.82 stands for the lasting stammer and slow speech after childhood chorea. Z86.79 stands for past rheumatic (Sydenham) chorea, which ICD-10-CM places in the circulatory chapter.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 359817 | nicotine 2 MG Oral Lozenge |
| 834102 | penicillin V potassium 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 03 | MMR |
| 165 | HPV9 |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 84728005 | Neurological examination |
| 29303009 | Electrocardiographic procedure |
| 410161005 | Speech therapy assessment |
| 40701008 | Echocardiography |
| 122121004 | Streptococcus pyogenes antigen assay |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 713603004 | Advance care planning |

Positive and negative results are recorded as procedures. Counts of stuttered syllables and the length of the mitral jet are given in text only.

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
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | `U/L` |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | `U/L` |
| 2064-4 | Ceruloplasmin | Ceruloplasmin [Mass/volume] in Serum or Plasma | `mg/dL` |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | `u[IU]/mL` |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | `mg/dL` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | `{score}` |
| 10230-1 | Left ventricular ejection fraction | Left ventricular Ejection fraction | `%` |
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
