# Terminology — King Sejong

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | H53.8 | Other visual disturbances | S; echoes his documented blurred, painful eyes (D) |
| Problem at intake | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; echoes his documented thirst (D), read by modern writers as diabetes (R, possible) |
| Problem recorded at the consultation | ICD-10-CM FY2026 | E11.3412 | Type 2 diabetes mellitus with severe nonproliferative diabetic retinopathy with macular edema, left eye | S |
| Second code on the same problem | ICD-10-CM FY2026 | E11.3391 | Type 2 diabetes mellitus with moderate nonproliferative diabetic retinopathy without macular edema, right eye | S |
| Problem at intake | ICD-10-CM FY2026 | E66.811 | Obesity, class 1 | S; echoes the documented remark about his weight (D) |
| Second code on the same problem | ICD-10-CM FY2026 | Z68.31 | Body mass index [BMI] 31.0-31.9, adult | S |
| Problem at intake | ICD-10-CM FY2026 | E78.2 | Mixed hyperlipidemia | S |
| Problem recorded at the consultation | ICD-10-CM FY2026 | H04.123 | Dry eye syndrome of bilateral lacrimal glands | S; echoes his documented gritty eyes (D) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | L02.212 | Cutaneous abscess of back [any part, except buttock and flank] | S; echoes his documented back swellings (D) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet (titrated to four tablets, 2000 mg, with the evening meal) |
| 617311 | atorvastatin 40 MG Oral Tablet (one daily) |
| 1188426 | carboxymethylcellulose sodium 5 MG/ML Ophthalmic Solution (preservative-free; one drop four times a day and as needed) |
| 2619152 | 0.25 MG, 0.5 MG Dose 3 ML semaglutide 0.68 MG/ML Pen Injector (0.25 mg weekly for four weeks, then 0.5 mg weekly) |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet (twice daily for seven days) |

Aflibercept 2 mg is recorded as a procedure at the retina clinic, not as a medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2345-7, 2951-2, 2823-3, 2160-0, 98979-8 | Glucose, sodium, potassium, creatinine, eGFR (CKD-EPI 2021) | mg/dL, mmol/L, mL/min/{1.73_m2} | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 2093-3, 13457-7, 2085-9, 2571-8 | Total cholesterol, LDL cholesterol (calculated), HDL cholesterol, triglycerides | mg/dL | laboratory |
| 1742-6, 1920-8 | ALT, AST | U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 79876-9, 79877-7 | Best-corrected visual acuity, right and left eye (ETDRS letters) | {letters} | imaging |
| 57109-1 | Macular central subfield thickness by OCT (one observation per eye, labeled right or left) | um | imaging |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. Qualitative results (urine ketones, HIV, hepatitis B and C, wound culture, FIT) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Diabetic foot examination: SNOMED CT 401191002, at intake.
- Dilated retina examination: SNOMED CT 36228007 (Ophthalmic examination and evaluation), at the consultation.
- OCT of the macula: SNOMED CT 700070005 (Optical coherence tomography of retina), at the consultation.
- Intravitreal aflibercept 2 mg, left eye: SNOMED CT 1004045004 (Intravitreal injection of anti-vascular endothelial growth factor), five injections every four weeks at the retina clinic.
- Incision and drainage of the back abscess: SNOMED CT 446403000 (Incision and drainage of abscess of skin), at the sick visit.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99396, 99497, 99214 and 10060; CPT is not used as a coded value.
- Immunizations: CVX 140 (Influenza, split virus, trivalent, PF), 216 (PCV20), and 189 (HepB-CpG, dose 1 of 2).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.
