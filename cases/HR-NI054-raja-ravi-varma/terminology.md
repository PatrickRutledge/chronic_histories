# Terminology — Raja Ravi Varma

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; linked to his documented diabetes in his last years (D) |
| Known at intake | ICD-10-CM FY2026 | E78.5 | Hyperlipidemia, unspecified | S |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | Z63.4 | Disappearance and death of family member | S; linked to his documented grief after his brother's death (D) |
| Intake finding; resolved (not confirmed) at the care-plan review | ICD-10-CM FY2026 | R80.9 | Proteinuria, unspecified | S |
| Recorded at the sick visit; resolved at the care-plan review (both_with_link) | ICD-10-CM FY2026 | L02.434 | Carbuncle of left upper limb | S; linked to his documented carbuncle on the left shoulder (D) |

No problem has an ICD-10-CM code from F10 to F99 and every PHQ-9 is below 10, so no safety assessment is required. L02.434 is used for the back of the shoulder, which ICD-10-CM indexes to the upper limb.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861007 | metformin hydrochloride 500 MG Oral Tablet (before intake) |
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet (1,000 mg, then 2,000 mg) |
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector (10 units titrated to 18, then 8 units, then stopped) |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 2619152 | 0.25 MG, 0.5 MG Dose 3 ML semaglutide 0.68 MG/ML Pen Injector |
| 2398841 | 3 ML semaglutide 1.34 MG/ML Pen Injector (1 mg dose) |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0, 98979-8 | Sodium, potassium, glucose, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 1751-7 | ALT, AST, albumin | U/L, g/dL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use the nine LOINC codes 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5. GAD65 antibodies, C-peptide, the wound culture, the screening serologies, the interferon-gamma release assay, the FIT, the glucose monitor reports and the DDS-2 are given in note text.

## Procedures (SNOMED CT)

| Code | Display | Visit |
|---|---|---|
| 20067007 | Ocular fundus photography | Twelve-week review |
| 713603004 | Advance care planning | Preventive visit |
| 446403000 | Incision and drainage of abscess of skin | Sick visit |
| 401294003 | Wound microscopy, culture and sensitivities | Sick visit |

## Encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (preventive_adult) |
| 185345009 | Encounter for symptom | Sick visit |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 189 | HepB-CpG |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| v3 RoleCode | BRO | brother |

Codes were checked against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm) on December 19, 2026.
