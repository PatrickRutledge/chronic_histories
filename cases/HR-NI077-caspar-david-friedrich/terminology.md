# Terminology — Caspar David Friedrich

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | I69.331 | Monoplegia of upper limb following cerebral infarction affecting right dominant side | S; A stroke with paralysis of the right hand is documented. That it was ischemic, its scan pattern, the open question of its source and all measurements are synthetic. |
| PRB-002, active | ICD-10-CM FY2026 | F33.1 | Major depressive disorder, recurrent, moderate | S; Melancholy is documented and recurrent depression is a retrospective diagnosis. The present episode and its scores are synthetic. |
| PRB-003, active | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S; Synthetic; no cholesterol was measured in his lifetime. |
| PRB-004, active | ICD-10-CM FY2026 | Z59.86 | Financial insecurity | S; Hardship in his later years is documented; the modern circumstances are synthetic. |
| PRB-005, active | ICD-10-CM FY2026 | Z95.818 | Presence of other cardiac implants and grafts | S; Synthetic device, advised at the consultation and placed two weeks later. |
| PRB-006, resolved | ICD-10-CM FY2026 | R04.0 | Epistaxis | S; Synthetic sick-visit illness. |
| PRB-006, resolved | ICD-10-CM FY2026 | T39.315A | Adverse effect of propionic acid derivatives, initial encounter | S; Synthetic sick-visit illness. |
| PRB-007, resolved | ICD-10-CM FY2026 | M25.511 | Pain in right shoulder | S; Synthetic; a common complaint after stroke. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 312941 | sertraline 50 MG Oral Tablet |
| 312938 | sertraline 100 MG Oral Tablet |
| 310965 | ibuprofen 200 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 443119008 | Behavioral activation therapy |
| 84478008 | Occupational therapy |
| 134367001 | Implantation of insertable loop recorder |
| 310859004 | Driving assessment |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 104435004 | Screening for occult blood in feces |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] |
| 72172-0 | Total score [MoCA] |
| 75859-9 | Modified rankin scale |
| 83174-3 | Grip strength Hand - right Dynamometer |
| 83173-5 | Grip strength Hand - left Dynamometer |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 8302-2 | Body height |
| 29463-7 | Body weight |
| 39156-5 | Body mass index (BMI) [Ratio] |
| 8480-6 | Systolic blood pressure |
| 8462-4 | Diastolic blood pressure |
| 8867-4 | Heart rate |
| 9279-1 | Respiratory rate |
| 8310-5 | Body temperature |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry |

## Notes

- I69.331 is used and not Z86.73, because the weakness remains.
- Doses in the medication list are in mg. The Fugl-Meyer score and the screening instruments without a verified LOINC code are given in note text.
