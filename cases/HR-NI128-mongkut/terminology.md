# Terminology — Mongkut

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| B50.0 | Plasmodium falciparum malaria with cerebral complications | Severe falciparum malaria with drowsiness and confusion |
| N17.9 | Acute kidney failure, unspecified | Acute kidney injury |
| R29.810 | Facial weakness | Old weakness of the right lower face |
| Z97.2 | Presence of dental prosthetic device (complete) (partial) | No teeth of his own |
| Z20.89 | Contact with and (suspected) exposure to other communicable diseases | Journeys to places with malaria |
| D59.2 | Drug-induced nonautoimmune hemolytic anemia | Delayed breakdown of red blood cells after artesunate |
| T37.2X5A | Adverse effect of antimalarials and drugs acting on other blood protozoa, initial encounter | Delayed breakdown of red blood cells after artesunate |
| R41.840 | Attention and concentration deficit | Slower concentration after severe malaria |
| K06.2 | Gingival and edentulous alveolar ridge lesions associated with trauma | Sore under the lower denture |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 864675 | atovaquone 250 MG / proguanil hydrochloride 100 MG Oral Tablet | Atovaquone 250 mg with proguanil 100 mg |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg |
| 2374332 | artesunate 110 MG Injection | Artesunate by vein |
| 847731 | artemether 20 MG / lumefantrine 120 MG Oral Tablet | Artemether 20 mg with lumefantrine 120 mg |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 187 | zoster recombinant | Shingles vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 12845003 | Malaria smear | Rapid malaria test in the clinic; Blood films in hospital; Blood film one week after the last tablet |
| 183452005 | Emergency hospital admission | Ambulance to hospital; Second hospital stay |
| 303653007 | CT of head | CT of the head in hospital |
| 71493000 | Transfusion of packed red blood cells | Transfusion of one unit of red cells at a hemoglobin of 6.8 g/dL |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 1963-8 | Bicarbonate [Moles/volume] in Serum or Plasma | Bicarbonate, mmol/L |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | Urea nitrogen, mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, mg/dL |
| 2524-7 | Lactate [Moles/volume] in Serum or Plasma | Lactate, mmol/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | Young red cells (reticulocytes), % |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | Lactate dehydrogenase (LDH), U/L |
| 4542-7 | Haptoglobin [Mass/volume] in Serum or Plasma | Haptoglobin, mg/dL |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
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

B50.0 (with cerebral complications) is used for drowsiness and confusion in severe falciparum malaria; B50.8 would be an alternative. D59.2 comes first and T37.2X5A second, because the medicine was given correctly: an adverse effect and not a poisoning. R29.810 names the sign on the face and leaves its cause open. Z20.89 stands for the exposure on journeys, because ICD-10-CM has no code of its own for exposure to malaria. K06.2 is used for the sore under the denture. The dose unit {tbl} is used for tablets that hold two medicines. Coding is illustrative and does not replace the coding guidelines.
