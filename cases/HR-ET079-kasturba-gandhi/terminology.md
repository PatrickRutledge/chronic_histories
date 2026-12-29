# Terminology — Kasturba Gandhi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 29 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active throughout (both_with_link); the reason for the referral (rule 41) | ICD-10-CM | J44.9 | Chronic obstructive pulmonary disease, unspecified | S; one reading of a documented chronic bronchitis (R) |
| Active from intake | ICD-10-CM | Z77.110 | Contact with and (suspected) exposure to air pollution | S; exposure inferred from documented kitchen work |
| Active from intake; resolved at the care-plan review | ICD-10-CM | R63.6 | Underweight | S |
| Active from intake (both_with_link) | ICD-10-CM | Z87.01 | Personal history of pneumonia (recurrent) | S; echoes two documented illnesses (D) |
| Recorded at the sick visit; resolved at the care-plan review | ICD-10-CM | J44.1 | Chronic obstructive pulmonary disease with (acute) exacerbation | S |

No code in F10 to F99 is used; every mood screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | reliever |
| 1487527 | 30 ACTUAT umeclidinium 0.0625 MG/ACTUAT / vilanterol 0.025 MG/ACTUAT Dry Powder Inhaler | long-term treatment from the consultation |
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
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 98130-8 | Diffusion capacity.carbon monoxide/Predicted | % | imaging |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |

Panel: 58410-2 CBC panel - Blood by Automated count.
Vital signs: 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5.
20152-5 has no post-bronchodilator version; the label says that the value was taken after a bronchodilator.
Qualitative results, walk distances and scores without a LOINC code are recorded in procedure or note text (rules 22 and 39).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 314979004 | Spirometry reversibility | PROC-001 |
| 29303009 | Electrocardiographic procedure | PROC-002 |
| 395081000119108 | CT of chest without contrast | PROC-003 |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method | PROC-004 |
| 252478000 | 6-minute walk test | PROC-005, PROC-008 |
| 104184002 | Sputum culture for mycobacterium | PROC-006 |
| 391130000 | Pulmonary rehabilitation program completed | PROC-007 |
| 713603004 | Advance care planning | PROC-009 |
| 399208008 | Plain X-ray of chest | PROC-010 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | IMM-001, 2026-07-20 |
| 135 | Influenza, high-dose, trivalent, PF | IMM-002, 2026-10-05 |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | IMM-003, 2026-10-26 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 281038008 | Geriatric annual health check | Annual wellness visit |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Units: UCUM throughout. Tablet doses are written as counts of the coded product (unit 1).
