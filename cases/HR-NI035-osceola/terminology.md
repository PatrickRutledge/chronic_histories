# Terminology — Osceola

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem | ICD-10-CM FY2026 | B51.9 | Plasmodium vivax malaria without complication | S; linked to the malaria reported in his last months (R) |
| Active problem, resolved at the eight-week review | ICD-10-CM FY2026 | D64.9 | Anemia, unspecified | S |
| Sick visit, resolved at the twelve-week review | ICD-10-CM FY2026 | J36 | Peritonsillar abscess | S; linked to the documented quinsy |

Quinsy and malaria in 1838 are recorded only as historical claims (CLM-0009, D; CLM-0010, R) and are not coded as his diagnoses; see the editorial resolutions in sources.md.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 847731 | artemether 20 MG / lumefantrine 120 MG Oral Tablet (in hospital, before intake) |
| 904170 | primaquine phosphate 26.3 MG Oral Tablet (15 mg base; 14 days, then three more days) |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet (ten days, sick visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, sick visit) |

Dexamethasone in the emergency department is recorded in the procedure narrative.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | % | laboratory |
| 14804-9 | Lactate dehydrogenase (lactate to pyruvate reaction) | U/L | laboratory |
| 1975-2 | Bilirubin, total | mg/dL | laboratory |
| 4542-7 | Haptoglobin | mg/dL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase | U/L | laboratory |
| 32546-4 | Glucose-6-phosphate dehydrogenase activity in red cells (quantitative) | U/g{Hb} | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |

LOINC 2532-0 (lactate dehydrogenase, method not stated) is inactive on the terminology server, so 14804-9 is used. Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. The malaria smears, rapid malaria antigen tests, state laboratory PCR, rapid streptococcal test, mononucleosis test, abscess culture, and HIV and hepatitis B and C screening results are recorded as narrative, because the schema holds only numeric results.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 392233007 (drainage of peritonsillar abscess) and 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395, 99497 and 99214; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 189 (HepB-CpG, two doses) and 140 (influenza).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server (tx.fhir.org) and NLM RxNav on December 11, 2026. They do not imply that Osceola received these diagnoses, tests, or medications during his lifetime.
