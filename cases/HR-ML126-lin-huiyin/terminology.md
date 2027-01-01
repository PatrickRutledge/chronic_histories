# Terminology — Lin Huiyin

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R82.81 | Pyuria | White cells in the urine without ordinary bacteria |
| R31.29 | Other microscopic hematuria | Blood in the urine that only the microscope shows |
| R35.0 | Frequency of micturition | Passing urine often |
| R10.A2 | Flank pain, left side | Dull pain in the left side |
| R63.6 | Underweight | Low body weight |
| Z86.11 | Personal history of tuberculosis | Lung tuberculosis in the past |
| A18.11 | Tuberculosis of kidney and ureter | Tuberculosis of the left kidney and ureter |
| N13.1 | Hydronephrosis with ureteral stricture, not elsewhere classified | Narrow left ureter with a swollen left kidney |
| Z79.2 | Long term (current) use of antibiotics | Six months of antibiotics that include rifampin |
| Z90.5 | Acquired absence of kidney | One kidney |
| T81.41XA | Infection following a procedure, superficial incisional surgical site, initial encounter | Shallow infection of the operation wound |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet | Ibuprofen 200 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 197832 | isoniazid 300 MG Oral Tablet | Isoniazid 300 mg tablet |
| 198201 | rifampin 150 MG Oral Capsule | Rifampin 150 mg capsule |
| 198181 | pyrazinamide 500 MG Oral Tablet | Pyrazinamide 500 mg tablet |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet | Ethambutol 400 mg tablet |
| 198951 | vitamin B6 25 MG Oral Tablet | Vitamin B6 (pyridoxine) 25 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 117010004 | Urine culture | Urine culture for ordinary bacteria |
| 167252002 | Urine pregnancy test | Urine pregnancy test |
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 68793005 | Serologic test | Blood sent for HIV |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | First urine of the morning on three days in a row |
| 713859006 | Computed tomography of urinary tract excretory phase with contrast | CT scan of the urinary tract with contrast |
| 241362005 | Tc99m-MAG3 renogram | Kidney function scan (MAG3 renogram); Kidney function scan repeated |
| 16830007 | Visual acuity testing | Vision before ethambutol |
| 1119522008 | Ishihara color perception test | Color vision before ethambutol (Ishihara plates); Vision and color vision after eight weeks of ethambutol |
| 176073004 | Cystoscopic insertion of ureteric stent | Look into the bladder (cystoscopy) and a soft tube (stent) placed in the left ureter |
| 171149006 | Screening for malignant neoplasm of cervix | Cervical screening sample taken (HPV test with smear) |
| 713603004 | Advance care planning | Advance care planning conversation |
| 384151000119104 | Screening mammography of bilateral breasts | Mammogram of both breasts |
| 236195008 | Cystoscopic replacement of ureteric stent | Ureter stent exchanged |
| 1017217001 | Laparoscopic total excision of left kidney | Left kidney removed through small cuts from behind |
| 1382075005 | Ultrasonography of lateral abdominal wall | Ultrasound of the left side |
| 177694006 | Incision and drainage of wound | Stitches removed over 3 cm of the wound |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

Family relationship (HL7 v3 RoleCode): FTH father.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | AST, U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | Uric acid, mg/dL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 4537-7 | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | Sedimentation rate (ESR), mm/h |
| 5821-4 | Leukocytes [#/area] in Urine sediment by Microscopy high power field | Urine white cells, /[HPF] |
| 13945-1 | Erythrocytes [#/area] in Urine sediment by Microscopy high power field | Urine red cells, /[HPF] |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Pain (0 to 10), {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |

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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma. Urine cells are counted per high-power field (UCUM /[HPF]).
