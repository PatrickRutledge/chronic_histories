# Terminology — Henri de Toulouse-Lautrec

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Those marked * were looked up for this record on December 21, 2026 (tx.fhir.org or RxNav); the others were carried over with their displays from earlier validated records in this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| Q78.9* | Osteochondrodysplasia, unspecified | Skeletal dysplasia, type not established; active; reason for the referral |
| Q78.8* | Other specified osteochondrodysplasias | Possible pycnodysostosis; provisional; from the ten-week visit |
| M84.361A* | Stress fracture, right tibia, initial encounter for fracture | Presenting problem; resolved at seven months |
| F10.20* | Alcohol dependence, uncomplicated | DSM-5-TR moderate alcohol use disorder |
| E55.9* | Vitamin D deficiency, unspecified | Intake; resolved at seven months |
| A53.0* | Latent syphilis, unspecified as early or late | From the two-week visit |
| K04.7* | Periapical abscess without sinus | Sick visit; resolved at seven months |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440* | acetaminophen 500 MG Oral Tablet |
| 801663* | cholecalciferol 0.05 MG Oral Tablet |
| 1483744* | naltrexone hydrochloride 50 MG Oral Tablet |
| 313323 | thiamine 100 MG Oral Tablet |
| 731570* | 4 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe |
| 308191* | amoxicillin 500 MG Oral Capsule |
| 197805 | ibuprofen 400 MG Oral Tablet |

## Immunizations (CVX)

189 HepB-CpG; 140 Influenza, split virus, trivalent, PF; 309 COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL; 216 Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF; 115 Tdap.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 3811000087100* | Plain X-ray of right tibia and right fibula | Intake, ten weeks, seven months |
| 1295429000* | Plain X-ray skeletal survey | Two-week visit |
| 40675008* | Serologic test for syphilis | Two weeks and seven months |
| 171121004* | HIV screening | Two weeks and seven months |
| 171122006, 413107006 | Hepatitis B screening; Hepatitis C screening | Two weeks |
| 405825005* | Molecular genetic test | Gene panel result |
| 60554003* | Polysomnography | Ten weeks |
| 702597001* | Genetic counseling for heritable disorder with patient at risk | Ten weeks |
| 713603004* | Advance care planning | Preventive visit |

## Results (LOINC)

| Code | Measure | Unit |
|---|---|---|
| 6690-2, 718-7, 787-2, 777-3 | White cells, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL |
| 1742-6, 1920-8, 2324-2, 1975-2, 1751-7, 6301-6 | ALT, AST, GGT, total bilirubin, albumin, INR | U/L, mg/dL, g/dL, {INR} |
| 6768-6*, 17861-6*, 2777-1*, 62292-8* | Alkaline phosphatase, calcium, phosphate, 25-hydroxyvitamin D | U/L, mg/dL, ng/mL |
| 2160-0, 98979-8, 2951-2, 2823-3, 19123-9, 2345-7, 1988-5 | Creatinine, eGFR, sodium, potassium, magnesium, glucose, CRP | mg/dL, mL/min/{1.73_m2}, mmol/L, mg/L |
| 44261-6, 55758-7, 75626-2 | PHQ-9, PHQ-2, AUDIT-C | {score} |
