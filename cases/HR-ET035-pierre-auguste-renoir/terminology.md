# Terminology — Pierre-Auguste Renoir

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were verified on December 19, 2026: ICD-10-CM, SNOMED CT, LOINC and CVX with tx.fhir.org CodeSystem/$lookup, and RxNorm with RxNav. Displays are the server's exact displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem at intake, active | ICD-10-CM FY2026 | M05.79 | Rheumatoid arthritis with rheumatoid factor of multiple sites without organ or systems involvement | S; linked to his documented rheumatoid arthritis (D) and its retrospective reading as seropositive erosive disease (R) |
| Problem at intake, active | ICD-10-CM FY2026 | M20.091 | Other deformity of right finger(s) | S; linked to his documented hand deformity (D) |
| Second code on the same problem | ICD-10-CM FY2026 | M20.092 | Other deformity of left finger(s) | S |
| Problem at intake, resolved at the preventive visit | ICD-10-CM FY2026 | Z79.52 | Long term (current) use of systemic steroids | S |
| Problem at intake, resolved at the four-month review | ICD-10-CM FY2026 | Z79.1 | Long term (current) use of non-steroidal anti-inflammatories (NSAID) | S |
| Problem at intake, resolved at the four-month review | ICD-10-CM FY2026 | D63.8 | Anemia in other chronic diseases classified elsewhere | S |
| Problem recorded at the preventive visit, active | ICD-10-CM FY2026 | E78.5 | Hyperlipidemia, unspecified | S |
| Problem recorded at the sick visit, resolved at the six-week review | ICD-10-CM FY2026 | J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | S |

Rheumatoid nodules are described in the rheumatoid arthritis problem rather than coded separately (M06.3- is a different entity in ICD-10-CM). Interstitial lung disease is not coded: the screening is negative.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet (500 mg twice daily; stopped at the four-month review) |
| 198145, 312617, 198146 | prednisone 10 MG, 5 MG and 2.5 MG Oral Tablet (the bridge and taper) |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule (stopped with naproxen) |
| 199362 | cholecalciferol 0.025 MG Oral Tablet (1,000 units daily) |
| 198440 | acetaminophen 500 MG Oral Tablet (1,000 mg up to three times daily, at most 3 g a day) |
| 105585 | methotrexate 2.5 MG Oral Tablet (15 mg, then 20 mg, once weekly) |
| 1544397 | 0.5 ML methotrexate 50 MG/ML Auto-Injector (25 mg once weekly from the four-month review) |
| 310410 | folic acid 1 MG Oral Tablet |
| 312122 | oseltamivir 75 MG Oral Capsule (75 mg twice daily for five days) |
| 617310 | atorvastatin 20 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin | g/dL | laboratory (CBC panel 58410-2) |
| 787-2 | MCV | fL | laboratory (CBC panel) |
| 6690-2 | White cell count | 10*3/uL | laboratory (CBC panel) |
| 777-3 | Platelets | 10*3/uL | laboratory (CBC panel) |
| 2951-2, 2823-3, 2160-0, 2345-7 | Sodium, potassium, creatinine, glucose | mmol/L, mg/dL | laboratory (basic metabolic panel 51990-0) |
| 98979-8 | eGFR (CKD-EPI 2021) | mL/min/{1.73_m2} | laboratory (basic metabolic panel) |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory (hepatic function panel 24325-3) |
| 1988-5 | CRP | mg/L | laboratory |
| 30341-2 | ESR | mm/h | laboratory |
| 11572-5 | Rheumatoid factor | [IU]/mL | laboratory |
| 53027-9 | Anti-CCP antibody | U/mL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 2093-3, 13457-7, 2085-9, 2571-8 | Total, LDL (calculated) and HDL cholesterol, triglycerides | mg/dL | laboratory (lipid panel 24331-1) |
| 2857-1 | PSA | ng/mL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

CDAI, HAQ-DI, grip strength, FRAX and lung function values are given in note text or procedure text.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 35140007 | Interferon gamma assay | Tuberculosis screening at intake (negative) |
| 171122006 | Hepatitis B screening | Hepatitis B serology at intake (not infected, not immune) |
| 413107006 | Hepatitis C screening | Hepatitis C antibody at intake (negative) |
| 171121004 | HIV screening | HIV test at intake (negative) |
| 713027003 | Plain X-ray of hand | Hand and wrist radiographs at intake |
| 426581005 | Plain X-ray of bilateral feet | Foot radiographs at intake |
| 399208008 | Plain X-ray of chest | Chest radiograph before methotrexate |
| 23426006 | Measurement of respiratory function | Pulmonary function tests at the consultation |
| 169069000 | CT of chest | High-resolution chest CT at the consultation |
| 410155007 | Occupational therapy assessment | Hand therapy assessment |
| 228595003 | Provision of orthosis | Night resting splints and a knuckle splint |
| 772835009 | Detection of Influenza A virus using PCR - polymerase chain reaction technique | Rapid molecular influenza test at the sick visit |
| 241686001 | Dual energy X-ray absorptiometry | Bone density at the six-week review |

## Encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Chronic-care follow-ups |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |

## Immunizations (CVX)

| Code | Display | Dates |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Last season (records); seven-month review |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Intake |
| 187 | zoster recombinant | Intake; six-week review |
| 115 | Tdap | Preventive visit |
| 189 | HepB-CpG | Preventive visit; seven-month review |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | Seven-month review |

## Allergy

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
