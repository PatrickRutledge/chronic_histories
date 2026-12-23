# Terminology — Gustave Flaubert

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 22, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R56.9 | Unspecified convulsions | S; linked to the documented first attack (D) |
| PRB-002, active | ICD-10-CM FY2026 | H53.19 | Other subjective visual disturbances | S; linked to the visual onset he described (D) |
| PRB-003, active | ICD-10-CM FY2026 | F17.290 | Nicotine dependence, other tobacco product, uncomplicated | S; pipe smoking documented (D); dependence synthetic |
| PRB-004, active | ICD-10-CM FY2026 | G40.209 | Localization-related (focal) (partial) symptomatic epilepsy and epileptic syndromes with complex partial seizures, not intractable, without status epilepticus | S; retrospective diagnosis (R) |
| PRB-005, active | ICD-10-CM FY2026 | R90.89 | Other abnormal findings on diagnostic imaging of central nervous system | S; region follows the retrospective reading (R) |
| PRB-006, resolved | ICD-10-CM FY2026 | R45.4 | Irritability and anger | S |
| PRB-006, resolved | ICD-10-CM FY2026 | T42.6X5A | Adverse effect of other antiepileptic and sedative-hypnotic drugs, initial encounter | S |
| PRB-007, resolved | ICD-10-CM FY2026 | J02.0 | Streptococcal pharyngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 311289 | levetiracetam 500 MG Oral Tablet |
| 282401 | lamotrigine 25 MG Oral Tablet |
| 198427 | lamotrigine 100 MG Oral Tablet |
| 311288 | levetiracetam 250 MG Oral Tablet |
| 359818 | nicotine 4 MG Oral Lozenge |
| 834102 | penicillin V potassium 500 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 386418001 | Seizure management |
| 54550000 | Electroencephalogram |
| 816077007 | MRI of brain |
| 710768002 | Implementation of seizure management regime |
| 225323000 | Smoking cessation education |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 374971000119102 | Treponema pallidum antibody by screening enzyme immunoassay |
| 713603004 | Advance care planning |
| 122121004 | Streptococcus pyogenes antigen assay |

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
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 6948-4 | lamoTRIgine [Mass/volume] in Serum or Plasma | ug/mL | laboratory |

The Centor score is given in text. Results of the HIV, hepatitis C, syphilis and streptococcal tests are qualitative and are recorded with the procedures.
