# Terminology — Arnaq

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem known at intake (both_with_link); resolved at the seven-week review | ICD-10-CM FY2026 | B05.2 | Measles complicated by pneumonia | S; linked to the documented skin eruption and the retrospective measles interpretation (R, possible) |
| Problem recorded at the consultation; resolved at the seven-week review | ICD-10-CM FY2026 | Z28.3 | Underimmunization status | S |
| Problem recorded at the seven-week review; resolved at the completion review | ICD-10-CM FY2026 | Z22.7 | Latent tuberculosis | S |
| History entry recorded at the completion review; active | ICD-10-CM FY2026 | Z86.15 | Personal history of latent tuberculosis infection | S |
| Problem added at the sick visit; resolved | ICD-10-CM FY2026 | T88.1XXA | Other complications following immunization, not elsewhere classified, initial encounter | S (reaction to MMR vaccine) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1665021 | ceftriaxone 1000 MG Injection (in hospital, before the index visit) |
| 248656 | azithromycin 500 MG Oral Tablet (in hospital, before the index visit) |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet (after discharge, before the index visit) |
| 198202 | rifampin 300 MG Oral Capsule (600 mg daily, 120 doses) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed for a week) |

Her levonorgestrel intrauterine device is recorded in the social history and visit text, not as a medication entry, because the schema has no intrauterine route.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2, 718-7, 777-3, 731-0, 711-2 | White cell count, hemoglobin, platelets, lymphocytes, eosinophils | 10*3/uL, g/dL | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1742-6, 1920-8, 1975-2 | ALT, AST, total bilirubin | U/L, mg/dL | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 5334-8 | Rubella virus IgG antibody | [IU]/mL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. Measles PCR and IgM (in hospital), the interferon-gamma release assay, HIV, hepatitis B and hepatitis C tests, urine pregnancy tests, cervical cytology, chlamydia and gonorrhea tests and AUDIT-C are recorded in note text, because their results are qualitative, were drawn between visits, or have no LOINC-coded score in this record.

## Procedures, immunizations, and encounter types

- Plain X-ray of chest: SNOMED CT 399208008. Screening for malignant neoplasm of cervix: 171149006. Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99395, 99497, 96127, 90715 and 90471; CPT is not used as a coded value.
- Immunizations: CVX 140 (influenza, inactivated), 03 (MMR), 115 (Tdap).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Arnaq received these diagnoses, tests, or medications during her lifetime.
