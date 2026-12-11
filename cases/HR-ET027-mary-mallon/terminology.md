# Terminology — Mary Mallon

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting finding (carriage suspected); resolved (superseded) at the consultation | ICD-10-CM FY2026 | Z22.0 | Carrier of typhoid | S; linked to her documented identification as a healthy carrier |
| Problem recorded at the consultation (both_with_link) | ICD-10-CM FY2026 | Z22.0 | Carrier of typhoid | S; linked to her documented carriage and the retrospective gallbladder interpretation |
| Problem recorded at the consultation | ICD-10-CM FY2026 | K80.20 | Calculus of gallbladder without cholecystitis without obstruction | S; whether she had gallstones is not documented |
| Problem known at intake | ICD-10-CM FY2026 | Z56.89 | Other problems related to employment | S; anchored to the documented restriction of her work |
| Problem added at the sick visit; resolved | ICD-10-CM FY2026 | K52.1 | Toxic gastroenteritis and colitis | S (antibiotic-associated diarrhea) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197512 | ciprofloxacin 750 MG Oral Tablet (28-day course) |

Loperamide, allowed as needed at the sick visit, is named in the note and not recorded as a medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1742-6, 1920-8, 6768-6, 1975-2 | ALT, AST, alkaline phosphatase, total bilirubin | U/L, mg/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. Stool cultures and susceptibility results, the *C. difficile* test, pregnancy, HPV, HIV, hepatitis B and hepatitis C tests and AUDIT-C are recorded in note text, because their results are not numeric or have no LOINC-coded score in this record.

## Procedures, immunizations, and encounter types

- Stool culture: SNOMED CT 117028002. Ultrasonography of abdomen (right upper quadrant): 45036003. Clostridium difficile assay: 72415005. Human papillomavirus DNA detection: 35904009. Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99395, 99497, 96127, 90715, 90739, 90471 and 90472; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 189 (HepB-CpG, doses 1 and 2), 140 (influenza), 309 (COVID-19 mRNA).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Mary Mallon received these diagnoses, tests, or medications during her lifetime.
