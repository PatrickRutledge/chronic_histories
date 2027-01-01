# Terminology — Nelly Sachs

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav). The two HL7 family relationship codes were copied from an existing record.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| F43.9 | Reaction to severe stress, unspecified | Fear that she is being watched and listened to in her own flat |
| G47.00 | Insomnia, unspecified | Broken sleep with nightmares |
| R44.0 | Auditory hallucinations | Voices heard at the edge of sleep |
| H91.93 | Unspecified hearing loss, bilateral | Trouble hearing in both ears |
| F43.12 | Post-traumatic stress disorder, chronic | Post-traumatic stress disorder after persecution and flight |
| H90.3 | Sensorineural hearing loss, bilateral | Hearing loss of the inner ear on both sides |
| F05 | Delirium due to known physiological condition | Acute confusion (delirium) after five nights of a nonprescription sleeping tablet |
| R33.0 | Drug induced retention of urine | Cannot pass urine |
| T45.0X5A | Adverse effect of antiallergic and antiemetic drugs, initial encounter | Harm from diphenhydramine taken at the dose on the package |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 312940 | sertraline 25 MG Oral Tablet | Sertraline 25 mg tablets |
| 312941 | sertraline 50 MG Oral Tablet | Sertraline 50 mg tablets |
| 1049630 | diphenhydramine hydrochloride 25 MG Oral Tablet | Diphenhydramine 25 mg tablets |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 187 | zoster recombinant | Shingles vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine (PCV20) |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | COVID-19 vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 252577008 | Pure tone audiometry | Hearing test with tones and with German words |
| 165172002 | Diagnostic psychiatric interview | Diagnostic interview for post-traumatic stress disorder (CAPS-5) |
| 228557008 | Cognitive and behavioral therapy | Writing therapy for trauma (written exposure therapy); Therapy for insomnia with the German-speaking psychologist |
| 43362002 | Fitting of hearing aid | Two hearing aids fitted |
| 169251004 | Ultrasonography of urinary bladder | Bladder scan |
| 410024004 | Insertion of catheter into urinary bladder | Urinary catheter in hospital for three days |
| 713603004 | Advance care planning | Conversation about her wishes for care |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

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
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 102017-1 | PC-PTSD-5 score [PC-PTSD-5] | PC-PTSD-5, {score} |
| 101698-9 | PTSD PCL-5 score [PCL-5] | PCL-5, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 72233-0 | Total score [Mini-Cog] | Mini-Cog (0 to 5), {score} |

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

Family relationships: FTH father, MTH mother (HL7 RoleCode). The 4AT and the CAPS-5 are given in the text only. T45.0X5A is used because the tablets were taken as the label directs; F05 and R33.0 name the effects.
