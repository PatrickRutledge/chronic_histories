# Terminology — Paul Klee

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | R23.4 | Changes in skin texture | S; linked to his documented febrile onset (D) |
| Active problem, from the consultation | ICD-10-CM FY2026 | M34.0 | Progressive systemic sclerosis | S; linked to the retrospective diagnosis (R) and his spared hands (D) |
| Active problem, from the consultation | ICD-10-CM FY2026 | M34.81 | Systemic sclerosis with lung involvement | S; echoes his documented breathlessness (D) |
| Active problem | ICD-10-CM FY2026 | K21.9 | Gastro-esophageal reflux disease without esophagitis | S |
| Problem, resolved at the seven-month review | ICD-10-CM FY2026 | D63.8 | Anemia in other chronic diseases classified elsewhere | S |
| Problem, resolved at the seven-month review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |
| Sick visit, resolved at the three-month review | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 200329 | omeprazole 40 MG Delayed Release Oral Capsule |
| 200060 | mycophenolate mofetil 500 MG Oral Tablet (500 mg, then 1000 mg, then 1500 mg twice a day) |
| 1049160 | pseudoephedrine hydrochloride 30 MG Oral Tablet (over the counter, stopped at the sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (two doses) |
| 115 | Tdap |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF |
| 189 | HepB-CpG (two doses) |
| 140 | Influenza, split virus, trivalent, PF |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 787-2, 6690-2, 751-8, 731-0, 777-3 | Hemoglobin, MCV, white cells, neutrophils, lymphocytes, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin (iron) saturation | ng/mL, % | laboratory |
| 4537-7, 1988-5 | ESR (Westergren), C-reactive protein | mm/h, mg/L | laboratory |
| 2160-0, 98979-8, 2823-3 | Creatinine, eGFR (CKD-EPI 2021), potassium | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 1742-6, 1920-8, 1751-7, 2157-6 | ALT, AST, albumin, creatine kinase | U/L, g/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 33762-6, 67151-1 | NT-proBNP, high-sensitivity troponin T | pg/mL, ng/L | laboratory |
| 2890-2 | Urine protein-to-creatinine ratio | mg/g | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 2857-1 | Prostate-specific antigen | ng/mL | laboratory |
| 19872-1 | FVC measured/predicted | % | imaging |
| 98130-8 | DLCO/predicted | % | imaging |
| 10230-1 | Left ventricular ejection fraction | % | imaging |
| 75874-8 | HAQ Disability Index total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores without a LOINC code used here (modified Rodnan skin score, mMRC dyspnea grade, Borg scale, AUDIT-C, the 2013 classification score) are given in note text. Antinuclear and specific autoantibodies, hepatitis B and C and HIV serology, the interferon-gamma release assay, the blood film, the FIT and the rapid influenza and COVID-19 tests are qualitative and given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 399208008 | Plain X-ray of chest |
| 241541005 | High resolution CT of lungs |
| 23426006 | Measurement of respiratory function (three times) |
| 433236007 | Transthoracic echocardiography |
| 252478000 | 6-minute walk test |
| 252464001 | Capillaroscopy |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |
| 185345009 | Encounter for symptom (sick visit) |
