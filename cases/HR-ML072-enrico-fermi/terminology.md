# Terminology — Enrico Fermi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting symptoms at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; echoes the documented, undiagnosed decline in his health in 1954 |
| Found at intake; the active reason for the referral (rule 41) | ICD-10-CM FY2026 | D50.9 | Iron deficiency anemia, unspecified | S |
| Recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | C16.2 | Malignant neoplasm of body of stomach | S; linked to his documented stomach cancer (D) |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | C78.6 | Secondary malignant neoplasm of retroperitoneum and peritoneum | S; linked to the documented incurable, widely spread cancer (D) |
| Recorded at the sick visit; resolved at the next visit | ICD-10-CM FY2026 | K52.1 | Toxic gastroenteritis and colitis | S; fluorouracil diarrhea |
| Recorded at the restaging review | ICD-10-CM FY2026 | G62.0 | Drug-induced polyneuropathy | S; oxaliplatin neuropathy |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1435169 | 15 ML ferric carboxymaltose 50 MG/ML Injection (750 mg, two doses) |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 1736781 | 20 ML oxaliplatin 5 MG/ML Injection (85 mg/m2, 150 mg) |
| 311282 | leucovorin 10 MG/ML Injectable Solution (400 mg/m2, 720 mg) |
| 239177 | fluorouracil 50 MG/ML Injectable Solution (bolus and 46-hour infusion, then infusion only) |
| 1991412 | 24 ML nivolumab 10 MG/ML Injection (240 mg) |
| 312086 | ondansetron 8 MG Oral Tablet |
| 198365 | prochlorperazine 10 MG Oral Tablet |
| 311725 | mirtazapine 15 MG Oral Tablet |
| 197877 | lidocaine 25 MG/ML / prilocaine 25 MG/ML Topical Cream |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 751-8, 777-3 | Hemoglobin, MCV, white cell count, neutrophils, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4, 2502-3 | Ferritin, iron saturation | ng/mL, % | laboratory |
| 2132-9, 2284-8 | Vitamin B12, folate | pg/mL, ng/mL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 3094-0 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), blood urea nitrogen | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 2039-6, 24108-3 | CEA, CA 19-9 | ng/mL, U/mL | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 89247-1 | ECOG performance status | {score} | survey |
| 55758-7, 44261-6 | PHQ-2, PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5. Qualitative results (Helicobacter pylori immunohistochemistry, HER2, mismatch repair, PD-L1 CPS, claudin 18.2, peritoneal cytology, hepatitis B, hepatitis C and HIV screens, Clostridioides difficile test, DPYD genotype) and the peritoneal cancer index are given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 73761001 | Colonoscopy |
| 433761009 | CT of thorax, abdomen and pelvis with contrast (staging and restaging) |
| 63185002 | Laparoscopy with biopsy |
| 450435004 | Laparoscopy and peritoneal lavage |
| 80402001 | Implantation of venous access port |
| 441041000124100 | Nutrition counseling |
| 103735009 | Palliative care |
| 1255904006 | Palliative antineoplastic chemotherapy |
| 281800008 | Intravenous fluid replacement |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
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
| HL7 v3 RoleCode | FTH, MTH, BRO | father, mother, brother |
