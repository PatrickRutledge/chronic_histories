# Terminology — Meena Kumari

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; anchored to accounts that brandy advised for insomnia turned into heavy drinking (D, probable) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | R18.8 | Other ascites | S |
| Problem recorded at intake | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S; anchored to accounts of chronic insomnia and sleeping pills (D, probable) |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.31 | Alcoholic cirrhosis of liver with ascites | S; her documented cirrhosis (D, probable) was found later in the same year of her life |
| Diagnosis at the six-week visit | ICD-10-CM FY2026 | I85.10 | Secondary esophageal varices without bleeding | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily) |
| 198222 | spironolactone 100 MG Oral Tablet (one each morning, intake to six weeks) |
| 313988 | furosemide 40 MG Oral Tablet (one each morning, intake to six weeks) |
| 198223 | spironolactone 50 MG Oral Tablet (one each morning from six weeks) |
| 310429 | furosemide 20 MG Oral Tablet (one each morning, six weeks to six months) |
| 430902 | baclofen 5 MG Oral Tablet (three times daily, second visit to six weeks) |
| 197391 | baclofen 10 MG Oral Tablet (three times daily from six weeks) |
| 686924 | carvedilol 3.125 MG Oral Tablet (twice daily for one week) |
| 200031 | carvedilol 6.25 MG Oral Tablet (twice daily) |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet (as needed at the sick visit, no more than 8 mg a day) |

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
| 1834-1 | Alpha-fetoprotein | ng/mL | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 75626-2 | AUDIT-C | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6 | GAD-7 | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. FIB-4 (6.71 at intake), Child-Pugh and MELD 3.0 are calculated in note text. The ascitic fluid results (cell count, albumin and gradient, total protein, culture), CIWA-Ar, the Insomnia Severity Index and the C-SSRS screener have no LOINC code in use here and are recorded in note text. Qualitative results (pregnancy test, HIV, hepatitis A, B and C) are recorded as narrative. The TSH unit m[IU]/L prints as written (rule 52); it is the correct UCUM unit and is kept.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 178016006 (diagnostic aspiration of peritoneal cavity), 167252002 (urine pregnancy test), 171121004 (HIV screening), 413107006 (hepatitis C screening), 171122006 (hepatitis B screening), 697001 (hepatitis A virus antibody measurement), 45036003 (ultrasonography of abdomen, at diagnosis and for surveillance), 76009000 (esophagogastroduodenoscopy), 713603004 (advance care planning).
- Immunizations: CVX 115 (Tdap, from her record), 189 (HepB-CpG, two doses), 52 (hepatitis A, adult, dose 1), 216 (PCV20), 140 (influenza).
- Family history relationships: HL7 v3 RoleCode FTH (father) and MTH (mother).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. CPT 99395, 99497 and 90471 appear only as plain text in the billing note.
