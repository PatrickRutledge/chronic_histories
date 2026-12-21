# Terminology — Oswaldo Gonçalves Cruz

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active from intake; the active reason for the referral (rule 41) (both_with_link) | ICD-10-CM FY2026 | N18.4 | Chronic kidney disease, stage 4 (severe) | S staging of his documented nephritis (D) and the retrospective reading (R). Stage 4 throughout: the lowest eGFR (14) was during acute kidney injury and is not used for staging |
| Active from intake (both_with_link) | ICD-10-CM FY2026 | N03.8 | Chronic nephritic syndrome with other morphologic changes | S; the biopsy at 36 is synthetic. N03.8 because the synthetic biopsy shows chronic sclerosing changes that fit no named morphology; the type of his nephritis is unknown (R) |
| Active from intake | ICD-10-CM FY2026 | I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease | S; echoes the high blood pressure documented in his last year (D). I12.9 is the combination code ICD-10-CM requires for hypertension with chronic kidney disease, used with N18.4 |
| Active from intake | ICD-10-CM FY2026 | H35.033 | Hypertensive retinopathy, bilateral | S; echoes the documented albuminuric retinitis (D) |
| Active from intake | ICD-10-CM FY2026 | D63.1 | Anemia in chronic kidney disease | S |
| Active from intake | ICD-10-CM FY2026 | E87.22 | Chronic metabolic acidosis | S |
| Active from intake | ICD-10-CM FY2026 | N25.81 | Secondary hyperparathyroidism of renal origin | S; vitamin D deficiency is described in the display rather than coded separately |
| Presenting symptoms at intake; resolved at the two-month review | ICD-10-CM FY2026 | R11.0 | Nausea | S; echoes the documented hiccups, nausea and vomiting (D) |
| Recorded at the two-month review | ICD-10-CM FY2026 | E87.5 | Hyperkalemia | S |
| Recorded at the sick visit; resolved at the five-month review | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |
| Recorded at the sick visit; resolved at the five-month review | ICD-10-CM FY2026 | N17.9 | Acute kidney failure, unspecified | S |
| Recorded at the five-month review | ICD-10-CM FY2026 | Z76.82 | Awaiting organ transplant status | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 979492 | losartan potassium 50 MG Oral Tablet |  |
| 197361 | amlodipine 5 MG Oral Tablet |  |
| 308135 | amlodipine 10 MG Oral Tablet |  |
| 1488569 | dapagliflozin 10 MG Oral Tablet |  |
| 198861 | sodium bicarbonate 650 MG Oral Tablet | two tablets (1,300 mg) twice daily |
| 801663 | cholecalciferol 0.05 MG Oral Tablet | 2,000 units; dose recorded as one tablet (rule 52) |
| 198440 | acetaminophen 500 MG Oral Tablet |  |
| 979480 | losartan potassium 100 MG Oral Tablet |  |
| 310429 | furosemide 20 MG Oral Tablet |  |
| 1741261 | 10 ML iron sucrose 20 MG/ML Injection | 200 mg; dose recorded as 10 mL |
| 1716209 | patiromer 8400 MG Powder for Oral Suspension | one 8.4 g packet |
| 749206 | sevelamer carbonate 800 MG Oral Tablet |  |
| 731176 | 0.42 ML darbepoetin alfa 0.06 MG/ML Prefilled Syringe | 25 microgram; dose recorded as 0.42 mL |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet |  |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2731-8 | Parathyrin.intact [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | mg/g | laboratory |
| 13945-1 | Erythrocytes [#/area] in Urine sediment by Microscopy high power field | /[HPF] | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 60474-4 | Reticulocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | % | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 2284-8 | Folate [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 4485-9 | Complement C3 [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 4498-2 | Complement C4 [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 33863-2 | Cystatin C [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 98980-6 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine and Cystatin C-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panels: 51990-0 Basic metabolic panel - Blood; 58410-2 CBC panel - Blood by Automated count; 24331-1 Lipid 1996 panel - Serum or Plasma.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
The kidney failure risk equation (LOINC 85624-5 and 85625-2) is given in note text, not as an observation; the CKD-EPI 2021 equations and KFRE values were computed from the synthetic results.

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 53524009 | Ophthalmoscopy | PROC-001 |
| 68793005 | Serologic test | PROC-002, PROC-017 |
| 29303009 | Electrocardiographic procedure | PROC-003, PROC-009, PROC-012 |
| 36228007 | Ophthalmic examination and evaluation | PROC-004 |
| 1334074007 | Ultrasonography of bilateral kidneys and bladder | PROC-005 |
| 405825005 | Molecular genetic test | PROC-006, PROC-011 |
| 438578000 | Dietary education for renal disorder | PROC-007 |
| 720510004 | Education about chronic kidney disease | PROC-008 |
| 113127005 | Kidney transplant evaluation | PROC-010 |
| 281800008 | Intravenous fluid replacement | PROC-013 |
| 65911000 | Hepatitis B surface antibody measurement | PROC-014 |
| 271303006 | Examination of skin | PROC-015 |
| 713603004 | Advance care planning | PROC-016 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 115 | Tdap | IMM-001, 2021-03-08 |
| 189 | HepB-CpG | IMM-002, 2026-02-23 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | IMM-003, 2026-02-23 |
| 189 | HepB-CpG | IMM-004, 2026-04-20 |
| 140 | Influenza, split virus, trivalent, PF | IMM-005, 2026-09-14 |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | IMM-006, 2026-09-14 |
| 187 | zoster recombinant | IMM-007, 2026-09-14 |
| 187 | zoster recombinant | IMM-008, 2026-10-19 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 44 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode FTH father, MTH mother, DAU natural daughter, SON natural son.
- Units: UCUM throughout. /[HPF] (urine red cells) and m[IU]/L (TSH) print as written in the notes (rule 52); there is no equally correct unit with a plain display. The hepatitis B surface antibody (mIU/mL) is in procedure text for the same reason.
