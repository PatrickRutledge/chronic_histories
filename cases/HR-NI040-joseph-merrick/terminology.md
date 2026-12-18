# Terminology — Joseph Merrick

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem | ICD-10-CM FY2026 | Q87.3 | Congenital malformation syndromes involving early overgrowth | S; linked to his documented physical differences (D) and the retrospective diagnosis of Proteus syndrome (R) |
| Presenting problem, resolved at the second visit | ICD-10-CM FY2026 | R06.83 | Snoring | S; linked to his documented sleeping posture (D) |
| Active problem, from the second visit | ICD-10-CM FY2026 | G47.33 | Obstructive sleep apnea (adult) (pediatric) | S |
| Active problem | ICD-10-CM FY2026 | M16.7 | Other unilateral secondary osteoarthritis of hip | S; linked to his documented childhood hip disease (D) |
| Sick visit, resolved | ICD-10-CM FY2026 | J20.9 | Acute bronchitis, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198014 | naproxen 500 MG Oral Tablet (as needed) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 189 | HepB-CpG |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1751-7 | ALT, albumin | U/L, g/dL | laboratory |
| 48065-7 | Fibrin D-dimer FEU | mg/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 72514-3 | Pain severity 0 to 10 (left hip) | {score} | survey |
| 82323-7 | HOOS JR total interval score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores without a LOINC code used here (Epworth Sleepiness Scale, AUDIT-C) and the polysomnography and positive airway pressure data are given in note text. The AKT1 result, HIV, hepatitis B and C tests and rapid influenza and COVID-19 tests are qualitative and given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 783628002 | Plain X-ray of hip (pelvis and left hip) |
| 312725000 | Duplex ultrasonography of veins of lower limb (both legs) |
| 241646009 | MRI of cervical spine (with flexion and extension radiographs) |
| 60554003 | Polysomnography (attended, split-night) |
| 240977001 | Biopsy of skin (two punch biopsies for AKT1 testing) |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
