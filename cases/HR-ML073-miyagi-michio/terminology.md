# Terminology — Miyagi Michio

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake; reason for the referral | ICD-10-CM FY2026 | H54.0X55 | Blindness right eye category 5, blindness left eye category 5 | S; anchored to his documented childhood eye disease and blindness (D) |
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | G47.9 | Sleep disorder, unspecified | S |
| Problem recorded at intake | ICD-10-CM FY2026 | Z91.81 | History of falling | S; not a claim about his falls in life |
| Diagnosis at the consultation visit | ICD-10-CM FY2026 | G47.24 | Circadian rhythm sleep disorder, free running type | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1049909 | diphenhydramine hydrochloride 25 MG Oral Capsule (over the counter on bad nights before intake; stopped at intake) |
| 199425 | melatonin 1 MG Oral Tablet (half a tablet, 0.5 mg, at 9 pm from the consultation visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (one or two as needed, no more than 3,000 mg a day, for the cold) |

Tasimelteon 20 mg is named in the plan as the alternative and was not prescribed, so it carries no code.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose, calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 55758-7 | PHQ-2 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). The TSH unit m[IU]/L prints as "mIU/L" in the notes. The Epworth Sleepiness Scale and the STEADI tests have no LOINC code used here and appear in note text only; the urine 6-sulfatoxymelatonin results appear in the procedure displays and note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 1149129000 | Evaluation of sleep pattern using actigraphy (diagnostic 21 days after intake; repeat two weeks before the three-month review) |
| 252577008 | Pure tone audiometry (preventive visit) |
| 713603004 | Advance care planning (preventive visit) |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 185345009 | Encounter for symptom (sick visit) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap (from his record) |
| 140 | Influenza, split virus, trivalent, PF |
| 187 | zoster recombinant (dose 1 of 2) |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | NFTH | natural father (family history) |

Billing codes (CPT 99213, 99396, 99497, 90471, 90472, 92552) appear only as plain text in billing notes. All codes were checked against tx.fhir.org and RxNav on December 20, 2026.
