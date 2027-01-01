# Terminology — Heitor Villa-Lobos

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R31.0 | Gross hematuria | Blood in the urine that can be seen |
| F17.290 | Nicotine dependence, other tobacco product, uncomplicated | Dependence on nicotine from cigars |
| D49.4 | Neoplasm of unspecified behavior of bladder | Growth on the left side wall of the bladder |
| C67.2 | Malignant neoplasm of lateral wall of bladder | High-grade cancer of the bladder lining on the left side wall |
| T50.A95A | Adverse effect of other bacterial vaccines, initial encounter | Fever with shaking chills after BCG treatment of the bladder |
| R50.2 | Drug induced fever | Fever with shaking chills after BCG treatment of the bladder |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 636671 | varenicline 0.5 MG Oral Tablet | Varenicline 0.5 mg |
| 636676 | varenicline 1 MG Oral Tablet | Varenicline 1 mg |
| 197832 | isoniazid 300 MG Oral Tablet | Isoniazid 300 mg |
| 198202 | rifampin 300 MG Oral Capsule | Rifampin 600 mg (two 300 mg capsules) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet | Ethambutol 1,200 mg (three 400 mg tablets) |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet | Vitamin B6 (pyridoxine) 25 mg |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine |
| 187 | zoster recombinant | Shingles vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 127800008 | Microscopic urinalysis | Urine under the microscope |
| 117010004 | Urine culture | Urine culture |
| 713859006 | Computed tomography of urinary tract excretory phase with contrast | CT of the kidneys |
| 301301002 | Flexible cystoscopy | Camera examination of the bladder |
| 310437009 | Urine cytology | Cells in the urine |
| 386791007 | Cystoscopy and transurethral resection of neoplasm of urinary bladder | Growth removed completely through the urethra |
| 62461000052109 | Second transurethral resection of urinary bladder | Second resection at the same place |
| 399208008 | Plain X-ray of chest | Chest X-ray before BCG |
| 301879009 | Instillation of Bacillus Calmette-Guerin into urinary bladder | BCG put into the bladder once a week |
| 183452005 | Emergency hospital admission | Hospital stay of seven days for fever after BCG |
| 16830007 | Visual acuity testing | Sight and color vision |
| 713603004 | Advance care planning | Advance care planning conversation |
| 44194005 | Instillation of antineoplastic agent into urinary bladder | Gemcitabine 1 g |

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
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |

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

C67.2 is the code for cancer of the side wall of the bladder; the stage is in the text. T50.A95A with R50.2 is used for a probable BCG infection in which nothing was grown. Coding is illustrative and does not replace the coding guidelines.
