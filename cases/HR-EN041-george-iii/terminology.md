# Terminology — George III

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| F31.73 | Bipolar disorder, in partial remission, most recent episode manic | Bipolar I disorder |
| R10.11 | Right upper quadrant pain | Attacks of pain under the right ribs after evening meals |
| R63.5 | Abnormal weight gain | Weight gain on risperidone |
| K80.20 | Calculus of gallbladder without cholecystitis without obstruction | Gallstones without inflammation |
| K80.71 | Calculus of gallbladder and bile duct without cholecystitis with obstruction | Stone blocking the bile duct |
| G25.71 | Drug induced akathisia | Inner restlessness from risperidone |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 312832 | risperidone 3 MG Oral Tablet | Risperidone 3 mg tablet |
| 197889 | lithium carbonate 300 MG Oral Capsule | Lithium carbonate 300 mg capsules |
| 312831 | risperidone 2 MG Oral Tablet | Risperidone 2 mg tablet |
| 312830 | risperidone 1 MG Oral Tablet | Risperidone 1 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine PCV21 |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine for the season |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 45036003 | Ultrasonography of abdomen | Ultrasound of the abdomen |
| 1144372002 | Endoscopic retrograde cholangiopancreatography electrosurgical balloon catheter for stone retrieval | Endoscopic treatment of the bile duct in hospital |
| 45595009 | Laparoscopic cholecystectomy | Keyhole removal of the gallbladder in hospital |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 171121004 | HIV screening | HIV test |
| 713603004 | Advance care planning | Conversation about his wishes for care |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy. Family relationships (HL7 v3 RoleCode): PGRFTH paternal grandfather; FTH father.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | Alkaline phosphatase, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 14334-7 | Lithium [Moles/volume] in Serum or Plasma | Lithium, 12 hours after a dose, mmol/L |
| 3040-3 | Lipase [Enzymatic activity/volume] in Serum or Plasma | Lipase, U/L |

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

Lithium is recorded in mmol/L with LOINC 14334-7. The two lithium entries carry the same code: the first ends at the sick visit, the second begins after the operation. The ERCP code names stone retrieval with a balloon catheter, the nearest active concept found for removing a stone from the duct. The QTc interval is in the text of the electrocardiogram.
