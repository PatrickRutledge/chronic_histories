# Terminology — Enid Blyton

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R41.3 | Other amnesia | Loss of memory for recent things over about eighteen months |
| R41.844 | Frontal lobe and executive function deficit | Trouble planning and keeping a story in order |
| K30 | Functional dyspepsia | Indigestion for years |
| F03.A0 | Unspecified dementia, mild, without behavioral disturbance, psychotic disturbance, mood disturbance, and anxiety | Mild dementia |
| E53.8 | Deficiency of other specified B group vitamins | Vitamin B12 deficiency (B12 186 pg/mL |
| R55 | Syncope and collapse | Fainted on the golf course |
| R00.1 | Bradycardia, unspecified | Very slow pulse |
| T44.0X1A | Poisoning by anticholinesterase agents, accidental (unintentional), initial encounter | Too much donepezil by mistake |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 402014 | omeprazole 20 MG Delayed Release Oral Tablet | Omeprazole 20 mg delayed-release tablet |
| 308907 | calcium carbonate 500 MG Chewable Tablet | Calcium carbonate 500 mg chewable tablet |
| 309593 | vitamin B12 1 MG Oral Tablet | Vitamin B12 1 mg (1,000 mcg) tablet |
| 997229 | donepezil hydrochloride 5 MG Oral Tablet | Donepezil 5 mg tablet |
| 997223 | donepezil hydrochloride 10 MG Oral Tablet | Donepezil 10 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 187 | zoster recombinant | Shingles vaccine (recombinant) |
| 115 | Tdap | Tdap vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine PCV21 |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 816077007 | MRI of brain | MRI of the brain |
| 29303009 | Electrocardiographic procedure | ECG before donepezil; ECG at the sick visit; ECG one week after the last donepezil tablet |
| 28520004 | Venipuncture for blood test | Blood drawn for the plasma p-tau217 to beta-amyloid 1-42 ratio. Result two weeks later |
| 307808008 | Neuropsychological testing | Neuropsychological testing |
| 310859004 | Driving assessment | Driving assessment with an examiner |
| 183452005 | Emergency hospital admission | Emergency hospital stay of two nights for fainting with a slow pulse |
| 46825001 | Electrocardiographic monitoring | Heart rhythm watched without a break for two days |
| 40701008 | Echocardiography | Ultrasound of the heart |
| 430193006 | Medication reconciliation | Every bottle in the house brought in and checked against the list |
| 713603004 | Advance care planning | Advance care planning conversation |
| 24623002 | Screening mammography | Screening mammogram |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

Family relationship (HL7 v3 RoleCode): FTH father.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | Red cell size (MCV), fL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1558-6 | Fasting glucose [Mass/volume] in Serum or Plasma | Fasting glucose, mg/dL |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 4537-7 | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | Sedimentation rate (ESR), mm/h |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 72172-0 | Total score [MoCA] | MoCA, {score} |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 72106-8 | Total score [MMSE] | MMSE, {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 13964-2 | Methylmalonate [Moles/volume] in Serum or Plasma | Methylmalonic acid, umol/L |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |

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
