# Terminology — Anandi Gopal Joshi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the results visit | ICD-10-CM FY2026 | R05.2 | Subacute cough | S; timing linked to the fevers, chills and cough she described in letters in July 1886 |
| Problem recorded at the results visit, active at the end of the episode | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to her documented consumption (D) |
| Problem at intake | ICD-10-CM FY2026 | D50.9 | Iron deficiency anemia, unspecified | S |
| Problem at intake | ICD-10-CM FY2026 | R63.6 | Underweight | S |
| Social need at intake | ICD-10-CM FY2026 | Z59.7 | Insufficient social insurance and welfare support | S |
| Problem added at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | L27.0 | Generalized skin eruption due to drugs and medicaments taken internally | S |
| Second code on the same problem | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet (one tablet daily from intake) |
| 197832 | isoniazid 300 MG Oral Tablet (one tablet daily) |
| 198201 | rifampin 150 MG Oral Capsule (three capsules daily) |
| 198181 | pyrazinamide 500 MG Oral Tablet (two tablets daily for eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (two tablets daily for two weeks) |
| 639566 | vitamin B6 50 MG Oral Tablet (pyridoxine, daily with isoniazid) |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet (daily for up to two weeks) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3, 711-2 | Hemoglobin, MCV, white cells, platelets, eosinophils | g/dL, fL, 10*3/uL | laboratory |
| 2276-4, 2498-4, 2500-7, 2502-3 | Ferritin, serum iron, iron binding capacity, transferrin saturation | ng/mL, ug/dL, % | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 2160-0, 98979-8, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), glucose | mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. The intake ferritin of 24 ng/mL is inside the laboratory range and flagged normal, but with a transferrin saturation of 7 percent during active infection it indicates iron deficiency; the notes explain this. Qualitative results (acid-fast smears, Xpert MTB/RIF Ultra, molecular resistance testing, cultures and susceptibility, HIV, hepatitis B and C, pregnancy test, cervical cytology, chlamydia and gonorrhea testing, color vision plates) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Chest X-ray: SNOMED CT 399208008 (Plain X-ray of chest), at intake.
- Cervical cytology: SNOMED CT 439958008 (Sampling of cervix for Papanicolaou smear).
- Advance care planning: SNOMED CT 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 165 (HPV9, dose 1) and 140 (influenza, split virus, trivalent, preservative-free).
- No known allergy: SNOMED CT 716186003.
- Family history relationship: HL7 v3 RoleCode SON (natural son).

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server (tx.fhir.org) and NLM RxNav on December 11, 2026. They do not imply that Anandi Gopal Joshi received these diagnoses, tests, or medications during her lifetime.
