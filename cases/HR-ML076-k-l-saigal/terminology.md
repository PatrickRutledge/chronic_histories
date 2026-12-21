# Terminology — K. L. Saigal

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; anchored to accounts of his heavy drinking (D, probable; disputed in family accounts) |
| Problem recorded at intake | ICD-10-CM FY2026 | E11.9 | Type 2 diabetes mellitus without complications | S; anchored to a single report of diabetes (D, possible) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.30 | Alcoholic cirrhosis of liver without ascites | S; anchored to popular accounts of cirrhosis (R, possible) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J04.0 | Acute laryngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily until folate was normal) |
| 197901 | lorazepam 1 MG Oral Tablet (five-day withdrawal taper) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (two tablets three times daily) |
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet (one, then two, with the evening meal) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets as needed, no more than 2,000 mg a day) |
| 617310 | atorvastatin 20 MG Oral Tablet (one daily) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 2324-2 | GGT | U/L | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 19123-9, 2777-1 | Magnesium, phosphate | mg/dL | laboratory |
| 2284-8, 2132-9 | Folate, vitamin B12 | ng/mL, pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 1558-6 | Fasting glucose | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 15069-8 | Fructosamine | umol/L | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 1834-1 | Alpha-fetoprotein | ng/mL | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 75626-2 | AUDIT-C | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. FIB-4 (5.03 at intake), Child-Pugh and MELD are calculated in note text. CIWA-Ar, PAWSS and the C-SSRS screener have no LOINC code in use here and are recorded in note text. Qualitative results (HIV, hepatitis A, B and C) are recorded as narrative. The TSH unit m[IU]/L prints as written (rule 52); it is the correct UCUM unit and is kept.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 697001 (hepatitis A virus antibody measurement), 45036003 (ultrasonography of abdomen, at diagnosis and for surveillance), 441491005 (ultrasound elastography of liver), 76009000 (esophagogastroduodenoscopy), 401191002 (diabetic foot examination), 134395001 (diabetic retinopathy screening), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99396, 99497 and 92250 appear only as plain text in the billing note.
- Immunizations: CVX 115 (Tdap, from his record), 189 (HepB-CpG, doses 1 and 2), 52 (hepatitis A, adult, dose 1), 216 (PCV20), 140 (influenza, trivalent).
- No known allergy: SNOMED CT 716186003.
