# Terminology — Machado de Assis

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem; resolved (superseded) at the diagnosis visit | ICD-10-CM FY2026 | R40.4 | Transient alteration of awareness | S; anchored to his documented "absences" and the witnessed disconnected speech |
| Problem recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | G40.209 | Localization-related (focal) (partial) symptomatic epilepsy and epileptic syndromes with complex partial seizures, not intractable, without status epilepticus | S; linked to his documented epilepsy and the retrospective readings of temporal lobe epilepsy (R) |
| Known at intake; provisional (both_with_link) | ICD-10-CM FY2026 | F80.81 | Childhood onset fluency disorder | S; linked to the disputed historical stutter (R) |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | Z63.4 | Disappearance and death of family member | S; linked to the documented death of his wife |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | B02.9 | Zoster without complications | S |

G40.209 is used for focal epilepsy with focal impaired-awareness seizures and remote focal to bilateral tonic-clonic seizures; ICD-10-CM's "symptomatic" wording does not fit a cause that is unknown, and the choice is left for coding review. F80.81 requires the structured safety assessment. No depressive disorder is coded: the grief is coded Z63.4.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 282401 | lamotrigine 25 MG Oral Tablet (titration) |
| 198427 | lamotrigine 100 MG Oral Tablet (maintenance) |
| 313564 | valacyclovir 1000 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 1742-6, 1920-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), ALT, AST | mmol/L, mg/dL, mL/min/{1.73_m2}, U/L | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 6948-4 | Lamotrigine, serum or plasma (trough) | ug/mL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 2857-1 | PSA | ng/mL | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72172-0 | Montreal Cognitive Assessment total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; the lamotrigine range (2.5 to 15 ug/mL) is a commonly reported laboratory range and is not a therapeutic target. The ECG, EEG and MRI, the C-SSRS screener, the Mini-Cog and Timed Up and Go, and the FIT and hepatitis C tests are recorded in note text.

## Procedures, immunizations, and encounter types

- Electrocardiographic procedure: SNOMED CT 29303009. Seizure management: 386418001. Electroencephalogram: 54550000. MRI of brain: 816077007. Implementation of seizure management regime: 710768002 (written seizure action plan). Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit, and 281038008 (geriatric annual health check) for the subsequent annual wellness visit. Services are named in plain text as HCPCS G0439 and CPT 99497; neither is used as a coded value.
- Immunizations: CVX 115 (Tdap, from his records), 135 (influenza, high dose, two seasons), 187 (recombinant zoster, two doses), 216 (PCV20).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked on December 16, 2026 against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm), with the displays the servers return.
