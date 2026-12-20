# Terminology — George Orwell

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 19, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | J47.9 | Bronchiectasis, uncomplicated | S; linked to his documented childhood chest illness and the 1938 X-ray reading of bronchiectasis (D) and the commentators' reading (R) |
| Presenting finding, resolved at the results visit | ICD-10-CM FY2026 | R91.8 | Other nonspecific abnormal finding of lung field | S |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented fevers, sweats and weight loss and the 1938 note (D) |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Active problem | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to his documented smoking (D) |
| Active problem | ICD-10-CM FY2026 | J38.01 | Paralysis of vocal cords and larynx, unilateral | S; linked to his documented 1937 wound (D) |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | L27.0 | Generalized skin eruption due to drugs and medicaments taken internally | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 242671 | rifapentine 150 MG Oral Tablet (1200 mg daily, 17 weeks) |
| 311787 | moxifloxacin 400 MG Oral Tablet (17 weeks) |
| 197832 | isoniazid 300 MG Oral Tablet (17 weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1500 mg daily, eight weeks) |
| 639566 | vitamin B6 50 MG Oral Tablet (with isoniazid) |
| 636676 | varenicline 1 MG Oral Tablet (24 weeks, after a starting pack) |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet (up to two weeks) |
| 308191 | amoxicillin 500 MG Oral Capsule (standby course) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |
| 189 | HepB-CpG |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake (with hepatitis C antibody in the text) |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit |
| 169069000 | CT of chest | Results visit |
| 127783003 | Spirometry | Eight-week visit |
| 713603004 | Advance care planning | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 777-3, 711-2 | White cells, hemoglobin, platelets, eosinophils | 10*3/uL, g/dL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 2160-0, 98979-8, 2823-3, 17861-6, 19123-9, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), potassium, calcium, magnesium, glucose | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 4548-4, 1988-5 | Hemoglobin A1c, CRP | %, mg/L | laboratory |
| 2465-3, 2458-8, 2472-9 | IgG, IgA, IgM | mg/dL | laboratory |
| 19113-0, 6025-1 | Total IgE, Aspergillus fumigatus IgE | [IU]/mL, k[IU]/L | laboratory |
| 1825-9 | Alpha-1 antitrypsin | mg/dL | laboratory |
| 2077-6 | Sweat chloride | mmol/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 20155-8, 19874-7, 69970-2, 20152-5 | FEV1 and FVC after bronchodilator, FEV1/FVC after bronchodilator, FEV1 percent predicted | L, {ratio}, % | imaging |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (sputum smears, nucleic acid tests, cultures, susceptibility, HIV and hepatitis serology) are recorded as procedures or in note text, not as numeric observations. The Bronchiectasis Severity Index has no LOINC code and is given in text.
