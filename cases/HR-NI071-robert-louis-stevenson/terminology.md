# Terminology — Robert Louis Stevenson

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 23 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm), or are unchanged from the checked list of an earlier record; displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active throughout (both_with_link); the reason for the referral (rule 41) | ICD-10-CM FY2026 | J47.9 | Bronchiectasis, uncomplicated | S; one proposed reading of his illness (R) |
| Active from intake; resolved at the six-month review | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S; echoes his documented hemorrhages (D) |
| Active throughout | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; heavy smoking is documented (D) |
| Active from intake; resolved at the six-month review | ICD-10-CM FY2026 | R63.6 | Underweight | S; thinness is documented (D) |
| Recorded at the sick visit; resolved at the preventive visit | ICD-10-CM FY2026 | J47.1 | Bronchiectasis with (acute) exacerbation | S |

F17.210 is the only code in F10 to F99, and it is exempt from the safety-assessment rule; every mood screen is below threshold.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet | two courses of 14 days |
| 636671 | varenicline 0.5 MG Oral Tablet | starting week |
| 636676 | varenicline 1 MG Oral Tablet | weeks 2 to 24 |
| 308460 | azithromycin 250 MG Oral Tablet | Monday, Wednesday and Friday (written as a period of 56 hours) |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 2465-3 | IgG [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2458-8 | IgA [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2472-9 | IgM [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 20152-5 | FEV1 measured/predicted | % | imaging |
| 19926-5 | FEV1/FVC | {ratio} | imaging |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panel: 58410-2 CBC panel - Blood by Automated count.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
Qualitative results, total IgE, sweat chloride and the QT interval are recorded in procedure text (rules 39 and 52).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 426730003 | CT angiography of thorax with contrast | PROC-001 |
| 432798003 | Percutaneous embolization of bronchial artery using fluoroscopic guidance with contrast | PROC-002 |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method | PROC-003 |
| 104173009 | Microbial culture of sputum | PROC-004, PROC-012 |
| 68793005 | Serologic test | PROC-005 |
| 168172001 | Sweat test | PROC-006 |
| 386053000 | Evaluation procedure | PROC-007 |
| 785775005 | Saline contrast echocardiogram | PROC-008 |
| 104184002 | Sputum culture for mycobacterium | PROC-009, PROC-014 |
| 29303009 | Electrocardiographic procedure | PROC-010 |
| 399208008 | Plain X-ray of chest | PROC-011 |
| 713603004 | Advance care planning | PROC-013 |

SNOMED CT search found no specific code for the tests of ciliary function, so the general code 386053000 is used.

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 03 | MMR | IMM-001, 1995-09-12 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | IMM-002, 2026-07-28 |
| 115 | Tdap | IMM-003, 2026-07-28 |
| 140 | Influenza, split virus, trivalent, PF | IMM-004, 2026-10-27 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 35 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode MTH mother, MGRFTH maternal grandfather.
- Units: UCUM throughout. Tablet doses are written as counts of the coded product (unit 1).
