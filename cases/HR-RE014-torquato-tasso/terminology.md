# Terminology — Torquato Tasso

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake, provisional working diagnosis | ICD-10-CM FY2026 | F33.3 | Major depressive disorder, recurrent, severe with psychotic symptoms | S; anchored to his documented fears of persecution and religious scruples from 1575 (D), the earlier psychological suffering (D) and the disputed retrospective readings of his illness (R) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312941 | sertraline 50 MG Oral Tablet (one each morning, weeks 1 to 4; three each morning, 150 mg, from twelve weeks) |
| 312938 | sertraline 100 MG Oral Tablet (one each morning, weeks 4 to 12) |
| 312078 | olanzapine 5 MG Oral Tablet (one at bedtime, weeks 1 to 4) |
| 314154 | olanzapine 10 MG Oral Tablet (one in the early evening from four weeks) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed during the cold) |

The over-the-counter combination cold remedy (dextromethorphan with pseudoephedrine) that he took for two days before the sick visit is described in the note text and not coded as a medication: it was a self-selected product of unknown brand and strength, stopped at that visit, and the teaching point is the interaction, not the product.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2132-9, 2284-8 | Vitamin B12, folate | pg/mL, ng/mL | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. The Mood Disorder Questionnaire, the AIMS and the C-SSRS screener have no LOINC score code in use here and are recorded in note text. TSH keeps the unit m[IU]/L, which the notes print as written; it is the correct UCUM unit (rule 52).

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 40675008 (serologic test for syphilis), 171121004 (HIV screening), 314077000 (drugs of abuse urine screening test), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99395, 99497 and 90471 appear only as plain text in billing notes.
- Immunizations: CVX 115 (Tdap, from his record), 140 (influenza, trivalent).
- No known allergy: SNOMED CT 716186003.
- Family history relationships: HL7 v3 RoleCode MTH (mother), FTH (father).

## Vital signs

LOINC 8302-2 (height), 29463-7 (weight), 39156-5 (BMI), 8480-6 and 8462-4 (blood pressure), 8867-4 (heart rate), 9279-1 (respiratory rate), 8310-5 (temperature), 59408-5 (oxygen saturation), at every visit.
