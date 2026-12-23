# Terminology — Eleonora Duse

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 23 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm), or are unchanged from the checked list of an earlier record; displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active throughout (both_with_link); the reason for the referral (rule 41) | ICD-10-CM FY2026 | J44.9 | Chronic obstructive pulmonary disease, unspecified | S; one reading of her illness (R) |
| Active from intake; resolved at the five-month review | ICD-10-CM FY2026 | R49.0 | Dysphonia | S |
| Active throughout | ICD-10-CM FY2026 | Z77.22 | Contact with and (suspected) exposure to environmental tobacco smoke (acute) (chronic) | S; exposure inferred from a life in the theater |
| Recorded at the sick visit; resolved at the care-plan review | ICD-10-CM FY2026 | J44.1 | Chronic obstructive pulmonary disease with (acute) exacerbation | S; echoes a documented illness (D) |
| Recorded at the sick visit; resolved at the care-plan review | ICD-10-CM FY2026 | J04.0 | Acute laryngitis | S; echoes a documented illness (D) |

No code in F10 to F99 is used; every mood screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 896228 | 60 ACTUAT fluticasone propionate 0.5 MG/ACTUAT / salmeterol 0.05 MG/ACTUAT Dry Powder Inhaler | from an earlier clinic; stopped at the consultation |
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | reliever |
| 1651274 | 60 ACTUAT olodaterol 0.0025 MG/ACTUAT / tiotropium 0.0025 MG/ACTUAT Inhalation Spray | long-term treatment from the consultation |
| 312615 | prednisone 20 MG Oral Tablet | 40 mg a day for five days |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet | five days |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 20152-5 | FEV1 measured/predicted | % | imaging |
| 69970-2 | FEV1/FVC --post bronchodilation | {ratio} | imaging |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 96269-6 | Fractional concentration of exhaled nitric oxide | [ppb] | imaging |
| 98130-8 | Diffusion capacity.carbon monoxide/Predicted | % | imaging |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 38267-1 | DXA Lumbar spine [T-score] Bone density | {T-score} | imaging |
| 38263-0 | DXA Femur [T-score] Bone density | {T-score} | imaging |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |

Panel: 58410-2 CBC panel - Blood by Automated count.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
20152-5 has no post-bronchodilator version; the label says that the value was taken after a bronchodilator.
Qualitative results, walk distances, the QT interval and scores without a LOINC code are recorded in procedure or note text (rules 22 and 39).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 314979004 | Spirometry reversibility | PROC-001 |
| 29303009 | Electrocardiographic procedure | PROC-002 |
| 395081000119108 | CT of chest without contrast | PROC-003 |
| 31988001 | Flexible fiberoptic laryngoscopy with stroboscopy | PROC-004 |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method | PROC-005 |
| 252478000 | 6-minute walk test | PROC-006, PROC-010 |
| 104184002 | Sputum culture for mycobacterium | PROC-007 |
| 311556008 | Voice therapy regime | PROC-008 |
| 391130000 | Pulmonary rehabilitation program completed | PROC-009 |
| 312681000 | Bone density scan | PROC-011 |
| 713603004 | Advance care planning | PROC-012 |
| 399208008 | Plain X-ray of chest | PROC-013 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 187 | zoster recombinant | IMM-001, 2023-11-06 |
| 115 | Tdap | IMM-002, 2021-04-19 |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | IMM-003, 2026-03-23 |
| 140 | Influenza, split virus, trivalent, PF | IMM-004, 2026-09-14 |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | IMM-005, 2026-09-14 |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | IMM-006, 2026-10-26 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 62 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode MTH mother, DAU natural daughter.
- Units: UCUM throughout. Tablet doses are written as counts of the coded product (unit 1).
