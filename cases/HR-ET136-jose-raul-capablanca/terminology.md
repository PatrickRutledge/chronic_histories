# Terminology — José Raúl Capablanca

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| I11.9 | Hypertensive heart disease without heart failure | High blood pressure with a thickened heart muscle |
| R51.9 | Headache, unspecified | Headache and slow thinking after about three hours of a long game |
| I1A.0 | Resistant hypertension | Resistant high blood pressure |
| H35.033 | Hypertensive retinopathy, bilateral | Early changes in the blood vessels of both retinas from high blood pressure |
| E78.00 | Pure hypercholesterolemia, unspecified | High LDL cholesterol |
| M10.071 | Idiopathic gout, right ankle and foot | Gout flare of the right big toe |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 197884 | lisinopril 40 MG Oral Tablet | Lisinopril 40 mg tablet |
| 308135 | amlodipine 10 MG Oral Tablet | Amlodipine 10 mg tablet |
| 310798 | hydrochlorothiazide 25 MG Oral Tablet | Hydrochlorothiazide 25 mg tablet |
| 197499 | chlorthalidone 25 MG Oral Tablet | Chlorthalidone 25 mg tablet |
| 313096 | spironolactone 25 MG Oral Tablet | Spironolactone 25 mg tablet |
| 198223 | spironolactone 50 MG Oral Tablet | Spironolactone 50 mg tablet |
| 197541 | colchicine 0.6 MG Oral Tablet | Colchicine 0.6 mg tablets |
| 859747 | rosuvastatin calcium 10 MG Oral Tablet | Rosuvastatin 10 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine |
| 187 | zoster recombinant | Shingles vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Electrocardiogram; Electrocardiogram on the day of a high potassium result |
| 164773008 | Sleep studies | Sleep test at home |
| 702585002 | Doppler ultrasonography of renal artery | Ultrasound of the kidney arteries |
| 816077007 | MRI of brain | MRI of the brain |
| 274798009 | Examination of retina | Eye examination with wide pupils |
| 170599006 | 24 hr blood pressure monitoring | 24-hour blood pressure recording after supervised medicines |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | Uric acid, mg/dL |
| 1763-2 | Aldosterone [Mass/volume] in Serum or Plasma | Aldosterone, seated, ng/dL |
| 2915-7 | Renin [Enzymatic activity/volume] in Plasma | Renin activity, seated, ng/mL/h |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |

## Vital signs (LOINC)

| Code | Display | Use |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

I1A.0 is listed beside the code for the kind of high blood pressure (I11.9). TSH uses the UCUM unit m[IU]/L, which the notes print as written. Coding is illustrative and does not replace the coding guidelines.
