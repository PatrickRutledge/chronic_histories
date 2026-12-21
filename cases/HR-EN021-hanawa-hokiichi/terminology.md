# Terminology — Hanawa Hokiichi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake; a reason for the referral | ICD-10-CM FY2026 | H54.0X45 | Blindness right eye category 4, blindness left eye category 5 | S; anchored to his documented blindness after a childhood illness (D) |
| Diagnosis at intake; a reason for the referral | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S |
| Problem recorded at intake | ICD-10-CM FY2026 | E78.5 | Hyperlipidemia, unspecified | S |
| Problem recorded at intake | ICD-10-CM FY2026 | E66.3 | Overweight | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | L03.115 | Cellulitis of right lower limb | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet (one with the evening meal at intake; two, 1000 mg, from the two-week review) |
| 617311 | atorvastatin 40 MG Oral Tablet (daily from intake) |
| 309114 | cephalexin 500 MG Oral Capsule (four times a day for 7 days from the sick visit) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 2345-7 | Glucose (random, sick visit) | mg/dL | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8 | ALT, AST | U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 55758-7 | PHQ-2 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). The TSH unit m[IU]/L prints as "mIU/L" in the notes. The DDS-2, Memory Impairment Screen, whispered-voice test, Timed Up and Go, FIB-4 index and DXA T-scores appear in note text only.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 401191002 | Diabetic foot examination (at diagnosis) |
| 698610002 | Education about self management of diabetes (ten hours between intake and the three-month review) |
| 713603004 | Advance care planning (wellness visit) |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 185345009 | Encounter for symptom (sick visit) |
| 281038008 | Geriatric annual health check (subsequent annual wellness visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap (from his record) |
| 135 | Influenza, high-dose, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (dose 1 of 2) |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |

Billing codes (CPT 99214, HCPCS G0439, CPT 99497) appear only as plain text in billing notes. All codes were checked against tx.fhir.org and RxNav on December 20, 2026.
