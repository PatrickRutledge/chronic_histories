# Terminology — John McCrae

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes checked against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm) on December 19 and 20, 2026; displays are the server's.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | J45.40 | Moderate persistent asthma, uncomplicated | S; linked to his documented childhood asthma, its worsening at university and his month in hospital with bronchitis (D) |
| Active problem | ICD-10-CM FY2026 | Z92.241 | Personal history of systemic steroid therapy | S |
| Active problem | ICD-10-CM FY2026 | Z73.0 | Burn-out | S; echoes his documented workload (D), not a mental disorder |
| Sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | J45.41 | Moderate persistent asthma with (acute) exacerbation | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler (stopped at intake) |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler (step 3, then step 4 from the thirteen-week review) |
| 312615 | prednisone 20 MG Oral Tablet (five days at the sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 777-3, 711-2 | White cells, hemoglobin, platelets, eosinophils | 10*3/uL, g/dL | laboratory |
| 19113-0 | Total IgE | [IU]/mL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 20157-4, 20155-8, 20152-5 | FEV1 before and after bronchodilator, FEV1 percent predicted | L, % | imaging |
| 19926-5, 69970-2 | FEV1/FVC before and after bronchodilator | {ratio} | imaging |
| 96269-6 | FeNO | [ppb] | imaging |
| 19935-6 | Peak expiratory flow | L/min | imaging |
| 82668-5 | Asthma Control Test total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

The PC-PTSD-5 score (1 of 5 at intake) is given in note text only (rule 22).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 127783003 | Spirometry |
| 37968009 | Prick test |
| 399208008 | Plain X-ray of chest |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
