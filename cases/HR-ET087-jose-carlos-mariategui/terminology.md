# Terminology — José Carlos Mariátegui

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Every code below, vital signs and questionnaires included, was looked up with its display on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| M86.452 | Chronic osteomyelitis with draining sinus, left femur |
| M25.662 | Stiffness of left knee, not elsewhere classified |
| M21.752 | Unequal limb length (acquired), left femur |
| S63.501A | Unspecified sprain of right wrist, initial encounter |

M86.452 is used from the first visit because the opening, the probe on bone and the X-ray made the diagnosis; the operation confirmed it. The germ is given in text and not coded. M25.662 is used and not the code for ankylosis (M24.662), because the knee still moves through 25 degrees. S63.501A stands for the first treatment of the sprain. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1665060 | cefazolin 2000 MG Injection |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |
| 198202 | rifampin 300 MG Oral Capsule |

The absorbable bone paste with gentamicin is a device-like product used once in the operation; it is described in the procedure text and not listed as a medication.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 3541000087102 | Plain X-ray of left femur |
| 399208008 | Plain X-ray of chest |
| 2241000087107 | MRI of left femur with contrast |
| 45674005 | Sequestrectomy of femur |
| 3831000087105 | Plain X-ray of right wrist |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99395 appears only as plain text. The family relationships use HL7 v3 RoleCode FTH and NSIS.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 4537-7 | Sedimentation rate | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | mm/h |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 72514-3 | Leg pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |

Panels: 58410-2 (blood count) and 51990-0 (basic metabolic panel).

## Vital signs (LOINC)

| Code | Display | Unit |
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

Reference ranges are those of the ABIM Laboratory Test Reference Ranges (January 2026), read for this record in the text copy saved the same day: adult male where the table gives one, and C-reactive protein 0.8 mg/dL written as 8.0 mg/L. HIV, tuberculosis and hepatitis tests, cultures and pathology are qualitative and are given in text only. Scores use the unit {score} and one medicine uses {tbl} (tablet); neither has a plain display.
