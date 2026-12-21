# Terminology — Sarah Bernhardt

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org `CodeSystem/$lookup`; RxNorm through RxNav (`rxcui.json` with search=0 and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Diagnosis at intake, resolved at the three-week review after the knee replacement | ICD-10-CM FY2026 | M17.31 | Unilateral post-traumatic osteoarthritis, right knee | S; linked to the documented knee injury on stage and the years of pain (D); not her historical diagnosis, which is unknown (R) |
| Functional problem at intake, active throughout; the active reason for the referral | ICD-10-CM FY2026 | R26.2 | Difficulty in walking, not elsewhere classified | S; linked to the documented years of pain (D) |
| Status recorded at the three-week review, active | ICD-10-CM FY2026 | Z96.651 | Presence of right artificial knee joint | S |
| Problem added at the sick visit, resolved at the wellness visit | ICD-10-CM FY2026 | J04.0 | Acute laryngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (1000 mg up to three times a day, from intake) |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel (1% gel, 4 g four times a day to the right knee, intake to surgery) |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet (twice daily for 35 days after surgery) |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet (as needed for ten days after discharge) |

Triamcinolone acetonide 40 mg (RxNorm 1085754, triamcinolone acetonide 40 MG/ML Injectable Suspension, verified) was given once into the knee at the consultation; it is recorded in the procedure PROC-003 and not as a medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7 | Sodium, potassium, glucose | mmol/L, mg/dL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 4537-7 | ESR (Westergren) | mm/h | laboratory |
| 1988-5 | C reactive protein | mg/L | laboratory |
| 72514-3 | Pain severity, 0 to 10 numeric rating (right knee pain) | {score} | survey |
| 82332-8 | Total interval score [KOOSJR] | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 72233-0 | Total score [Mini-Cog] | {score} | survey |

The Timed Up and Go test, the joint fluid analysis and cultures, and the bone density T-scores and FRAX risks appear only in note and procedure text.

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures and encounters (SNOMED CT)

| Code | Display |
|---|---|
| 1290407002 | Plain X-ray of knee region |
| 281810004 | Aspiration of knee joint |
| 301877006 | Injection of steroid into knee joint |
| 609588000 | Total knee replacement |
| 312681000 | Bone density scan |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 135 | Influenza, high-dose, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| MTH | mother |
| SON | natural son |
