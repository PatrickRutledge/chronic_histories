# Terminology — María Izquierdo

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | I69.320 | Aphasia following cerebral infarction | S; Loss of speech after a stroke is documented. The type of language disorder, the scan and all scores are synthetic. |
| PRB-002, active | ICD-10-CM FY2026 | I69.351 | Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side | S; Right-sided paralysis in a right-handed painter is documented. The degree and all measurements are synthetic. |
| PRB-003, resolved | ICD-10-CM FY2026 | R00.2 | Palpitations | S; Heart trouble of an unstated kind is documented. The symptom and the murmur are synthetic. |
| PRB-003, resolved | ICD-10-CM FY2026 | R01.1 | Cardiac murmur, unspecified | S; Heart trouble of an unstated kind is documented. The symptom and the murmur are synthetic. |
| PRB-004, active | ICD-10-CM FY2026 | I05.0 | Rheumatic mitral stenosis | S; Synthetic diagnosis; one possible reading of undefined heart trouble. No source names a valve disease. |
| PRB-005, active | ICD-10-CM FY2026 | I48.0 | Paroxysmal atrial fibrillation | S; Atrial fibrillation is on the death certificate. Its finding on a heart monitor after the first stroke is synthetic. |
| PRB-006, resolved | ICD-10-CM FY2026 | N92.0 | Excessive and frequent menstruation with regular cycle | S; Synthetic effect of treatment; nothing of the kind is documented. |
| PRB-007, resolved | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S; Synthetic result of the bleeding. |
| PRB-008, active | ICD-10-CM FY2026 | Z59.86 | Financial insecurity | S; Synthetic at this date. Need and medical bills are documented for the months and years that followed. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 855332 | warfarin sodium 5 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 310325 | ferrous sulfate 325 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 35161000087102 | 14 day ambulatory electrocardiographic monitoring |
| 433236007 | Transthoracic echocardiography |
| 250425007 | Pregnancy test negative |
| 311555007 | Speech and language therapy regime |
| 84478008 | Occupational therapy |
| 91251008 | Physical therapy procedure |
| 391475007 | Celiac disease screen |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 429915000 | Transvaginal ultrasonography of pelvis |
| 386802000 | Endometrial biopsy |
| 472837007 | Insertion of hormone releasing intrauterine contraceptive device |
| 700152009 | Human papilloma virus screening |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |
| 24623002 | Screening mammography |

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
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] |
| 75859-9 | Modified rankin scale |
| 83174-3 | Grip strength Hand - right Dynamometer |
| 83173-5 | Grip strength Hand - left Dynamometer |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count |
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

- I69.320 and I69.351 are used because the hospital stay for the stroke is over at the first visit.
- I05.0 is used for the valve and I48.0 for the rhythm.
- The levonorgestrel system is coded as a procedure (472837007). The record format has no intrauterine route.
- INR is 6301-6 with the UCUM annotation {INR}.
