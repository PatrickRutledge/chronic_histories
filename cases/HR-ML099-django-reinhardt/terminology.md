# Terminology — Django Reinhardt

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Every code below, vital signs and questionnaires included, was looked up with its display on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| L98.491 | Non-pressure chronic ulcer of skin of other sites limited to breakdown of skin |
| M24.542 | Contracture, left hand |
| T23.362S | Burn of third degree of back of left hand, sequela |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| S61.442A | Puncture wound with foreign body of left hand, initial encounter |

L98.491 is used because the sore stayed in the skin; the code has no detail for the hand. M24.542 stands for the bent fingers and T23.362S for the late effects of the burn; the scar of the thigh is described in the same entry and not coded, because the depth of that burn is not documented. F17.210 is kept to the end, with the weeks without cigarettes in the text: the change to a remission code is left to the next yearly visit. S61.442A stands for the first treatment of the fishhook wound. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 204754 | petrolatum 1 MG/MG Topical Ointment |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 3621000087107 | Plain X-ray of left hand |
| 87697008 | Punch biopsy of skin |
| 228540009 | Hand therapy |
| 302421003 | Removal of foreign body from skin |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99395 appears only as plain text. The family relationship uses HL7 v3 RoleCode FTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 72514-3 | Left hand pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |

Panel: 58410-2 (blood count).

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

Reference ranges are those of the ABIM Laboratory Test Reference Ranges (January 2026), adult male where the table gives one, read in the text copy saved the same day. The biopsy result and the tests for hepatitis B, hepatitis C and HIV are qualitative and are given in text only. Joint angles, grip and the size of the sore are given in the examinations. Scores use the unit {score}, which has no plain display.
