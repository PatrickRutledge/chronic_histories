# Terminology — Charlotte Perkins Gilman

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem, from intake | ICD-10-CM FY2026 | F53.0 | Postpartum depression | S; linked to her documented depression after her daughter's birth (D) and its retrospective description as postpartum depression (R) |
| Active problem, from intake | ICD-10-CM FY2026 | D50.9 | Iron deficiency anemia, unspecified | S |
| Resolved problem | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S; recorded at the sick visit |

## Medications (RxNorm)

| RxCUI | Name | Use |
|---|---|---|
| 312940 | sertraline 25 MG Oral Tablet | Postpartum depression, two weeks from intake |
| 312941 | sertraline 50 MG Oral Tablet | From the consultation, four weeks |
| 312938 | sertraline 100 MG Oral Tablet | From the six-week review |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Iron deficiency anemia, every other day from intake |
| 198440 | acetaminophen 500 MG Oral Tablet | Head cold, as needed for a week |
| 707251 | sodium chloride 6.5 MG/ML Nasal Spray | Head cold, as needed for a week |

## Results (LOINC 2.81)

| Code | Display | Label |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | MCV |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH |
| 3024-7 | Thyroxine (T4) free [Mass/volume] in Serum or Plasma | Free T4 |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9 |
| 99046-5 | Total score [EPDS] | EPDS |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7 |

The Mood Disorder Questionnaire and the C-SSRS screener are reported in note text only.

## Vital signs (LOINC)

8302-2 Body height; 29463-7 Body weight; 39156-5 Body mass index (BMI) [Ratio]; 8480-6 Systolic blood pressure; 8462-4 Diastolic blood pressure; 8867-4 Heart rate; 9279-1 Respiratory rate; 8310-5 Body temperature; 59408-5 Oxygen saturation in Arterial blood by Pulse oximetry.

## Procedures, immunizations and encounters

| System | Code | Display | Use |
|---|---|---|---|
| SNOMED CT | 713603004 | Advance care planning | Preventive visit |
| CVX | 140 | Influenza, split virus, trivalent, PF | Five-month review |
| SNOMED CT | 390906007 | Follow-up encounter | Focused chronic-care visits |
| SNOMED CT | 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |
| SNOMED CT | 185345009 | Encounter for symptom | Sick visit |
| SNOMED CT | 716186003 | No known allergy | Allergy assertion |

All codes were checked on December 11, 2026, against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm), and the displays are the ones the servers returned.
