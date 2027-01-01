# Terminology — Emperor Meiji

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| E11.65 | Type 2 diabetes mellitus with hyperglycemia | Type 2 diabetes |
| R80.9 | Proteinuria, unspecified | Much albumin in the urine and a low filtration rate at the first visit |
| R94.4 | Abnormal results of kidney function studies | Much albumin in the urine and a low filtration rate at the first visit; Fall in kidney function and raised potassium (5.4 mmol/L) after four days of ibuprofen in a cold remedy |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | Raised blood pressure at the first visit |
| E78.2 | Mixed hyperlipidemia | High LDL cholesterol and triglycerides |
| R35.1 | Nocturia | Up three times a night to pass water |
| Z72.89 | Other problems related to lifestyle | Drinking above the low-risk limit at the first visit: about 18 drinks a week |
| E11.22 | Type 2 diabetes mellitus with diabetic chronic kidney disease | Diabetic kidney disease |
| N18.32 | Chronic kidney disease, stage 3b | Diabetic kidney disease |
| I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease | High blood pressure with chronic kidney disease |
| E11.3393 | Type 2 diabetes mellitus with moderate nonproliferative diabetic retinopathy without macular edema, bilateral | Moderate diabetic retinopathy of both eyes |
| J00 | Acute nasopharyngitis [common cold] | Common cold |
| E87.5 | Hyperkalemia | Fall in kidney function and raised potassium (5.4 mmol/L) after four days of ibuprofen in a cold remedy |
| T39.315A | Adverse effect of propionic acid derivatives, initial encounter | Fall in kidney function and raised potassium (5.4 mmol/L) after four days of ibuprofen in a cold remedy |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 979492 | losartan potassium 50 MG Oral Tablet | Losartan 50 mg tablet |
| 979480 | losartan potassium 100 MG Oral Tablet | Losartan 100 mg tablet |
| 1545658 | empagliflozin 10 MG Oral Tablet | Empagliflozin 10 mg tablet |
| 617311 | atorvastatin 40 MG Oral Tablet | Atorvastatin 40 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 2619152 | 0.25 MG, 0.5 MG Dose 3 ML semaglutide 0.68 MG/ML Pen Injector | Semaglutide 0.25 mg; Semaglutide 0.5 mg |
| 2398841 | 3 ML semaglutide 1.34 MG/ML Pen Injector | Semaglutide 1 mg |
| 2562816 | finerenone 10 MG Oral Tablet | Finerenone 10 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine (PCV20) |
| 189 | HepB-CpG | Hepatitis B vaccine (Heplisav-B) |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | RSV vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 401191002 | Diabetic foot examination | Foot examination: skin whole |
| 722161008 | Diabetic retinal eye exam | Dilated eye examination: small bleeding points in all quarters of both retinas; Dilated eye examination twelve weeks after semaglutide was started: both retinas unchanged |
| 700070005 | Optical coherence tomography of retina | Scan of both maculas: no swelling |
| 1334074007 | Ultrasonography of bilateral kidneys and bladder | Ultrasound of both kidneys and the bladder: right 11.1 cm |
| 127800008 | Microscopic urinalysis | Urine under the microscope |
| 713603004 | Advance care planning | Advance care planning conversation |
| 104435004 | Screening for occult blood in feces | Stool test for hidden blood (immunochemical): negative |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | Bicarbonate, mmol/L |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | Urea nitrogen, mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, fasting, mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | Phosphate, mg/dL |
| 2731-8 | Parathyrin.intact [Mass/volume] in Serum or Plasma | Parathyroid hormone, intact, pg/mL |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

E11.22 is read with N18.32, which gives the stage of the kidney disease, and I12.9 stands for the high blood pressure with it. T39.315A names ibuprofen (a propionic acid derivative) as the cause of the changed blood values.
