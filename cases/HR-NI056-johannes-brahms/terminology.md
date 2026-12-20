# Terminology — Johannes Brahms

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting jaundice at intake; resolved at the diagnosis visit | ICD-10-CM FY2026 | R17 | Unspecified jaundice | S; echoes his documented jaundice in the summer of 1896 |
| Found at intake and active throughout; the active reason for the referral (rule 41) | ICD-10-CM FY2026 | K83.1 | Obstruction of bile duct | S; echoes the documented complete blocking of the bile passages |
| Intake | ICD-10-CM FY2026 | Z72.0 | Tobacco use | S; his heavy smoking is documented (D) |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | C22.1 | Intrahepatic bile duct carcinoma | S; linked to the documented liver disease traditionally called liver cancer; the historical primary site is disputed (R) |
| Recorded at the diagnosis visit | ICD-10-CM FY2026 | C77.2 | Secondary and unspecified malignant neoplasm of intra-abdominal lymph nodes | S |
| Recorded after two cycles | ICD-10-CM FY2026 | E03.2 | Hypothyroidism due to medicaments and other exogenous substances | S; durvalumab |
| Recorded at the sick visit; resolved at the restaging review | ICD-10-CM FY2026 | T85.590A | Other mechanical complication of bile duct prosthesis, initial encounter | S; blocked plastic stents |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 848943 | cholestyramine resin 4000 MG Powder for Oral Suspension (scheduled from intake; as needed from the sick visit) |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1719003 | gemcitabine 1000 MG Injection (1,000 mg/m2, 1,940 mg) |
| 309311 | cisplatin 1 MG/ML Injectable Solution (25 mg/m2, 49 mg) |
| 1919515 | 10 ML durvalumab 50 MG/ML Injection (1,500 mg) |
| 312086 | ondansetron 8 MG Oral Tablet |
| 198365 | prochlorperazine 10 MG Oral Tablet |
| 966222 | levothyroxine sodium 0.075 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 751-8, 777-3 | Hemoglobin, white cell count, neutrophils, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1968-7, 2324-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, direct bilirubin, GGT, albumin | U/L, mg/dL, g/dL | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 3040-3 | Lipase | U/L | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 24108-3, 2039-6, 1834-1 | CA 19-9, CEA, alpha-fetoprotein | U/mL, ng/mL | laboratory |
| 2469-5 | IgG subclass 4 | mg/dL | laboratory |
| 3016-3, 3024-7 | TSH, free T4 | m[IU]/L, ng/dL | laboratory |
| 89247-1 | ECOG performance status | {score} | survey |
| 55758-7, 44261-6 | PHQ-2, PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5. Qualitative results (hepatitis B, hepatitis C and HIV screens, brushings cytology, immunostains, tumor genomics, germline panel) and liver stiffness are given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 45036003 | Ultrasonography of abdomen |
| 430272004 | Magnetic resonance cholangiopancreatography with contrast |
| 433761009 | CT of thorax, abdomen and pelvis with contrast (staging and restaging) |
| 441491005 | Ultrasound elastography of liver |
| 709197008 | Endoscopic insertion of stent into bile duct |
| 443755009 | Percutaneous biopsy of liver using ultrasound guidance |
| 252577008 | Pure tone audiometry |
| 1255904006 | Palliative antineoplastic chemotherapy |
| 103735009 | Palliative care |
| 79841006 | Genetic counseling |
| 709467007 | Endoscopic retrograde cholangiopancreatography with replacement of bile duct stent |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 189 | HepB-CpG |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (preventive_adult) |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH, MTH, BRO, SIS | father, mother, brother, sister |
