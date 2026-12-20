# Terminology — Park Soo-keun

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to his documented heavy drinking from 1957 and the decline of his liver (D) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | K76.9 | Liver disease, unspecified | S |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.30 | Alcoholic cirrhosis of liver without ascites | S; anchored to the documented liver deterioration and death from cirrhosis (D) |
| Problem recorded at intake | ICD-10-CM FY2026 | H54.42 | Blindness, left eye, normal vision right eye | S; anchored to the documented loss of sight in the left eye after cataract surgery (D) |
| Finding at the three-month review | ICD-10-CM FY2026 | H25.11 | Age-related nuclear cataract, right eye | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | S39.012A | Strain of muscle, fascia and tendon of lower back, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily until folate was normal) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (two tablets three times daily) |
| 686924 | carvedilol 3.125 MG Oral Tablet (one twice daily, starting dose) |
| 200031 | carvedilol 6.25 MG Oral Tablet (one twice daily, target dose) |
| 198440 | acetaminophen 500 MG Oral Tablet (two tablets up to twice a day as needed, no more than 2,000 mg a day) |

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
| 2276-4, 2502-3 | Ferritin, iron (transferrin) saturation | ng/mL, % | laboratory |
| 1834-1 | Alpha-fetoprotein | ng/mL | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 75626-2 | AUDIT-C | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. FIB-4, Child-Pugh and MELD-Na are calculated in the note text (FIB-4 7.7, Child-Pugh A6 and MELD-Na 10 at diagnosis; A5 and 8 at six months). The TSH unit m[IU]/L is kept because it is the standard UCUM unit for TSH. The C-SSRS screener, visual acuity and eye pressure are recorded in note text. Qualitative results (HIV, hepatitis A, B and C) are recorded as procedures and narrative.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 104374007 (hepatitis A virus antibody, total measurement), 45036003 (ultrasonography of abdomen, at diagnosis and at six months), 441491005 (ultrasound elastography of liver), 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99396 and 99497 appear only as plain text in the billing note.
- Immunizations: CVX 189 (HepB-CpG, two doses), 216 (PCV20), 140 (influenza, trivalent), 187 (zoster recombinant, dose 1), 115 (Tdap).
- No known allergy: SNOMED CT 716186003.
