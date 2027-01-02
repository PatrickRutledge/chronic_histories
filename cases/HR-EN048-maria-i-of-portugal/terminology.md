# Terminology — Maria I of Portugal

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| F32.3 | Major depressive disorder, single episode, severe with psychotic features | Severe depressive episode with beliefs of guilt that no reassurance moves |
| R63.4 | Abnormal weight loss | Weight loss of 9 kg in the five months before the first visit |
| Z63.4 | Disappearance and death of family member | Grief |
| R41.3 | Other amnesia | Gaps in memory after electroconvulsive therapy |
| N30.00 | Acute cystitis without hematuria | Bladder infection without fever or flank pain |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 312941 | sertraline 50 MG Oral Tablet | Sertraline 50 mg tablet |
| 312938 | sertraline 100 MG Oral Tablet | Sertraline 100 mg tablet |
| 312078 | olanzapine 5 MG Oral Tablet | Olanzapine 5 mg tablet |
| 314154 | olanzapine 10 MG Oral Tablet | Olanzapine 10 mg tablet |
| 1648755 | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule | Nitrofurantoin (monohydrate and macrocrystals) 100 mg capsule |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine for the season |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine PCV21 |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 23835007 | Electroconvulsive therapy | Electroconvulsive therapy in hospital |
| 27171005 | Urinalysis | Urine dipstick |
| 117010004 | Urine culture | Urine culture |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 171121004 | HIV screening | HIV test |
| 713603004 | Advance care planning | Conversation about her wishes for care if the illness comes back |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy. Family relationships (HL7 v3 RoleCode): FTH father; MTH mother; NSIS natural sister; MGRFTH maternal grandfather; MUNCLE maternal uncle.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | Urea nitrogen, mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | Phosphate, mg/dL |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | Magnesium, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |

## Vital signs (LOINC)

| Code | Display | Unit |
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

The sertraline 50 mg tablet appears twice: one tablet at the start, and three tablets for the lasting dose of 150 mg. TSH keeps the unit m[IU]/L, which the notes print as written. The RxNorm name of nitrofurantoin gives the two forms in one 100 mg capsule (25 mg and 75 mg).
