# Terminology — Maurice Ravel

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved when the syndrome was named | ICD-10-CM FY2026 | R47.01 | Aphasia | S; anchored to his language signs (R, D) |
| Active from intake | ICD-10-CM FY2026 | R48.2 | Apraxia | S; anchored to his loss of swimming and right-hand difficulty (D) |
| Active from intake | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S; anchored to documented insomnia (D) |
| Active from intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; anchored to documented chain smoking (D) |
| Added at the consultation, provisional | ICD-10-CM FY2026 | G31.09 | Other frontotemporal neurocognitive disorder | S; anchored to the debated retrospective diagnoses (R) |
| Added at the sick visit, resolved | ICD-10-CM FY2026 | U07.1 | COVID-19 | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1049630 | diphenhydramine hydrochloride 25 MG Oral Tablet (stopped at intake) |
| 636671 | varenicline 0.5 MG Oral Tablet (first week) |
| 636676 | varenicline 1 MG Oral Tablet (to week 12) |
| 2587898 | {20 (nirmatrelvir 150 MG Oral Tablet) / 10 (ritonavir 100 MG Oral Tablet) } Pack (five days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0, 98979-8, 17861-6 | Sodium, potassium, glucose, creatinine, eGFR (CKD-EPI 2021), calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2132-9, 2284-8 | Vitamin B12, folate | pg/mL, ng/mL | laboratory |
| 1558-6, 4548-4 | Fasting glucose, hemoglobin A1c | mg/dL, % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 72172-0 | MoCA | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. The Insomnia Severity Index, full AUDIT, Clinical Dementia Rating, Katz index, NIH Stroke Scale, timed up and go and naming score are recorded in note text, as is the blood phosphorylated tau 217.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 40675008 (serologic test for syphilis), 171121004 (HIV screening), 816077007 (MRI of brain), 764660008 (positron emission tomography of brain using fluorodeoxyglucose), 871553007 (detection of SARS-CoV-2 antigen), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99396, 99497, 90471 and 90472 and HCPCS G0296 appear only as plain text in the billing note.
- Immunizations: CVX 115 (Tdap, from his record), 140 (influenza, trivalent), 216 (PCV20).
- No known allergy: SNOMED CT 716186003.
- Family history relationships: HL7 v3 RoleCode FTH (father), MTH (mother).

## Vital signs

LOINC 8302-2 (height), 29463-7 (weight), 39156-5 (BMI), 8480-6 and 8462-4 (blood pressure), 8867-4 (heart rate), 9279-1 (respiratory rate), 8310-5 (temperature), 59408-5 (oxygen saturation), at every visit.
