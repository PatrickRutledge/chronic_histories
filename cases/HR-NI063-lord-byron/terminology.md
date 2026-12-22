# Terminology — Lord Byron

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem at intake, provisional, resolved at the consultation | ICD-10-CM FY2026 | F39 | Unspecified mood [affective] disorder | S; anchored to his journal of early 1821 (D) |
| Problem at intake | ICD-10-CM FY2026 | F50.89 | Other specified eating disorder | S; anchored to documented abstinence and purgatives (D) and the retrospective reading (R) |
| Problem at intake | ICD-10-CM FY2026 | Q66.01 | Congenital talipes equinovarus, right foot | S; anchored to the documented right-foot deformity (D) and its reading as clubfoot (R) |
| Problem at intake, resolved at two weeks | ICD-10-CM FY2026 | E87.6 | Hypokalemia | S |
| Diagnosis at the consultation | ICD-10-CM FY2026 | F31.81 | Bipolar II disorder | S; anchored to his journal (D) and the retrospective reading (R) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | L23.7 | Allergic contact dermatitis due to plants, except food | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet (one daily for two weeks) |
| 282401 | lamotrigine 25 MG Oral Tablet (25 mg, then 50 mg daily, weeks 1 to 4) |
| 198427 | lamotrigine 100 MG Oral Tablet (week 5) |
| 198429 | lamotrigine 200 MG Oral Tablet (daily from week 6) |
| 861495 | clobetasol propionate 0.5 MG/ML Topical Cream (0.05%, twice daily for up to two weeks) |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet (at bedtime as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 19123-9, 2777-1 | Magnesium, phosphate | mg/dL | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 1751-7 | AST, ALT, albumin | U/L, g/dL | laboratory |
| 2324-2 | GGT | U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The Mood Disorder Questionnaire, the C-SSRS screener and the full AUDIT are recorded in note text. HIV, hepatitis C and hepatitis B results are qualitative and appear as procedures. TSH keeps the unit m[IU]/L, the correct UCUM unit, which the notes print as written. The clobetasol dose uses the UCUM annotation {application}.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 426311001 (plain X-ray of right foot), 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99395, 99497, 99213, 99214 and 90471 appear only as plain text in billing notes.
- Immunizations: CVX 115 (Tdap, from his record), 140 (influenza, trivalent).
- No known allergy: SNOMED CT 716186003.
- Family history relationships: HL7 v3 RoleCode FTH, MTH, MGRFTH.

## Vital signs

LOINC 8302-2 (height), 29463-7 (weight), 39156-5 (BMI), 8480-6 and 8462-4 (blood pressure), 8867-4 (heart rate), 9279-1 (respiratory rate), 8310-5 (temperature), 59408-5 (oxygen saturation), at every visit.
