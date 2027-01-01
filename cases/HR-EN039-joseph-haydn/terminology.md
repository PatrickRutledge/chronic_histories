# Terminology — Joseph Haydn

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| J33.0 | Polyp of nasal cavity | Polyps in both sides of the nose that block his breathing |
| R43.0 | Anosmia | No sense of smell for about four years before the first visit |
| J32.4 | Chronic pansinusitis | Chronic inflammation of all the nasal sinuses |
| R04.0 | Epistaxis | Nosebleeds from a scrape on the right side of the nasal septum |
| D72.19 | Other eosinophilia | Raised blood eosinophils on dupilumab |
| R43.8 | Other disturbances of smell and taste | Reduced sense of smell |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 1542919 | sodium bicarbonate 700 MG / sodium chloride 2300 MG Powder for Nasal Solution | Salt-water rinse |
| 1797865 | mometasone furoate 0.05 MG/ACTUAT Metered Dose Nasal Spray | Mometasone 50 mcg nasal spray |
| 1000990 | oxymetazoline hydrochloride 0.5 MG/ML Nasal Spray | Oxymetazoline 0.05% nasal spray |
| 2375327 | 2 ML dupilumab 150 MG/ML Auto-Injector | Dupilumab 300 mg pen |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine (PCV20) |
| 187 | zoster recombinant | Shingles vaccine (recombinant) |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 1209099008 | Endoscopy of nose and nasal sinuses | Endoscopy of the nose; Endoscopy of the nose after the nosebleeds |
| 241526005 | CT of paranasal sinuses | CT of the sinuses without contrast |
| 840548001 | Assessment using University of Pennsylvania Smell Identification Test | Smell test with 40 scents (UPSIT) |
| 439302009 | Control of anterior epistaxis | Pressure on the soft part of the nose for 10 minutes |
| 127783003 | Spirometry | Breathing test (spirometry) before and after a bronchodilator |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 171121004 | HIV screening | HIV antigen and antibody test |
| 713603004 | Advance care planning | Advance care planning conversation |
| 73761001 | Colonoscopy | Screening colonoscopy |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | Eosinophil count, 10*3/uL |
| 19113-0 | IgE [Units/volume] in Serum or Plasma | Total IgE, [IU]/mL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, fasting, mg/dL |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |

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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24331-1 Lipid 1996 panel - Serum or Plasma.

SNOT-22, nasal polyp score, Lund-Mackay score and UPSIT have no LOINC code that we could find. They are given in the text or as procedures.
