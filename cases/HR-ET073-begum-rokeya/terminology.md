# Terminology — Begum Rokeya

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R00.2 | Palpitations | S; Synthetic symptom. No source describes palpitations in her. |
| PRB-002, resolved | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S; Treatment for blood pressure is reported by one modern essay. All readings and medicines are synthetic. The entry closes when kidney disease is confirmed and PRB-008 takes its place. |
| PRB-003, resolved | ICD-10-CM FY2026 | R80.9 | Proteinuria, unspecified | S; Treatment for a kidney illness is reported by one modern essay. The test and its result are synthetic. |
| PRB-004, active | ICD-10-CM FY2026 | Z72.89 | Other problems related to lifestyle | S; Her liking for paan is documented. Its contents and the number a day are synthetic. |
| PRB-005, resolved | ICD-10-CM FY2026 | I47.19 | Other supraventricular tachycardia | S; Synthetic diagnosis, chosen for teaching. No source describes a rhythm disorder in her. |
| PRB-006, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S; Synthetic short illness; nothing of the kind is documented. |
| PRB-007, active | ICD-10-CM FY2026 | N18.2 | Chronic kidney disease, stage 2 (mild) | S; Synthetic diagnosis. A kidney illness is reported by one modern essay without any detail. |
| PRB-008, active | ICD-10-CM FY2026 | I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease | S; Synthetic diagnosis: the high blood pressure of PRB-002, recorded anew once kidney disease was confirmed. Treatment for blood pressure and for the kidneys is reported by one modern essay. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 1049160 | pseudoephedrine hydrochloride 30 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 189 | HepB-CpG |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 27171005 | Urinalysis |
| 39868003 | Inspection of mouth region |
| 35161000087102 | 14 day ambulatory electrocardiographic monitoring |
| 433236007 | Transthoracic echocardiography |
| 261039008 | Valsalva maneuver |
| 18286008 | Catheter ablation of tissue of heart |
| 700152009 | Human papilloma virus screening |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 171126009 | Tuberculosis screening |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |
| 24623002 | Screening mammography |
| 312681000 | Bone density scan |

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
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] |
| 10230-1 | Left ventricular Ejection fraction |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma |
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

- I47.19 is used for a loop in the AV node; ICD-10-CM has no code of its own for it.
- I10 is used until kidney disease is confirmed at the three-month review; from then on I12.9 is used, with N18.2 for the stage. See the editorial resolutions in sources.md.
- R80.9 is used for the first raised albumin result, before kidney disease was confirmed.
- Z72.89 is used for betel quid without tobacco. The tobacco codes do not apply.
- The electrical study and ablation are coded together as 18286008.
- 104435004 is used for the stool test (FIT).
