# Terminology — Shirley Jackson

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The codes for diagnoses, results, procedures, vaccines and medicines were looked up on January 1, 2027 (tx.fhir.org or RxNav). The vital-sign codes were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| F40.01 | Agoraphobia with panic disorder |
| Z79.899 | Other long term (current) drug therapy |
| J45.40 | Moderate persistent asthma, uncomplicated |
| R19.7 | Diarrhea, unspecified |
| Z72.89 | Other problems related to lifestyle |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension |
| E66.811 | Obesity, class 1 |
| E78.5 | Hyperlipidemia, unspecified |
| K58.0 | Irritable bowel syndrome with diarrhea |
| J45.41 | Moderate persistent asthma with (acute) exacerbation |

Z79.899 stands for daily clonazepam taken as prescribed. Z72.89 stands for wine together with a sedative.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197527 | clonazepam 0.5 MG Oral Tablet |
| 803353 | phentermine hydrochloride 37.5 MG Oral Tablet |
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 351249 | escitalopram 5 MG Oral Tablet |
| 1246288 | 120 ACTUAT budesonide 0.08 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 349332 | escitalopram 10 MG Oral Tablet |
| 349194 | clonazepam 0.125 MG Disintegrating Oral Tablet |
| 351250 | escitalopram 20 MG Oral Tablet |
| 978010 | loperamide hydrochloride 2 MG Oral Tablet |
| 198148 | prednisone 50 MG Oral Tablet |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 29893006 | Peak expiratory flow measurement |
| 127783003 | Spirometry |
| 73761001 | Colonoscopy |
| 24623002 | Screening mammography |
| 713603004 | Advance care planning |

Peak flow and spirometry values are given in text. The negative celiac test is given in text only.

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
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | `m[IU]/L` |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | `mg/dL` |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | `mg/dL` |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | `mg/dL` |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | `%` |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | `{score}` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | `{score}` |
| 38445-3 | Fecal calprotectin | Calprotectin [Mass/mass] in Stool | `ug/g` |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | `{score}` |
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
