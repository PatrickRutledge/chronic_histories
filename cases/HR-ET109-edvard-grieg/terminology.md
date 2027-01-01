# Terminology — Edvard Grieg

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| B90.9 | Sequelae of respiratory and unspecified tuberculosis | Left lung destroyed by tuberculosis in youth |
| M41.34 | Thoracogenic scoliosis, thoracic region | Curved chest spine |
| R06.09 | Other forms of dyspnea | Growing breathlessness on effort over six months |
| J94.1 | Fibrothorax | Thick scar around the lost left lung (fibrothorax) |
| J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | Influenza B |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | Albuterol inhaler |
| 312122 | oseltamivir 75 MG Oral Capsule | Oseltamivir 75 mg twice a day for five days |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal vaccine (PCV20) |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF | RSV vaccine (Arexvy) |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine for the new season |
| 187 | zoster recombinant | Shingles vaccine (Shingrix) |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Three morning sputum samples |
| 169069000 | CT of chest | CT of the chest |
| 23426006 | Measurement of respiratory function | Full lung function tests; Pre-flight oxygen test |
| 433236007 | Transthoracic echocardiography | Ultrasound of the heart |
| 252478000 | 6-minute walk test | Six-minute walk |
| 60554003 | Polysomnography | Sleep study in the laboratory with carbon dioxide measured all night |
| 118089005 | Influenza A and B virus antigen assay | Rapid nose swab for influenza |
| 15081005 | Pulmonary rehabilitation | Exercise program for the lungs (pulmonary rehabilitation) |
| 71711000112103 | Occult blood detected in feces by immunoassay | Stool test for hidden blood |
| 171121004 | HIV screening | HIV test |
| 413107006 | Hepatitis C screening | Hepatitis C test |
| 127783003 | Spirometry | Breathing test (spirometry) |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 1963-8 | Bicarbonate [Moles/volume] in Serum or Plasma | Bicarbonate, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 19868-9 | Forced vital capacity [Volume] Respiratory system by Spirometry | FVC (air breathed out in all), L |
| 20150-9 | FEV1 | FEV1 (air in the first second), L |
| 19926-5 | FEV1/FVC | FEV1 divided by FVC, {ratio} |
| 89085-5 | Total lung capacity measured/predicted by Plethysmograph body box | Total lung capacity, percent of expected, % |
| 98130-8 | Diffusion capacity.carbon monoxide/Predicted | Gas transfer (DLCO), percent of expected, % |
| 2744-1 | pH of Arterial blood | pH, arterial blood, [pH] |
| 2019-8 | Carbon dioxide [Partial pressure] in Arterial blood | Carbon dioxide, arterial blood, mm[Hg] |
| 2703-7 | Oxygen [Partial pressure] in Arterial blood | Oxygen, arterial blood, mm[Hg] |
| 64098-7 | Six minute walk test | Six-minute walk, m |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |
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

SNOMED CT has no code found here for the pre-flight oxygen test; the general code for a measurement of respiratory function is used. The arm span, the creatinine clearance, the blood gases during that test and the carbon dioxide values of the sleep study are given in text, not as coded observations.
