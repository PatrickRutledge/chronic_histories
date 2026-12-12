# Terminology — Michihiko Hachiya

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem known at intake | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Problem known at intake | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| Presenting problem; resolved (superseded) at the consultation visit | ICD-10-CM FY2026 | H53.8 | Other visual disturbances | S |
| Problem recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | H26.8 | Other specified cataract | S; linked to his documented exposure |
| Same problem, second coding | SNOMED CT | 15639481000119102 | Bilateral posterior subcapsular cataract | S |
| Survivor status, known at intake (both_with_link) | ICD-10-CM FY2026 | Z91.89 | Other specified personal risk factors, not elsewhere classified | S; linked to his documented exposure and wounds |
| Same problem, second coding | SNOMED CT | 122866006 | Exposure to ionizing radiation | S |
| Former smoker, known at intake (both_with_link) | ICD-10-CM FY2026 | Z87.891 | Personal history of nicotine dependence | S; echoes the documented remark of 1945 |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | T46.4X5A | Adverse effect of angiotensin-converting-enzyme inhibitors, initial encounter | S |

ICD-10-CM has no code for radiation cataract or for survival of a nuclear explosion; see the editorial resolutions in sources.md for the choices.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 314076 | lisinopril 10 MG Oral Tablet (stopped for cough) |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 1376336 | prednisolone acetate 10 MG/ML Ophthalmic Suspension (1%, four-week postoperative taper) |
| 979492 | losartan potassium 50 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 2093-3, 13457-7, 2085-9, 2571-8 | Total cholesterol, LDL cholesterol (calculated), HDL cholesterol, triglycerides | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 43583-4 | Lipoprotein(a) | nmol/L | laboratory |
| 2857-1 | Prostate-specific antigen | ng/mL | laboratory |
| 79892-6, 79893-4 | Intraocular pressure, right and left eye | mm[Hg] | imaging |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 102017-1 | PC-PTSD-5 score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The ECG, echocardiogram, calcium score, chest radiograph, low-dose CT, upper endoscopy, visual acuity, ankle-brachial index and the PREVENT estimates are recorded in note text or as procedures.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): 268400002 (12 lead ECG), 40701008 (echocardiography), 426005005 (cardiac computed tomography for calcium scoring), 401306006 (phacoemulsification of lens and insertion of intraocular lens), 399208008 (plain X-ray of chest), 713548006 (low dose computed tomography of thorax), 445982009 (endoscopy and biopsy of upper gastrointestinal tract), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99396 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 216 (PCV20), 187 (recombinant zoster, two doses), 140 (influenza).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

All codes were checked on December 11, 2026 against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm), and the displays above are the ones the servers returned.
