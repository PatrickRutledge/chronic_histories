# Terminology — Fanny Mendelssohn

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medication, procedure and score codes were looked up on January 1, 2027 (tx.fhir.org or RxNav); the routine laboratory and vital-sign codes were checked with the same tools.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| I61.1 | Nontraumatic intracerebral hemorrhage in hemisphere, cortical | Bleeding stroke in the left frontal lobe |
| R47.01 | Aphasia | Sudden trouble finding words |
| G81.91 | Hemiplegia, unspecified affecting right dominant side | Sudden weakness of the right side |
| I10 | Essential (primary) hypertension | High blood pressure |
| R04.0 | Epistaxis | Nosebleeds that come back |
| I69.120 | Aphasia following nontraumatic intracerebral hemorrhage | Trouble finding words after the bleed |
| I69.131 | Monoplegia of upper limb following nontraumatic intracerebral hemorrhage affecting right dominant side | Slow and weak right hand after the bleed |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 858607 | 10 ML nicardipine hydrochloride 2.5 MG/ML Injection | Nicardipine drip into a vein |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 197361 | amlodipine 5 MG Oral Tablet | Amlodipine 5 mg tablet |
| 308135 | amlodipine 10 MG Oral Tablet | Amlodipine 10 mg tablet |
| 197499 | chlorthalidone 25 MG Oral Tablet | Chlorthalidone 25 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 303653007 | CT of head | Head scan (CT); Second head scan (CT) |
| 418659001 | CT angiography of cerebral artery with contrast | Scan of the brain arteries and veins with contrast (CT) |
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 167252002 | Urine pregnancy test | Pregnancy test in urine |
| 241601008 | MRI of head | Brain scan (MRI) with contrast; Brain scan (MRI) |
| 433236007 | Transthoracic echocardiography | Heart ultrasound |
| 419364000 | Fluoroscopic angiography of cerebral artery with contrast | Catheter pictures of the brain arteries |
| 24623002 | Screening mammography | Mammogram |
| 90226004 | Cytopathology procedure, preparation of smear, genital source | Cell test of the cervix with a test for human papillomavirus |
| 171121004 | HIV screening | HIV screening |
| 413107006 | Hepatitis C screening | Hepatitis C screening |
| 713603004 | Advance care planning | Advance care planning conversation |
| 65200003 | Insertion of intrauterine contraceptive device | Copper intrauterine device placed |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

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
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 72089-6 | Total score [NIH Stroke Scale] | NIH Stroke Scale, {score} |
| 9269-2 | Glasgow coma score total | Glasgow Coma Scale, {score} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |
| 72172-0 | Total score [MoCA] | MoCA (of 30), {score} |
| 75859-9 | Modified rankin scale | Disability after stroke (modified Rankin Scale, 0 to 6), {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |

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

Scans, catheter pictures, the electrocardiogram and the screening tests are given as procedures with their result in words, not as coded observations.
