# Terminology — Puyi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R31.0 | Gross hematuria | Blood in the urine |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated | Cigarette smoking |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | Raised blood pressure at the first visit |
| H52.13 | Myopia, bilateral | Severe short sight of both eyes |
| N28.89 | Other specified disorders of kidney and ureter | Solid mass of 3.2 cm in the lower part of the left kidney |
| I10 | Essential (primary) hypertension | High blood pressure |
| C64.2 | Malignant neoplasm of left kidney, except renal pelvis | Clear cell cancer of the left kidney |
| N99.820 | Postprocedural hemorrhage of a genitourinary system organ or structure following a genitourinary system procedure | Bleeding from the left kidney two weeks after part of it was removed |
| D62 | Acute posthemorrhagic anemia | Anemia after blood loss |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 636671 | varenicline 0.5 MG Oral Tablet | Varenicline 0.5 mg tablet |
| 636676 | varenicline 1 MG Oral Tablet | Varenicline 1 mg tablet |
| 197361 | amlodipine 5 MG Oral Tablet | Amlodipine 5 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine (PCV20) |
| 187 | zoster recombinant | Shingles vaccine (recombinant) |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 115 | Tdap | Tetanus |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 117010004 | Urine culture | Urine culture from the first visit |
| 440494008 | CT of urinary tract with contrast | CT of the urinary tract with contrast |
| 75385009 | CT of thorax with contrast | CT of the chest at the same session |
| 142505009 | Cystoscopy | Cystoscopy |
| 268400002 | 12 lead ECG | 12-lead ECG |
| 708929007 | Robot assisted laparoscopic partial nephrectomy | Removal of the tumor with a rim of the left kidney by robot-assisted keyhole surgery |
| 441325006 | Percutaneous transluminal embolization of branch of renal artery using fluoroscopic guidance with contrast | Through a thin tube in the groin |
| 713603004 | Advance care planning | Advance care planning conversation |
| 171122006 | Hepatitis B screening | Hepatitis B screening |
| 413107006 | Hepatitis C screening | Hepatitis C antibody screening |
| 171121004 | HIV screening | HIV antigen and antibody screening |
| 171126009 | Tuberculosis screening | Tuberculosis blood test (interferon-gamma release assay) |
| 275978004 | Screening for malignant neoplasm of colon | Fecal immunochemical test for bowel cancer |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 13945-1 | Erythrocytes [#/area] in Urine sediment by Microscopy high power field | Red cells in the urine, /[HPF] |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | Alkaline phosphatase, U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma.

The Myopia code is for both eyes. N99.820 is read with the problem text, which names the operation.
