# Terminology — Albrecht Dürer

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 22 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active throughout (both_with_link); the reason for the referral (rule 41); under watch for relapse at the last visit | ICD-10-CM FY2026 | B51.9 | Plasmodium vivax malaria without complication | S; malaria is a common but disputed modern reading (R) |
| Active from intake; resolved at the four-month review | ICD-10-CM FY2026 | R16.1 | Splenomegaly, not elsewhere classified | S; echoes the painful spot on his left side in the drawing (D) |
| Active from intake; resolved at the four-month review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Recorded at the four-week review; active | ICD-10-CM FY2026 | R78.71 | Abnormal lead level in blood | S; found in a painter who grinds pigments |
| Recorded at the sick visit; resolved at the preventive visit | ICD-10-CM FY2026 | U07.1 | COVID-19 | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 1116758 | chloroquine phosphate 500 MG Oral Tablet | 500 mg salt = 300 mg base |
| 198440 | acetaminophen 500 MG Oral Tablet | as needed; two short courses |
| 904170 | primaquine phosphate 26.3 MG Oral Tablet | 26.3 mg salt = 15 mg base; two tablets daily for 14 days |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 77307-7 | Lead [Mass/volume] in Venous blood | ug/dL | laboratory |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |

Panels: 58410-2 CBC panel - Blood by Automated count; 24331-1 Lipid 1996 panel - Serum or Plasma.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
Qualitative results, the G6PD level, parasitemia and spleen length are recorded in procedure text (rules 39 and 52).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 12845003 | Malaria smear | PROC-001, PROC-004, PROC-006, PROC-008, PROC-010 |
| 45036003 | Ultrasonography of abdomen | PROC-002, PROC-007 |
| 104700000 | Glucose-6-phosphate dehydrogenase measurement, quantitative | PROC-003 |
| 68793005 | Serologic test | PROC-005 |
| 104435004 | Screening for occult blood in feces | PROC-009 |
| 871553007 | Detection of SARS-CoV-2 antigen | PROC-011 |
| 713603004 | Advance care planning | PROC-012 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 115 | Tdap | IMM-001, 2019-05-14 |
| 189 | HepB-CpG | IMM-002, 2026-08-10 |
| 187 | zoster recombinant | IMM-003, 2026-08-10 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | IMM-004, 2026-08-10 |
| 189 | HepB-CpG | IMM-005, 2026-09-14 |
| 140 | Influenza, split virus, trivalent, PF | IMM-006, 2026-09-14 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 51 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode FTH father, MTH mother.
- Units: UCUM throughout. Tablet doses are written as counts of the coded product (unit 1).
