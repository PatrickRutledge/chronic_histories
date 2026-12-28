# Terminology — Suryakant Tripathi Nirala

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | F32.1 | Major depressive disorder, single episode, moderate | S |
| PRB-002, resolved | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S; poor sleep documented (D); diagnosis synthetic |
| PRB-003, resolved | ICD-10-CM FY2026 | R46.5 | Suspiciousness and marked evasiveness | S; spells documented (D); modern course synthetic |
| PRB-004, resolved | ICD-10-CM FY2026 | R44.0 | Auditory hallucinations | S |
| PRB-005, resolved | ICD-10-CM FY2026 | Z59.41 | Food insecurity | S; poverty documented (D); screen synthetic |
| PRB-006, active | ICD-10-CM FY2026 | F17.220 | Nicotine dependence, chewing tobacco, uncomplicated | S; dependence documented (D); amounts synthetic |
| PRB-007, active | ICD-10-CM FY2026 | F43.81 | Prolonged grief disorder | S; loss and grief documented (D); diagnosis synthetic |
| PRB-008, resolved | ICD-10-CM FY2026 | J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 312940 | sertraline 25 MG Oral Tablet |
| 312941 | sertraline 50 MG Oral Tablet |
| 312938 | sertraline 100 MG Oral Tablet |
| 312122 | oseltamivir 75 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 359818 | nicotine 4 MG Oral Lozenge |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 840547006 | Assessment using Columbia-Suicide Severity Rating Scale |
| 35140007 | Interferon gamma assay |
| 171121004 | HIV screening |
| 40675008 | Serologic test for syphilis |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 171006007 | Grieving counseling |
| 868185009 | Cognitive behavioral therapy for insomnia |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |

PG-13-R, MDQ, Insomnia Severity Index and C-SSRS results are given in text. The influenza PCR is given in the examination text: no matching SNOMED CT term for influenza B was found. Tests with a positive or negative answer are recorded as procedures.
