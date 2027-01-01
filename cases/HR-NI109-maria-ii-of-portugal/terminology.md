# Terminology — Maria II of Portugal

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| O09.299 | Supervision of pregnancy with other poor reproductive or obstetric history, unspecified trimester | Seventh pregnancy |
| O09.40 | Supervision of pregnancy with grand multiparity, unspecified trimester | Seventh pregnancy |
| O99.210 | Obesity complicating pregnancy, unspecified trimester | Pregnancy with obesity |
| E66.812 | Obesity, class 2 | Obesity |
| Z68.38 | Body mass index [BMI] 38.0-38.9, adult | Obesity |
| R45.89 | Other symptoms and signs involving emotional state | Fear of the birth after the loss of a daughter |
| O26.893 | Other specified pregnancy related conditions, third trimester | Tension-type headache in the third trimester |
| G44.209 | Tension-type headache, unspecified, not intractable | Tension-type headache in the third trimester |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | High blood pressure readings at home |
| O36.63X0 | Maternal care for excessive fetal growth, third trimester, not applicable or unspecified | Baby expected to be large |
| Z97.5 | Presence of (intrauterine) contraceptive device | Copper intrauterine device for contraception |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 198640 | folic acid 0.4 MG Oral Tablet | Folic acid 0.4 mg tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet | Aspirin 81 mg delayed-release tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 854238 | 0.6 ML enoxaparin sodium 100 MG/ML Prefilled Syringe | Enoxaparin 60 mg/0.6 mL prefilled syringe |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 115 | Tdap | Tetanus |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 169229007 | Dating/booking US scan | Dating ultrasound |
| 81228005 | ABO and Rho(D) typing | Blood group and antibody test |
| 171122006 | Hepatitis B screening | Hepatitis B screening |
| 413107006 | Hepatitis C screening | Hepatitis C antibody screening |
| 171121004 | HIV screening | HIV antigen and antibody screening |
| 169698000 | Antenatal syphilis screening | Syphilis screening in early pregnancy; Second syphilis screening |
| 252409009 | Rubella virus antibody screening | Rubella antibody screening |
| 117010004 | Urine culture | Urine culture |
| 271442007 | Fetal anatomy study | Detailed ultrasound at 19 weeks |
| 241493005 | Ultrasound scan for fetal growth | Growth ultrasound at 32 weeks; Growth ultrasound at 36 weeks |
| 398228004 | Anesthesia consultation | Meeting with the anesthesiologist |
| 236958009 | Induction of labor | Induction of labor at 39 weeks |
| 700000006 | Vaginal delivery of fetus | Vaginal birth with an epidural |
| 237009004 | McRoberts maneuver | Shoulders of the baby held back |
| 167252002 | Urine pregnancy test | Urine pregnancy test six weeks after the birth |
| 65200003 | Insertion of intrauterine contraceptive device | Copper intrauterine device placed |
| 713603004 | Advance care planning | Advance care planning conversation |
| 417036008 | Liquid based cervical cytology screening | Cervical cancer screening |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2890-2 | Protein/Creatinine [Mass Ratio] in Urine | Urine protein-to-creatinine ratio, mg/g |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 1504-0 | Glucose [Mass/volume] in Serum or Plasma --1 hour post 50 g glucose PO | Glucose one hour after 50 g of glucose, mg/dL |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count.

The pregnancy codes O09.299, O09.40 and O99.210 say 'unspecified trimester' because one problem entry runs through the whole pregnancy; a claim for a single visit would use the code of its trimester. O36.63X0 is used for a baby expected to be large. R03.0 stands for the false high readings at home, not for a disease.
