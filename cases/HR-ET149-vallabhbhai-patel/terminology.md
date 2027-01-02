# Terminology — Vallabhbhai Patel

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| I25.118 | Atherosclerotic heart disease of native coronary artery with other forms of angina pectoris | Coronary artery disease with stable angina |
| I25.2 | Old myocardial infarction | Past heart attack |
| Z95.5 | Presence of coronary angioplasty implant and graft | Stent in a side branch of the left circumflex artery |
| I10 | Essential (primary) hypertension | High blood pressure |
| E78.00 | Pure hypercholesterolemia, unspecified | High LDL cholesterol |
| K59.04 | Chronic idiopathic constipation | Long-standing constipation with cramps before dawn |
| Z56.6 | Other physical and mental strain related to work | Heavy work load |
| Z87.891 | Personal history of nicotine dependence | Former smoker |
| K59.03 | Drug induced constipation | Severe constipation caused by ranolazine |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet | Aspirin 81 mg delayed-release tablet |
| 309362 | clopidogrel 75 MG Oral Tablet | Clopidogrel 75 mg tablet |
| 259255 | atorvastatin 80 MG Oral Tablet | Atorvastatin 80 mg tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet | Metoprolol succinate 50 mg extended-release tablet |
| 979492 | losartan potassium 50 MG Oral Tablet | Losartan 50 mg tablet |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet | Nitroglycerin 0.4 mg tablet under the tongue for chest pressure |
| 197361 | amlodipine 5 MG Oral Tablet | Amlodipine 5 mg tablet |
| 349556 | ezetimibe 10 MG Oral Tablet | Ezetimibe 10 mg tablet |
| 616749 | 12 HR ranolazine 500 MG Extended Release Oral Tablet | Ranolazine 500 mg extended-release tablet |
| 198509 | bisacodyl 10 MG Rectal Suppository | Bisacodyl 10 mg suppository |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution | Polyethylene glycol 3350 |
| 317110 | 24 HR isosorbide mononitrate 30 MG Extended Release Oral Tablet | Isosorbide mononitrate 30 mg extended-release tablet |
| 979480 | losartan potassium 100 MG Oral Tablet | Losartan 100 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine PCV21 |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | RSV vaccine |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | COVID-19 vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 268400002 | 12 lead ECG | ECG at rest; ECG in the clinic and again in hospital |
| 241439007 | PET heart study | Stress PET scan of the heart |
| 433236007 | Transthoracic echocardiography | Heart ultrasound |
| 313395003 | Cardiac rehabilitation | Cardiac rehabilitation |
| 432370003 | Computed tomography of abdomen and pelvis with contrast | CT scan of the belly with contrast |
| 413153004 | Blood pressure recorded by patient at home | Home blood pressure device checked side by side with the clinic's device |
| 68793005 | Serologic test | Blood tests for hepatitis B |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR (CKD-EPI 2021), mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol (calculated), mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma | Lipoprotein(a), nmol/L |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | NT-proBNP, pg/mL |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 88474-2 | Overall summary score [SAQ] | Seattle Angina Questionnaire-7 summary (0 to 100, higher is better), {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 10230-1 | Left ventricular Ejection fraction | Ejection fraction on heart ultrasound, % |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 2524-7 | Lactate [Moles/volume] in Serum or Plasma | Lactate, mmol/L |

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

I25.118 is used for stable angina, because the classification files it under "other forms" of angina. K59.03 is the bowel trouble caused by ranolazine; K59.04 is the long-standing one. The serologic test code covers the hepatitis B and C tests together. Troponin, six-minute walk, arm circumference and home blood pressure averages are given in text, not as coded observations.
