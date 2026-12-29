# Terminology — Giosuè Carducci

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | I69.351 | Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side | S; A stroke with paralysis of the right arm and hand and a less sure walk is documented. That it was ischemic, small and deep, and all measurements, are synthetic. |
| PRB-002, active | ICD-10-CM FY2026 | I69.322 | Dysarthria following cerebral infarction | S; Difficulty in speaking with a clear mind is documented. The type of speech disorder is synthetic. |
| PRB-003, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S; Synthetic; no blood pressure was measured in his lifetime. |
| PRB-004, active | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S; Synthetic; no cholesterol was measured in his lifetime. |
| PRB-005, resolved | ICD-10-CM FY2026 | F17.290 | Nicotine dependence, other tobacco product, uncomplicated | S; A cigar after meals is documented. The pattern and duration in the modern episode are synthetic. |
| PRB-006, resolved | ICD-10-CM FY2026 | T23.261A | Burn of second degree of back of right hand, initial encounter | S; Synthetic sick-visit injury. |
| PRB-006, resolved | ICD-10-CM FY2026 | X10.0XXA | Contact with hot drinks, initial encounter | S; Synthetic sick-visit injury. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 309362 | clopidogrel 75 MG Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 197815 | indapamide 1.25 MG Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 308135 | amlodipine 10 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 84478008 | Occupational therapy |
| 311555007 | Speech and language therapy regime |
| 91251008 | Physical therapy procedure |
| 38305003 | Application of dressing for second degree burn |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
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
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma |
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

- I69.351 is used for the weak right side and I69.322 for the slurred speech; I69.320 (aphasia) is not used, because language was tested and is normal.
- F17.290 is used for cigars; there is no separate code for them.
- The scald carries the initial-encounter code from the visit at which it was treated.
