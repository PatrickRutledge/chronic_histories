# Terminology — Edward Lear

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | G40.209 | Localization-related (focal) (partial) symptomatic epilepsy and epileptic syndromes with complex partial seizures, not intractable, without status epilepticus | S; linked to his documented epilepsy from the age of five and the retrospective reading of complex partial seizures (R) |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | F33.1 | Major depressive disorder, recurrent, moderate | S; linked to his documented low spells, "the Morbids" (R) |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | J45.30 | Mild persistent asthma, uncomplicated | S; linked to his documented asthma and bronchitis |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | J45.31 | Mild persistent asthma with (acute) exacerbation | S |

G40.209 is used for focal epilepsy with focal aware, focal impaired-awareness and focal to bilateral tonic-clonic seizures of unknown cause; ICD-10-CM's "symptomatic" wording does not fit, and the choice is left for coding review. F33.1 requires the structured safety assessment.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312941 | sertraline 50 MG Oral Tablet |
| 312938 | sertraline 100 MG Oral Tablet |
| 809987 | lacosamide 100 MG Oral Tablet |
| 809992 | lacosamide 150 MG Oral Tablet |
| 2173494 | midazolam 50 MG/ML Nasal Spray (5 mg in 0.1 mL; rescue for clusters) |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler (as needed, then maintenance and reliever) |
| 312615 | prednisone 20 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 711-2, 777-3 | Hemoglobin, white cell count, eosinophils, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 1742-6, 1920-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), ALT, AST | mmol/L, mg/dL, mL/min/{1.73_m2}, U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 20157-4, 20152-5, 19926-5 | FEV1 before bronchodilator, FEV1 percent predicted, FEV1/FVC | L, %, {ratio} | imaging |
| 20155-8, 69970-2 | FEV1 and FEV1/FVC after bronchodilator | L, {ratio} | imaging |
| 19935-6 | Peak expiratory flow | L/min | imaging |
| 82668-5 | Asthma Control Test total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; spirometry uses GLI Global race-neutral lower limits of normal; the peak flow lower limit is 80 percent of his personal best. The ECGs, EEG and MRI, the C-SSRS screener, the Mood Disorder Questionnaire, the COVID-19 and influenza antigen tests, and the FIT, HIV, hepatitis B and hepatitis C tests are recorded in note text.

## Procedures, immunizations, and encounter types

- Electrocardiographic procedure: SNOMED CT 29303009 (three ECGs). Spirometry: 127783003. Seizure management: 386418001. Electroencephalogram: 54550000. MRI of brain: 816077007. Implementation of seizure management regime: 710768002 (written seizure action plan and detection watch). Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit, and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. Services are named in plain text as CPT 99396 and 99497; neither is used as a coded value.
- Immunizations: CVX 140 (influenza, trivalent, two seasons), 216 (PCV20), 115 (Tdap).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against tx.fhir.org and RxNav on December 19, 2026.
