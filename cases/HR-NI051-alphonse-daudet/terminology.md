# Terminology — Alphonse Daudet

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | R26.0 | Ataxic gait | S; anchored to his documented syphilis in youth and early symptoms (D) |
| Diagnosis at the consultation | ICD-10-CM FY2026 | A52.11 | Tabes dorsalis | S; anchored to Charcot's documented diagnosis of 1884 (D) and the modern reading of it as late neurosyphilis (R) |
| Problem recorded at intake | ICD-10-CM FY2026 | G89.29 | Other chronic pain | S; anchored to the documented attacks of brief boring pain (D) |
| Problem recorded at intake | ICD-10-CM FY2026 | R39.14 | Feeling of incomplete bladder emptying | S; anchored to the documented early urinary symptoms (D) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | S93.491A | Sprain of other ligament of right ankle, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310431 | gabapentin 300 MG Oral Capsule (built up to one three times daily over a week; intake to the end of treatment) |
| 310433 | gabapentin 600 MG Oral Tablet (one three times daily from the end of treatment) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets as needed, no more than 3,000 mg a day) |
| 863538 | penicillin G potassium 1000000 UNT/ML Injectable Solution (4 mL, 4 million units, intravenously every 4 hours for 14 days) |
| 197805 | ibuprofen 400 MG Oral Tablet (one three times daily with food for up to five days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 31147-2 | RPR titer (serum) | {titer} | laboratory |
| 31146-4 | VDRL titer (CSF) | {titer} | laboratory |
| 806-0 | CSF white cells (manual count) | /uL | laboratory |
| 2880-3 | CSF protein | mg/dL | laboratory |
| 2342-4 | CSF glucose | mg/dL | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 751-8, 777-3 | Hemoglobin, white cells, neutrophils, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium, glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6 | AST, ALT | U/L | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 98856-8 | Post-void residual by bladder ultrasound | mL | imaging |
| 72514-3 | Pain score, 0 to 10 numeric rating | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 104334001 | Treponema pallidum antibody confirmatory test (TP-PA, reactive) |
| 171121004 | HIV screening (negative) |
| 171122006 | Hepatitis B screening (not immune) |
| 413107006 | Hepatitis C screening (negative) |
| 277762005 | Lumbar puncture |
| 425196008 | Insertion of peripherally inserted central catheter |
| 424606007 | Removal of peripherally inserted central catheter |
| 426721006 | Plain X-ray of right ankle |
| 713603004 | Advance care planning |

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
| 189 | HepB-CpG (two doses) |
| 140 | Influenza, split virus, trivalent, PF |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |

Billing codes (CPT 99396, 99497, 90471, 73610; HCPCS L1906) appear only as plain text in billing notes. All codes were checked against tx.fhir.org and RxNav on December 19, 2026.
