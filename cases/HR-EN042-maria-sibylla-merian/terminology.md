# Terminology — Maria Sibylla Merian

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R50.9 | Fever, unspecified | Fever with chills for five days |
| Z20.89 | Contact with and (suspected) exposure to other communicable diseases | Exposure to malaria |
| D69.6 | Thrombocytopenia, unspecified | Low platelet count |
| B51.9 | Plasmodium vivax malaria without complication | Vivax malaria without complications |
| D75.A | Glucose-6-phosphate dehydrogenase (G6PD) deficiency without anemia | G6PD deficiency |
| T37.2X1A | Poisoning by antimalarials and drugs acting on other blood protozoa, accidental (unintentional), initial encounter | Breakdown of red blood cells after primaquine was taken daily instead of weekly |
| D59.2 | Drug-induced nonautoimmune hemolytic anemia | Breakdown of red blood cells after primaquine was taken daily instead of weekly |
| A69.20 | Lyme disease, unspecified | Early Lyme disease with a spreading round rash behind the right knee |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg |
| 847731 | artemether 20 MG / lumefantrine 120 MG Oral Tablet | Artemether 20 mg with lumefantrine 120 mg |
| 904170 | primaquine phosphate 26.3 MG Oral Tablet | Primaquine |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet | Doxycycline 100 mg twice a day for ten days |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 187 | zoster recombinant | Shingles vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 12845003 | Malaria smear | First blood films and rapid test for malaria; Second blood films; Daily blood films in hospital; Blood films one week after the first visit; Blood films one week after the last weekly primaquine dose; Blood films and rapid test for malaria at the sick visit; Second and third sets of blood films |
| 183452005 | Emergency hospital admission | Admission to hospital for repeated malaria films and close observation |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | Young red cells (reticulocytes), % |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | Lactate dehydrogenase (LDH), U/L |
| 32546-4 | Glucose-6-Phosphate dehydrogenase [Enzymatic activity/mass] in Red Blood Cells | G6PD enzyme, U/g{Hb} |
| 4542-7 | Haptoglobin [Mass/volume] in Serum or Plasma | Haptoglobin, mg/dL |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

T37.2X1A (poisoning, accidental) is listed before D59.2 because the medicine was taken more often than prescribed through a dispensing error; an adverse effect code would mean a correctly taken medicine. D75.A names the lifelong enzyme deficiency. It is worded 'without anemia', and while the anemia lasted a coder might choose D55.0 instead; the two describe different things here, a trait and an event. Z20.89 stands for the exposure and the year of watching, because ICD-10-CM has no code of its own for exposure to malaria. The dose unit {tbl} is used for the artemether and lumefantrine tablets, which hold two medicines. Primaquine doses are given in mg of base: a 26.3 mg tablet of primaquine phosphate holds 15 mg. Coding is illustrative and does not replace the coding guidelines.
