# Terminology — Lima Barreto

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to his documented heavy drinking and two admissions for alcoholism (D) and the reading of alcohol-induced psychotic episodes (R) |
| Problem recorded at intake, provisional, resolved at the five-month review | ICD-10-CM FY2026 | F32.A | Depression, unspecified | S; anchored to the low spirits in his hospital diary (D) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.0 | Alcoholic fatty liver | S |
| Problem recorded at intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; anchored to the cigarettes in his diary (D) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | S93.491A | Sprain of other ligament of right ankle, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily until folate was normal) |
| 1483744 | naltrexone hydrochloride 50 MG Oral Tablet (one daily) |
| 636671 | varenicline 0.5 MG Oral Tablet (starting week) |
| 636676 | varenicline 1 MG Oral Tablet (one twice daily, to twelve weeks) |
| 197805 | ibuprofen 400 MG Oral Tablet (as needed, up to five days) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets as needed, no more than 2,000 mg a day) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0, 98979-8 | Sodium, potassium, glucose, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 2324-2 | GGT | U/L | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 19123-9, 2777-1 | Magnesium, phosphate | mg/dL | laboratory |
| 2284-8, 2132-9 | Folate, vitamin B12 | ng/mL, pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 75626-2 | AUDIT-C | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. FIB-4 is calculated in the note text (2.25 at intake). The C-SSRS screener has no LOINC code in use here and is recorded in note text. Qualitative results (HIV, hepatitis B and C) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 29303009 (electrocardiographic procedure), 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 45036003 (ultrasonography of abdomen), 441491005 (ultrasound elastography of liver), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99395 and 99497 appear only as plain text in the billing note.
- Immunizations: CVX 115 (Tdap, from his record), 216 (PCV20), 189 (HepB-CpG, dose 1), 52 (hepatitis A, adult, dose 1), 140 (influenza, trivalent).
- No known allergy: SNOMED CT 716186003.

## Vital signs

LOINC 8302-2 (height), 29463-7 (weight), 39156-5 (BMI), 8480-6 and 8462-4 (blood pressure), 8867-4 (heart rate), 9279-1 (respiratory rate), 8310-5 (temperature), 59408-5 (oxygen saturation), at every visit.
