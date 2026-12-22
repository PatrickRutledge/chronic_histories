# Terminology — Guy de Maupassant

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | R51.9 | Headache, unspecified | S; anchored to his documented syphilis and the pupil abnormality and headaches that followed (D, R) |
| Diagnosis at the consultation | ICD-10-CM FY2026 | A52.17 | General paresis | S; anchored to the documented general paralysis of his last years (D) and its modern reading as late neurosyphilis (R) |
| Problem recorded at intake | ICD-10-CM FY2026 | F32.1 | Major depressive disorder, single episode, moderate | S |
| Problem recorded at intake | ICD-10-CM FY2026 | F19.10 | Other psychoactive substance abuse, uncomplicated | S; anchored to his documented ether use (D); DSM-5-TR other (or unknown) substance use disorder, mild |
| Problem recorded at intake | ICD-10-CM FY2026 | H57.02 | Anisocoria | S; anchored to the documented pupil abnormality (R) and eye trouble (D) |
| Problem added at the three-month review | ICD-10-CM FY2026 | Z29.81 | Encounter for HIV pre-exposure prophylaxis | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312941 | sertraline 50 MG Oral Tablet (half a tablet for a week, then one daily; intake to the end of treatment) |
| 312938 | sertraline 100 MG Oral Tablet (one daily from the end of treatment) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets as needed, no more than 3,000 mg a day and on no more than 10 days a month) |
| 863538 | penicillin G potassium 1000000 UNT/ML Injectable Solution (24 mL, 24 million units, a day by continuous infusion for 14 days; written in mL because units have no plain UCUM display) |
| 476556 | emtricitabine 200 MG / tenofovir disoproxil fumarate 300 MG Oral Tablet (one daily for PrEP from the three-month review; dose unit "1") |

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
| 3016-3 | TSH | m[IU]/L | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 72172-0 | MoCA total score (French version) | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |
| 82667-7 | DAST-10 | {score} | survey |

TSH keeps the unit m[IU]/L, which the note generator prints as written (rule 52); it is the unit the model records use. The C-SSRS screener and the Mood Disorder Questionnaire are reported in note text only. Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 84728005 | Neurological examination (intake) |
| 104334001 | Treponema pallidum antibody confirmatory test (TP-PA, reactive) |
| 171121004 | HIV screening (negative at intake, at the start of PrEP and after three months on it) |
| 171122006 | Hepatitis B screening (immune from vaccination) |
| 413107006 | Hepatitis C screening (negative) |
| 398452009 | Chlamydia trachomatis nucleic acid assay (negative) |
| 398381009 | Neisseria gonorrhoeae nucleic acid detection (negative) |
| 36228007 | Ophthalmic examination and evaluation (dilated eye examination) |
| 16327691000119101 | MRI of brain with contrast (with MR angiography) |
| 277762005 | Lumbar puncture |
| 425196008 | Insertion of peripherally inserted central catheter |
| 424606007 | Removal of peripherally inserted central catheter |
| 713144002 | Motivational interviewing technique |
| 713603004 | Advance care planning |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 185345009 | Encounter for symptom (sick visit) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |

## Family history (HL7 RoleCode)

| Code | Display |
|---|---|
| BRO | brother |
| MTH | mother |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 43 | Hep B, adult (from his record) |
| 115 | Tdap (from his record) |
| 140 | Influenza, split virus, trivalent, PF |
