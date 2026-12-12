# Terminology — Virginia Woolf

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem, from intake | ICD-10-CM FY2026 | F31.32 | Bipolar disorder, current episode depressed, moderate | S; linked to her documented breakdowns (D), the retrospective mood chart (R) and the retrospective diagnosis of bipolar disorder (R) |
| Problem from intake, resolved at three months | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Resolved problem | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S; recorded at the sick visit |

## Medications (RxNorm)

| RxCUI | Name | Use |
|---|---|---|
| 197891 | lithium carbonate 300 MG Extended Release Oral Tablet | Bipolar disorder, twice daily for one week from the consultation |
| 197892 | lithium carbonate 450 MG Extended Release Oral Tablet | Bipolar disorder, twice daily from the one-week level |
| 198440 | acetaminophen 500 MG Oral Tablet | Gastroenteritis, as needed for a week |

## Results (LOINC 2.81)

| Code | Display | Label |
|---|---|---|
| 14334-7 | Lithium [Moles/volume] in Serum or Plasma | Lithium (12-hour trough) |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | BUN |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH |
| 2731-8 | Parathyrin.intact [Mass/volume] in Serum or Plasma | PTH |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9 |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7 |

Panels: 51990-0 Basic metabolic panel - Blood; 58410-2 CBC panel - Blood by Automated count. The Mood Disorder Questionnaire (LOINC has only the panel 85102-2, no total score) and the C-SSRS screener are reported in note text only. eGFR values are calculated with the CKD-EPI 2021 creatinine equation.

## Vital signs (LOINC)

8302-2 Body height; 29463-7 Body weight; 39156-5 Body mass index (BMI) [Ratio]; 8480-6 Systolic blood pressure; 8462-4 Diastolic blood pressure; 8867-4 Heart rate; 9279-1 Respiratory rate; 8310-5 Body temperature; 59408-5 Oxygen saturation in Arterial blood by Pulse oximetry.

## Procedures, relationships and encounters

| System | Code | Display | Use |
|---|---|---|---|
| SNOMED CT | 167252002 | Urine pregnancy test | Intake, before a mood stabilizer (negative) |
| SNOMED CT | 713603004 | Advance care planning | Preventive visit, with a psychiatric advance directive |
| SNOMED CT | 390906007 | Follow-up encounter | Focused chronic-care visits |
| SNOMED CT | 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |
| SNOMED CT | 185345009 | Encounter for symptom | Sick visit |
| SNOMED CT | 716186003 | No known allergy | Allergy assertion |
| HL7 v3 RoleCode | FTH, MTH, HSIS | father, mother, half-sister | Family history |

All codes were checked on December 11, 2026, against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, HL7 RoleCode) and RxNav (RxNorm), and the displays are the ones the servers returned.
