# Terminology — Max Weber

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | F32.1 | Major depressive disorder, single episode, moderate | S; linked to his documented breakdown after his father's death (D) and the retrospective reading of severe depression (R) |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S; linked to his documented sleeplessness |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | Z63.4 | Disappearance and death of family member | S; linked to his father's documented sudden death after a quarrel |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

G47.00 is used for DSM-5 chronic insomnia disorder comorbid with depression. F32.1 requires the structured safety assessment.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312941 | sertraline 50 MG Oral Tablet |
| 312938 | sertraline 100 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 707251 | sodium chloride 6.5 MG/ML Nasal Spray (as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 1742-6, 1920-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), ALT, AST | mmol/L, mg/dL, mL/min/{1.73_m2}, U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The Insomnia Severity Index (no LOINC code for the total score), sleep-diary figures, STOP-Bang, the Mood Disorder Questionnaire, the C-SSRS screener, the Centor score, the COVID-19 and influenza antigen tests, and the HIV, hepatitis B and hepatitis C tests are recorded in note text.

## Procedures, immunizations, and encounter types

- Education about sleep hygiene behavior: SNOMED CT 439035007. Cognitive behavioral therapy for insomnia: 868185009. Cognitive and behavioral therapy: 228557008. Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit, and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. Services are named in plain text as CPT 99395 and 99497; neither is used as a coded value.
- Immunizations: CVX 140 (influenza, trivalent), 115 (Tdap).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against tx.fhir.org and RxNav on December 19, 2026.
