# Terminology — Maud Lewis

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem | ICD-10-CM FY2026 | M08.09 | Unspecified juvenile rheumatoid arthritis, multiple sites | S; linked to her documented lifelong arthritis (R) and physical differences (D) |
| Presenting problem, resolved at the second visit | ICD-10-CM FY2026 | R29.890 | Loss of height | S |
| Active problem, from the second visit | ICD-10-CM FY2026 | M81.8 | Other osteoporosis without current pathological fracture | S |
| Problem, resolved at the six-week visit | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Problem, resolved at the four-month review | ICD-10-CM FY2026 | D63.8 | Anemia in other chronic diseases classified elsewhere | S |
| Active problem | ICD-10-CM FY2026 | Z59.6 | Low income | S; linked to her documented poverty and home |
| Sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet (over the counter, as needed) |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 801663 | cholecalciferol 0.05 MG Oral Tablet (2000 units) |
| 282465 | calcium carbonate 1250 MG Oral Tablet |
| 105585 | methotrexate 2.5 MG Oral Tablet (15 mg weekly) |
| 310410 | folic acid 1 MG Oral Tablet |
| 705824 | 100 ML zoledronic acid 0.05 MG/ML Injection (5 mg yearly) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), C-reactive protein | mm/h, mg/L | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1751-7, 6768-6 | ALT, albumin, alkaline phosphatase | U/L, g/dL | laboratory |
| 17861-6, 62292-8, 2731-8 | Calcium, 25-hydroxyvitamin D (D2+D3), intact PTH | mg/dL, ng/mL, pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 11572-5, 33935-8 | Rheumatoid factor, anti-CCP IgG antibody | [IU]/mL, U/mL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 38267-1, 38263-0, 38264-8 | DXA T-scores: lumbar spine, femoral neck, total hip | {T-score} | imaging |
| 75842-5 | Clinical Disease Activity Index (CDAI) | {score} | survey |
| 75874-8 | HAQ Disability Index total score | {score} | survey |
| 72514-3 | Pain severity 0 to 10 | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores without a LOINC code used here (FRAX, Timed Up and Go, AUDIT-C at the preventive visit) are given in note text. Hepatitis B and C serologies, the HIV test, the HPV test, the FIT, and rapid influenza and COVID-19 tests are qualitative and given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 713027003 | Plain X-ray of hand (both hands and wrists) |
| 413841000119101 | Dual energy X-ray absorptiometry of bone of hip joint region and bone of spine |
| 726548004 | Dual energy X-ray absorptiometry of bone of lateral spine (vertebral fracture assessment) |
| 399208008 | Plain X-ray of chest |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (two doses) |
| 115 | Tdap |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |
| 185345009 | Encounter for symptom | Sick visit |

Allergy assertion: SNOMED CT 716186003 No known allergy.

All codes were checked against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm) on December 16, 2026.
