# Terminology — Miles Davis

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; linked to the documented diabetes and daily insulin |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Presenting problem, resolved at the second visit | ICD-10-CM FY2026 | M25.559 | Pain in unspecified hip | S |
| Active problem, from the second visit | ICD-10-CM FY2026 | M76.00 | Gluteal tendinitis, unspecified hip | S |
| Active problem | ICD-10-CM FY2026 | Z96.649 | Presence of unspecified artificial hip joint | S; linked to the documented hip operations (side not documented) |
| History of stroke of unknown type, resolved at the second visit | ICD-10-CM FY2026 | Z86.79 | Personal history of other diseases of the circulatory system | S; linked to the documented stroke |
| Active problem, from the second visit | ICD-10-CM FY2026 | Z86.73 | Personal history of transient ischemic attack (TIA), and cerebral infarction without residual deficits | S; linked to the documented stroke |
| Problem in remission | ICD-10-CM FY2026 | F11.21 | Opioid dependence, in remission | S; linked to the documented heroin use |
| Problem in remission | ICD-10-CM FY2026 | F14.21 | Cocaine dependence, in remission | S; linked to the documented cocaine use |

The reported sickle cell anemia (CLM-0011, R) and the avascular necrosis interpretation (CLM-0014, R) are not coded as problems.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector (28 units to the six-week visit, then 24 units) |
| 2619152 | 0.25 MG, 0.5 MG Dose 3 ML semaglutide 0.68 MG/ML Pen Injector (0.25 mg for four weeks, then 0.5 mg) |
| 617311 | atorvastatin 40 MG Oral Tablet (to the six-week visit) |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 314076 | lisinopril 10 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet (from the second visit) |
| 310965 | ibuprofen 200 MG Oral Tablet (over the counter; stopped at intake) |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel |
| 2180666 | glucagon 3 MG Nasal Powder |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 15069-8 | Fructosamine | umol/L | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose | various | laboratory |
| 2093-3, 13457-7, 2085-9, 2571-8 | Total cholesterol, LDL (calculated), HDL, triglycerides | mg/dL | laboratory |
| 43583-4 | Lipoprotein(a) | nmol/L | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 718-7, 6690-2, 777-3, 787-2 | Hemoglobin, white cells, platelets, MCV | g/dL, 10*3/uL, fL | laboratory |
| 1742-6, 1920-8 | ALT, AST | U/L | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 4537-7 | ESR (Westergren) | mm/h | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 55758-7, 44261-6 | PHQ-2, PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |
| 72172-0 | MoCA | {score} | survey |
| 82323-7 | HOOS JR total interval score | {score} | survey |

Reference ranges are typical adult male ranges. Continuous glucose monitor metrics (time in range, time below range, GMI), the C-SSRS screener, the FIB-4 index, and the qualitative FIT, hepatitis B, hepatitis C and HIV results are recorded as narrative.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 783628002 (plain X-ray of hip), 816077007 (MRI of brain) and 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. No sick visit (recent-death rule). The services are named in plain text as CPT 99396 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 216 (PCV20), 187 (zoster recombinant, dose 1), 140 (inactivated influenza) and 303 (RSV, adjuvanted RSVpreF3).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The five visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.
