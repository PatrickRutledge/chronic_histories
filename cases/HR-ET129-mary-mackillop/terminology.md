# Terminology — Mary MacKillop

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| N94.6 | Dysmenorrhea, unspecified | Severe period pain since her teens |
| G43.829 | Menstrual migraine, not intractable, without status migrainosus | Headache on one side with nausea around the first day of her period: menstrual migraine without aura |
| N80.03 | Adenomyosis of the uterus | Adenomyosis: tissue like the lining of the womb grows inside its muscle wall |
| R10.13 | Epigastric pain | Burning pain in the upper belly after two anti-inflammatory painkillers together |
| T39.315A | Adverse effect of propionic acid derivatives, initial encounter | Burning pain in the upper belly after two anti-inflammatory painkillers together |
| T38.5X5A | Adverse effect of other estrogens and progestogens, initial encounter | Spotting |
| Z97.5 | Presence of (intrauterine) contraceptive device | Hormone-releasing device in the womb |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 198013 | naproxen 250 MG Oral Tablet | Naproxen 250 mg tablet |
| 1000405 | norethindrone acetate 5 MG Oral Tablet | Norethindrone acetate 5 mg tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule | Omeprazole 20 mg capsule |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tetanus |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 1381843006 | Transabdominal ultrasonography of pelvis | Ultrasound scan through the belly: womb 9.0 by 5.5 by 5.0 cm; Ultrasound scan through the belly: the device lies in the right place |
| 396161000119106 | MRI of pelvis without contrast | MRI of the pelvis without contrast: thickened inner layer of the womb wall |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool | Stool test for Helicobacter pylori: sample given before the first capsule of omeprazole |
| 713603004 | Advance care planning | Advance care planning conversation |
| 472837007 | Insertion of hormone releasing intrauterine contraceptive device | Hormone-releasing device (levonorgestrel 52 mg) placed in the womb as treatment |
| 700152009 | Human papilloma virus screening | Cervical screening with a test for high-risk papillomavirus |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Worst period pain since the last visit (0 to 10), {score} |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |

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

N94.6 stands for the period pain as a symptom and stays open, because the cause is controlled and not cured. N80.03 is the diagnosis. The tablet dispensed by mistake, norethindrone 0.35 mg (RxNorm 198042), is named in the text only. The hormone-releasing device (levonorgestrel 52 mg) is recorded as a procedure.
