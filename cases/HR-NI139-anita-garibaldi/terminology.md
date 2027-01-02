# Terminology — Anita Garibaldi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 2, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| O98.611 | Protozoal diseases complicating pregnancy, first trimester | Falciparum malaria in pregnancy |
| B50.9 | Plasmodium falciparum malaria, unspecified | Falciparum malaria in pregnancy |
| O09.891 | Supervision of other high risk pregnancies, first trimester | Fifth pregnancy |
| O99.011 | Anemia complicating pregnancy, first trimester | Anemia in pregnancy |
| D69.6 | Thrombocytopenia, unspecified | Low platelet count |
| D50.9 | Iron deficiency anemia, unspecified | Iron deficiency |
| O9A.212 | Injury, poisoning and certain other consequences of external causes complicating pregnancy, second trimester | Fall from a horse at 20 weeks of pregnancy |
| S70.02XA | Contusion of left hip, initial encounter | Fall from a horse at 20 weeks of pregnancy |
| V80.010A | Animal-rider injured by fall from or being thrown from horse in noncollision accident, initial encounter | Fall from a horse at 20 weeks of pregnancy |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 847731 | artemether 20 MG / lumefantrine 120 MG Oral Tablet | Artemether 20 mg with lumefantrine 120 mg |
| 2374332 | artesunate 110 MG Injection | Artesunate into a vein |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg |
| 198640 | folic acid 0.4 MG Oral Tablet | Folic acid 0.4 mg |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Ferrous sulfate 325 mg (65 mg of iron) |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | COVID-19 vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 12845003 | Malaria smear | Rapid test and blood films for malaria; Daily blood films in hospital; Blood film the day after the last tablets; Blood film at four weeks; Blood film on the day of the fall; Blood film at eight weeks; Blood film at eleven weeks |
| 183452005 | Emergency hospital admission | Admission to hospital |
| 268445003 | Ultrasound scan - obstetric | Ultrasound in hospital; Ultrasound in the emergency room after the fall |
| 271442007 | Fetal anatomy study | Ultrasound of the baby's body at 20 weeks and 5 days |
| 713603004 | Advance care planning | Advance care planning conversation |
| 241493005 | Ultrasound scan for fetal growth | Growth scan at 24 weeks and 5 days |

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
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, random, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | Young red cells (reticulocytes), % |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | LDH, U/L |
| 4542-7 | Haptoglobin [Mass/volume] in Serum or Plasma | Haptoglobin, mg/dL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 1504-0 | Glucose [Mass/volume] in Serum or Plasma --1 hour post 50 g glucose PO | Glucose one hour after a 50 g sugar drink, mg/dL |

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

O98.611 and O99.011 name the first trimester, because the malaria and the anemia were found at 13 weeks and 5 days; the same conditions later in the pregnancy would be coded with the second trimester (O98.612, O99.012). O09.891 is used in the same way. B50.9 is used and not B50.8: by the American definition the malaria was not severe, although it was treated by the severe protocol. ICD-10-CM has no code for a journey to a malaria area or for a stopped preventive medicine that says more than the text does, so both stand in the social history. The dose unit {tbl} is used for the artemether and lumefantrine tablets, which hold two medicines. The artesunate code is for the 110 mg vial; the dose given was 139 mg. Coding is illustrative and does not replace the coding guidelines.
