# Terminology — Daphne Akhurst

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| O20.9 | Hemorrhage in early pregnancy, unspecified | Light bleeding in early pregnancy |
| R10.32 | Left lower quadrant pain | Pain low on the left |
| Z67.41 | Type O blood, Rh negative | Blood group O |
| O00.102 | Left tubal pregnancy without intrauterine pregnancy | Pregnancy in the left tube (ectopic pregnancy) |
| D62 | Acute posthemorrhagic anemia | Anemia after blood loss |
| E61.1 | Iron deficiency | Low iron stores |
| Z63.4 | Disappearance and death of family member | Grief after the loss of a pregnancy |
| Z90.79 | Acquired absence of other genital organ(s) | One Fallopian tube: the left one was removed |
| Z87.59 | Personal history of other complications of pregnancy, childbirth and the puerperium | Earlier ectopic pregnancy: any new pregnancy needs a scan in its first weeks |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 198640 | folic acid 0.4 MG Oral Tablet | Folic acid 0.4 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 731381 | Rho(D) immune globulin, human 1500 UNT Prefilled Syringe | Rho(D) immune globulin 300 micrograms into a muscle |
| 1655960 | 2 ML methotrexate 25 MG/ML Injection | Methotrexate 83 mg into a muscle |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Ferrous sulfate 325 mg tablet (65 mg of iron) |
| 242297 | ethinyl estradiol 0.02 MG / levonorgestrel 0.1 MG Oral Tablet | Levonorgestrel 0.1 mg with ethinyl estradiol 0.02 mg |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 429915000 | Transvaginal ultrasonography of pelvis | Ultrasound scan through the vagina: no pregnancy seen in the womb or outside it; Second scan: womb empty; Third scan: the ring in the left tube measures 19 mm |
| 20099001 | Blood typing, ABO, Rho(D) and RBC antibody screening | Blood group O |
| 32485007 | Hospital admission | Hospital stay of two nights for bleeding from the left tube |
| 63596003 | Laparoscopic treatment of ectopic pregnancy with salpingectomy | Keyhole operation with removal of the left tube |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 21198-7 | Choriogonadotropin.beta subunit [Units/volume] in Serum or Plasma | Pregnancy hormone (beta-hCG), m[IU]/mL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |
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

O00.102 stands for the whole of the treatment and is closed when hCG is back below 5 mIU/mL. O20.9 and R10.32 stand for the bleeding and the pain before the cause was known. Z67.41 is the blood group; no code for treatment with immune globulin is used.
