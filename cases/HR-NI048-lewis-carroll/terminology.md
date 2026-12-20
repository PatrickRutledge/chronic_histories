# Terminology — Lewis Carroll

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on December 19, 2026: ICD-10-CM, SNOMED CT, LOINC and CVX with tx.fhir.org `CodeSystem/$lookup`; RxNorm with RxNav (`rxcui.json?search=0` and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | R55 | Syncope and collapse | S; linked to his documented attacks of 1886 and 1891 (D) |
| From the consultation | ICD-10-CM FY2026 | R55 | Syncope and collapse | S (reflex syncope); the cause of his documented attacks is disputed (R) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | G43.109 | Migraine with aura, not intractable, without status migrainosus | S; linked to his documented moving fortifications (D) |
| Active problem | ICD-10-CM FY2026 | F80.81 | Childhood onset fluency disorder | S; linked to his documented stammer (D) |
| Active problem | ICD-10-CM FY2026 | H90.41 | Sensorineural hearing loss, unilateral, right ear, with unrestricted hearing on the contralateral side | S; linked to his documented right-sided deafness (D) |
| Active problem | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S; linked to his documented poor sleep (D) |
| Sick visit, resolved at the care-plan review | ICD-10-CM FY2026 | J20.9 | Acute bronchitis, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (before intake; replaced at intake) |
| 198014 | naproxen 500 MG Oral Tablet (as needed) |
| 311666 | metoclopramide 10 MG Oral Tablet (as needed) |
| 313161 | sumatriptan 50 MG Oral Tablet (as needed, from the consultation) |
| 197397 | benzonatate 100 MG Oral Capsule (sick visit, up to seven days) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | intake |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | intake |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | intake |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | intake |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | intake |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | intake |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake, two-month review, preventive visit, care-plan review |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | intake, two-month review, care-plan review |
| 75626-2 | Total score [AUDIT-C] | intake |

Panels: 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures and encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | intake ECG |
| 54550000 | Electroencephalogram | routine EEG at the consultation |
| 816077007 | MRI of brain | brain MRI with internal auditory canals and angiography at the consultation |
| 164850009 | Ambulatory ECG | 14-day patch |
| 252577008 | Pure tone audiometry | audiology |
| 713603004 | Advance care planning | preventive visit |
| 716186003 | No known allergy | allergy assertion |
| 390906007 | Follow-up encounter | focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | preventive visit |
| 185345009 | Encounter for symptom | sick visit |

## Not coded

- MIDAS, HIT-6 and C-SSRS screener results are given in note text: no LOINC code was found for MIDAS or HIT-6, and SNOMED codes are not used in observations.
- Orthostatic blood pressures are given in examination text; the vital-sign sets hold seated values.
- CPT and HCPCS codes appear only as plain text in billing notes.
