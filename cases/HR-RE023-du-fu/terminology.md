# Terminology — Du Fu

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure and result codes were looked up on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| J47.9 | Bronchiectasis, uncomplicated | Bronchiectasis of the middle lobe |
| H91.92 | Unspecified hearing loss, left ear | Hearing loss in the left ear for about eighteen months |
| M75.01 | Adhesive capsulitis of right shoulder | Frozen right shoulder for seven months |
| H53.8 | Other visual disturbances | Blurred sight |
| Z59.819 | Housing instability, housed unspecified | No home of his own |
| Z59.41 | Food insecurity | Skips meals in the last week of most months to save money |
| H90.A22 | Sensorineural hearing loss, unilateral, left ear, with restricted hearing on the contralateral side | Deafness of the left ear from the inner ear or its nerve |
| H25.13 | Age-related nuclear cataract, bilateral | Early cataract in both eyes |
| J47.1 | Bronchiectasis with (acute) exacerbation | Flare of bronchiectasis with fever; Second flare of bronchiectasis |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 895999 | 120 ACTUAT fluticasone propionate 0.11 MG/ACTUAT Metered Dose Inhaler | Fluticasone 110 micrograms per puff inhaler |
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | Albuterol 90 micrograms per puff inhaler |
| 308191 | amoxicillin 500 MG Oral Capsule | Amoxicillin 500 mg oral capsule |
| 2721885 | brensocatib 10 MG Oral Tablet | Brensocatib 10 mg oral tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal vaccine (PCV20) |
| 187 | zoster recombinant | Shingles vaccine |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | RSV vaccine (Abrysvo) |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 241541005 | High resolution CT of lungs | CT of the chest at another hospital |
| 710311002 | HIV-1/HIV-2 antigen/antibody combination immunoassay | HIV antigen and antibody test |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method | Microscopy for acid-fast bacteria on three sputum samples |
| 35140007 | Interferon gamma assay | Blood test for tuberculosis infection (interferon gamma release assay) |
| 104173009 | Microbial culture of sputum | Ordinary sputum culture; Sputum culture before the first amoxicillin capsule; Sputum culture from the second flare |
| 127783003 | Spirometry | Spirometry |
| 229294007 | Active cycle of breathing technique | Teaching by the respiratory physical therapist |
| 36228007 | Ophthalmic examination and evaluation | Eye examination |
| 104184002 | Sputum culture for mycobacterium | Final cultures of the three sputum samples after eight weeks |
| 20521004 | Basic pure tone audiometry, air and bone | Hearing test; Hearing test of the right ear |
| 411301000119105 | MRI of brain and internal auditory canal without contrast | MRI of the brain and both ear canals without contrast |
| 713603004 | Advance care planning | Advance care planning conversation |
| 43362002 | Fitting of hearing aid | Hearing aid pair fitted |
| 399208008 | Plain X-ray of chest | Chest X-ray |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | Eosinophils, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/L |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR (CKD-EPI 2021), mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | Albumin, g/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | HbA1c, % |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 20150-9 | FEV1 | FEV1, L |
| 20152-5 | FEV1 measured/predicted | FEV1, percent of predicted, % |
| 19113-0 | IgE [Units/volume] in Serum or Plasma | Total IgE, [IU]/mL |
| 2465-3 | IgG [Mass/volume] in Serum or Plasma | IgG, mg/dL |
| 2458-8 | IgA [Mass/volume] in Serum or Plasma | IgA, mg/dL |
| 2472-9 | IgM [Mass/volume] in Serum or Plasma | IgM, mg/dL |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | Alpha-1 antitrypsin, mg/dL |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24323-8 Comprehensive metabolic 2000 panel - Serum or Plasma; 24325-3 Hepatic function 2000 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

J47.9 is the lasting diagnosis; J47.1 is used only for the two flares, which have their own dates. H90.A22 names the left ear as the worse one and the right ear as also reduced. H53.8 and H91.92 are the complaints before the tests. The albuterol code is the generic clinical drug in RxNorm; its name carries the number of a marketed product. The scan code for the hearing nerve covers the brain and both ear canals. CPT 99396 and 71046 appear only as plain text.
