# Terminology — James Clerk Maxwell

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting dysphagia with weight loss at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R13.10 | Dysphagia, unspecified | S; echoes his documented painful choking after meat and difficulty in swallowing (D) |
| Found at intake and active throughout; the active reason for the referral (rule 41) | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| Recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | C16.0 | Malignant neoplasm of cardia | S; linked to his documented death from abdominal cancer; the organ of origin is unknown (R) |
| Recorded at the consultation visit | ICD-10-CM FY2026 | C78.6 | Secondary malignant neoplasm of retroperitoneum and peritoneum | S |
| Recorded at the sick visit | ICD-10-CM FY2026 | I82.431 | Acute embolism and thrombosis of right popliteal vein | S |
| Recorded at the last review | ICD-10-CM FY2026 | R18.0 | Malignant ascites | S; echoes his documented dropsy |
| Recorded at the last review | ICD-10-CM FY2026 | G89.3 | Neoplasm related pain (acute) (chronic) | S; echoes his documented attacks of violent pain |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 200329 | omeprazole 40 MG Delayed Release Oral Capsule |
| 1435169 | 15 ML ferric carboxymaltose 50 MG/ML Injection (750 mg, two doses) |
| 1736781 | 20 ML oxaliplatin 5 MG/ML Injection (85 mg/m2, 156 mg) |
| 311282 | leucovorin 10 MG/ML Injectable Solution (400 mg/m2, 732 mg) |
| 239177 | fluorouracil 50 MG/ML Injectable Solution (bolus 400 mg/m2, 732 mg; infusion 2,400 mg/m2, 4,392 mg over 46 hours) |
| 1991412 | 24 ML nivolumab 10 MG/ML Injection (240 mg) |
| 312087 | ondansetron 8 MG Disintegrating Oral Tablet |
| 198365 | prochlorperazine 10 MG Oral Tablet |
| 854238 | 0.6 ML enoxaparin sodium 100 MG/ML Prefilled Syringe (60 mg every 12 hours) |
| 892589 | morphine sulfate 2 MG/ML Oral Solution (5 mg as needed) |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 751-8, 777-3 | Hemoglobin, MCV, white cell count, neutrophils, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4, 2502-3 | Ferritin, iron saturation | ng/mL, % | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2028-9, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, total CO2, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 2039-6, 24108-3 | CEA, CA 19-9 | ng/mL, U/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 89247-1 | ECOG performance status | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating | {score} | survey |
| 55758-7, 44261-6 | PHQ-2, PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5. Qualitative results (pathology, Helicobacter pylori, HER2, PD-L1, mismatch repair, claudin 18.2, sequencing, DPYD genotype, hepatitis B, hepatitis C and HIV screens, germline panel, ascitic cytology) are given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 433761009 | CT of thorax, abdomen and pelvis with contrast (staging, restaging and progression) |
| 80402001 | Implantation of venous access port |
| 1255904006 | Palliative antineoplastic chemotherapy |
| 79841006 | Genetic counseling |
| 103735009 | Palliative care |
| 312725000 | Duplex ultrasonography of veins of lower limb |
| 713603004 | Advance care planning |
| 178012008 | Percutaneous drainage of ascites |

## Encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (`preventive_adult`) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF (last season and this season) |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | MTH, FTH, SIS | mother, father, sister |
