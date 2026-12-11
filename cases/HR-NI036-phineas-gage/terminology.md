# Terminology — Phineas Gage

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem; resolved (superseded) at the diagnosis visit | ICD-10-CM FY2026 | R56.9 | Unspecified convulsions | S; anchored to his documented first fits at dinner the day after ploughing |
| Problem recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | G40.209 | Localization-related (focal) (partial) symptomatic epilepsy and epileptic syndromes with complex partial seizures, not intractable, without status epilepticus | S; linked to his documented fits and the retrospective interpretation of post-traumatic epilepsy (R) |
| Healed injury, known at intake (both_with_link) | ICD-10-CM FY2026 | S06.32AS | Contusion and laceration of left cerebrum with loss of consciousness status unknown, sequela | S; linked to the documented injury of 1848 |
| Blind left eye, known at intake (both_with_link) | ICD-10-CM FY2026 | H54.42A5 | Blindness left eye category 5, normal vision right eye | S; linked to his documented loss of sight in the left eye (the category is synthetic) |
| Problem recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | R41.844 | Frontal lobe and executive function deficit | S; linked to Harlow's account and the scholarship on his recovery |
| Problem recorded at the diagnosis visit; resolved | ICD-10-CM FY2026 | T42.6X5A | Adverse effect of other antiepileptic and sedative-hypnotic drugs, initial encounter | S (irritability on levetiracetam) |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | L23.7 | Allergic contact dermatitis due to plants, except food | S (poison oak) |

G40.209 is used for focal epilepsy with focal to bilateral tonic-clonic seizures, because the seizures involve impaired awareness; ICD-10-CM has no separate code for focal to bilateral tonic-clonic seizures. No F code is used: the mild executive weakness is coded R41.844, not as a personality disorder or a mental disorder due to a physiological condition.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 311289 | levetiracetam 500 MG Oral Tablet (emergency department start; tapered) |
| 311288 | levetiracetam 250 MG Oral Tablet (two-week taper) |
| 282401 | lamotrigine 25 MG Oral Tablet (titration, two entries) |
| 198427 | lamotrigine 100 MG Oral Tablet (maintenance) |
| 2173494 | midazolam 50 MG/ML Nasal Spray (5 mg per spray; rescue) |
| 1014314 | triamcinolone acetonide 1 MG/ML Topical Cream (0.1%) |

The emergency department levetiracetam loading dose is named in the notes and not recorded as a medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 711-2, 777-3 | Hemoglobin, white cell count, blood eosinophils, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 1742-6, 1920-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), ALT, AST | mmol/L, mg/dL, mL/min/{1.73_m2}, U/L | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 72172-0 | Montreal Cognitive Assessment total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The MRI, EEG, head CT, neuropsychological testing and the HIV, hepatitis C and hepatitis B screening results are recorded in note text.

## Procedures, immunizations, and encounter types

- Visual acuity testing: SNOMED CT 16830007. Seizure management: 386418001. MRI of brain: 816077007. Electroencephalogram: 54550000. Implementation of seizure management regime: 710768002 (rescue action plan). Advance care planning: 713603004. Neuropsychological testing: 307808008.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99395, 99497, 90715, 90739, 90471 and 90472; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap, at the injury and as the ten-year booster), 140 (influenza), 189 (HepB-CpG, dose 1).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server (tx.fhir.org, ICD-10-CM 2026-04-01 edition) and NLM RxNav on December 11, 2026. They do not imply that Phineas Gage received these diagnoses, tests, or medications during his lifetime.
