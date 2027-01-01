# Terminology — Béla Bartók

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R71.8 | Other abnormality of red blood cells | Too many red cells |
| D75.839 | Thrombocytosis, unspecified | Platelets above one million |
| D72.824 | Basophilia | High white cell count with too many basophils |
| L29.89 | Other pruritus | Itching after every warm bath |
| R20.8 | Other disturbances of skin sensation | Burning |
| R16.1 | Splenomegaly, not elsewhere classified | Enlarged spleen |
| M25.511 | Pain in right shoulder | Pain in the right shoulder that comes and goes |
| Z86.11 | Personal history of tuberculosis | Lung illness in youth |
| Z72.0 | Tobacco use | Smoking |
| D45 | Polycythemia vera | Polycythemia vera with a JAK2 V617F mutation |
| E61.1 | Iron deficiency | Low iron stores |
| R50.9 | Fever, unspecified | High fever in the fifth week of hydroxyurea |
| Z88.8 | Allergy status to other drugs, medicaments and biological substances | Hydroxyurea caused a high fever |
| Z79.69 | Long term (current) use of other immunomodulators and immunosuppressants | Long-term treatment with an interferon |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 212033 | aspirin 325 MG Oral Tablet | Aspirin 325 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet | Aspirin 81 mg enteric-coated tablet |
| 197797 | hydroxyurea 500 MG Oral Capsule | Hydroxyurea 500 mg capsule |
| 2587064 | 1 ML ropeginterferon alfa-2b-njft 0.5 MG/ML Prefilled Syringe | Ropeginterferon alfa-2b |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine PCV21 |
| 187 | zoster recombinant | Shingles vaccine (recombinant) |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 396540005 | Phlebotomy | Potassium checked again within the hour. The first tube |
| 405825005 | Molecular genetic test | Blood sent for the JAK2 V617F and BCR::ABL1 gene tests |
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 56241004 | Bone marrow biopsy, needle or trocar | Bone marrow sample from the hip bone |
| 45036003 | Ultrasonography of abdomen | Ultrasound of the belly |
| 127606004 | Therapeutic phlebotomy | Blood removal |
| 32485007 | Hospital admission | Hospital stay of four nights for fever during hydroxyurea |
| 30088009 | Blood culture | Blood cultures |
| 169069000 | CT of chest | CT scan of the chest |
| 167995008 | Sputum microscopy | Three sputum samples for tuberculosis |
| 36228007 | Ophthalmic examination and evaluation | Eye examination before the interferon |
| 386362006 | Medication administration: subcutaneous | First injection of ropeginterferon |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

Family relationship (HL7 v3 RoleCode): FTH father.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 4544-3 | Hematocrit [Volume Fraction] of Blood by Automated count | Hematocrit, % |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 704-7 | Basophils [#/volume] in Blood by Automated count | Basophils, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | Uric acid, mg/dL |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | Lactate dehydrogenase (LDH), U/L |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Shoulder pain (0 to 10), {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | Neutrophils, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma.
