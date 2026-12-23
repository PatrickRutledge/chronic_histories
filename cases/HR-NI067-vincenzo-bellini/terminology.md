# Terminology — Vincenzo Bellini

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 22 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active throughout (both_with_link); the reason for the referral (rule 41); a small remnant at the last visit | ICD-10-CM FY2026 | A06.4 | Amebic liver abscess | S; amebiasis is the usual modern reading (R) |
| Active from intake; resolved at the three-month review | ICD-10-CM FY2026 | A06.0 | Acute amebic dysentery | S; echoes his documented bowel illness (D) |
| Intake finding; resolved when the cause was proven | ICD-10-CM FY2026 | D64.9 | Anemia, unspecified | S |
| Active from intake; resolved at the six-month review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Recorded at the four-week review; resolved at the six-month review | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| Recorded at the sick visit; resolved at the preventive visit | ICD-10-CM FY2026 | A08.11 | Acute gastroenteropathy due to Norwalk agent | S |

No ICD-10-CM code in F10 to F99 is used and every mood screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 314106 | metronidazole 250 MG Oral Tablet | three tablets (750 mg) three times a day for 10 days |
| 1665046 | ceftriaxone 2000 MG Injection | in hospital, two days |
| 198440 | acetaminophen 500 MG Oral Tablet | as needed |
| 314184 | paromomycin 250 MG Oral Capsule | two capsules (500 mg) three times a day for 7 days |
| 310325 | ferrous sulfate 325 MG Oral Tablet | every other day |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet | one day, as needed |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | % | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panel: 58410-2 CBC panel - Blood by Automated count.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
Qualitative results and abscess size are recorded in procedure text (rules 39 and 52).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 9718006 | Polymerase chain reaction analysis | PROC-001, PROC-007, PROC-011 |
| 45036003 | Ultrasonography of abdomen | PROC-002, PROC-010, PROC-013 |
| 30088009 | Blood culture | PROC-003 |
| 77477000 | Computed tomography | PROC-004 |
| 122000001 | Measurement of Entamoeba histolytica antibody | PROC-005 |
| 68793005 | Serologic test | PROC-006 |
| 26604007 | Complete blood count | PROC-008 |
| 446745002 | Colonoscopy and biopsy of colon | PROC-009 |
| 713603004 | Advance care planning | PROC-012 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 45 | Hep B, unspecified formulation | IMM-001, 2004-03-15 |
| 52 | Hep A, adult | IMM-002, 2026-07-21 |
| 115 | Tdap | IMM-003, 2026-07-21 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 33 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode FTH father, MTH mother.
- Units: UCUM throughout. Tablet and capsule doses are written as counts of the coded product (unit 1).
