# Terminology — Menelik II

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 29, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | I69.391 | Dysphagia following cerebral infarction | S; Attacks of apoplexy from 1906 are documented. That this one was ischemic and small, and the swallowing trouble, are synthetic. |
| PRB-001, active | ICD-10-CM FY2026 | R13.12 | Dysphagia, oropharyngeal phase | S; Attacks of apoplexy from 1906 are documented. That this one was ischemic and small, and the swallowing trouble, are synthetic. |
| PRB-002, active | ICD-10-CM FY2026 | I69.322 | Dysarthria following cerebral infarction | S; Synthetic; no source read describes his speech after the first attack. |
| PRB-003, resolved | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S; Synthetic at intake. |
| PRB-004, active | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S; Synthetic; no cholesterol was measured in his lifetime. |
| PRB-005, resolved | ICD-10-CM FY2026 | R94.4 | Abnormal results of kidney function studies | S; Synthetic at intake. |
| PRB-005, resolved | ICD-10-CM FY2026 | R80.9 | Proteinuria, unspecified | S; Synthetic at intake. |
| PRB-006, active | ICD-10-CM FY2026 | I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease | S; Synthetic diagnosis at the four-month review. |
| PRB-007, active | ICD-10-CM FY2026 | N18.31 | Chronic kidney disease, stage 3a | S; Synthetic diagnosis, made when the finding had lasted more than three months. |
| PRB-008, resolved | ICD-10-CM FY2026 | J18.9 | Pneumonia, unspecified organism | S; Synthetic sick-visit illness. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet |
| 308460 | azithromycin 250 MG Oral Tablet |
| 308135 | amlodipine 10 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 241149003 | Videofluoroscopy swallow |
| 311555007 | Speech and language therapy regime |
| 399208008 | Plain X-ray of chest |
| 1345060009 | Ultrasonography of kidney, ureter and urinary bladder |
| 171126009 | Tuberculosis screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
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
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] |
| 75859-9 | Modified rankin scale |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma |
| 2731-8 | Parathyrin.intact [Mass/volume] in Serum or Plasma |
| 72172-0 | Total score [MoCA] |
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

- I69.391 is used with R13.12 to name the phase of the swallowing trouble.
- R94.4 and R80.9 describe the kidney findings until they have lasted three months; N18.31 and I12.9 replace them and I10.
- J18.9 is used for the pneumonia, because aspiration was probable and not proven.
