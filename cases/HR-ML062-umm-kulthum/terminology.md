# Terminology — Umm Kulthum

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation visit | ICD-10-CM FY2026 | E05.90 | Thyrotoxicosis, unspecified without thyrotoxic crisis or storm | S; linked to her documented overactive thyroid (D) |
| Problem recorded at the consultation visit, active | ICD-10-CM FY2026 | E05.00 | Thyrotoxicosis with diffuse goiter without thyrotoxic crisis or storm | S; linked to her documented hyperthyroidism (D) and its naming as Graves disease (R) |
| Problem at intake, active | ICD-10-CM FY2026 | H05.833 | Thyroid orbitopathy, bilateral | S; linked to her documented dark glasses (D) and their attribution to Graves eye disease (R) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J02.9 | Acute pharyngitis, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 856457 | propranolol hydrochloride 20 MG Oral Tablet (three times daily for six weeks) |
| 1188426 | carboxymethylcellulose sodium 5 MG/ML Ophthalmic Solution (four times daily) |
| 197941 | methimazole 10 MG Oral Tablet (20 mg, then 10 mg daily) |
| 197942 | methimazole 5 MG Oral Tablet (5 mg daily from twelve weeks) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed for five days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 3016-3, 3024-7, 3053-6 | TSH, free T4, total T3 | m[IU]/L, ng/dL | laboratory |
| 5385-0 | TSH receptor antibody | [IU]/L | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2, 751-8, 718-7, 777-3 | White cells, neutrophils, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6 | ALT, AST, total bilirubin, alkaline phosphatase | U/L, mg/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose, calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total cholesterol, HDL, calculated LDL, triglycerides | mg/dL | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 28998-3, 28999-1 | Hertel exophthalmometry, right and left eye | mm | imaging |
| 44261-6, 55758-7, 70274-6, 75626-2 | PHQ-9, PHQ-2, GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. TSH below the reporting limit is recorded as 0.01. Qualitative results (urine pregnancy test, rapid streptococcal antigen, HPV, hepatitis B and C, HIV and stool immunochemical tests, mammogram, Ishihara color vision) and the clinical activity score, which has no LOINC code, are recorded as narrative.

## Procedures, immunizations, and encounter types

- ECG: SNOMED CT 29303009 (Electrocardiographic procedure), at intake.
- Thyroid ultrasound: SNOMED CT 433175006 (Ultrasonography of thyroid and parathyroid), at the consultation visit.
- Advance care planning: SNOMED CT 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99396 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 140 (influenza, split virus, trivalent, preservative-free) and 43 (hepatitis B, adult, dose 1).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 17, 2026. They do not imply that Umm Kulthum received these diagnoses, tests, or medications during her lifetime.
