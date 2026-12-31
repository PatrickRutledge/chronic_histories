# Terminology — Frantz Fanon

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| D72.829 | Elevated white blood cell count, unspecified | Very high white cell count found on a routine blood test |
| R53.83 | Other fatigue | Tiredness for three months |
| R16.1 | Splenomegaly, not elsewhere classified | Enlarged spleen |
| M54.9 | Dorsalgia, unspecified | Back pain since vertebrae were broken in an accident |
| C92.10 | Chronic myeloid leukemia, BCR/ABL-positive, not having achieved remission | Chronic myeloid leukemia |
| Z67.A1 | Duffy null | Duffy-null blood type |
| J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | Influenza A with fever |
| D70.2 | Other drug-induced agranulocytosis | Low neutrophil count on imatinib |
| R60.0 | Localized edema | Puffy eyelids from imatinib |
| R25.2 | Cramp and spasm | Leg cramps at night from imatinib |
| E83.39 | Other disorders of phosphorus metabolism | Low blood phosphate on imatinib |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 403879 | imatinib 400 MG Oral Tablet | Imatinib 400 mg tablet |
| 312122 | oseltamivir 75 MG Oral Capsule | Oseltamivir 75 mg capsule |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine (PCV21) |
| 187 | zoster recombinant | Shingles vaccine (recombinant zoster) |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 104130000 | Peripheral blood smear examination, light microscopy | Blood film read by the pathologist |
| 47758006 | Hepatitis B surface antigen measurement | Hepatitis B blood tests |
| 171121004 | HIV screening | HIV test |
| 444157002 | Detection of BCR-ABL translocation | BCR |
| 268400002 | 12 lead ECG | Electrocardiogram |
| 49401003 | Bone marrow aspiration procedure | Bone marrow sample drawn from the back of the hip bone |
| 56241004 | Bone marrow biopsy, needle or trocar | Bone marrow core biopsy in the same session |
| 30088009 | Blood culture | Two sets of blood cultures |
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | Neutrophils, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 707-0 | Basophils/Leukocytes in Blood by Manual count | Basophils, % |
| 709-6 | Blasts/Leukocytes in Blood by Manual count | Blasts, % |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | Lactate dehydrogenase (LDH), U/L |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | Uric acid, mg/dL |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | Phosphate, mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 69380-4 | t(9;22)(q34.1;q11)(ABL1,BCR) b2a2+b3a2 fusion transcript/control transcript (International Scale) [# Ratio] in Blood or Tissue by Molecular genetics method | BCR::ABL1, International Scale, % |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | Vitamin D, ng/mL |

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

C92.10 means chronic myeloid leukemia that has not reached remission. It is kept through the last visit, because the first level below 0.1 percent still has to be confirmed.
