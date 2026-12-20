# Terminology — Manuel Bandeira

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 19, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org `CodeSystem/$lookup`; RxNorm through RxNav (`rxcui.json` with search=0 and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem known at intake, active throughout | ICD-10-CM FY2026 | B90.9 | Sequelae of respiratory and unspecified tuberculosis | S; linked to his documented healed tuberculosis and lung damage (D) and its modern reading (R) |
| Second code on the same problem; also on the infection problem | ICD-10-CM FY2026 | J47.9 | Bronchiectasis, uncomplicated | S |
| Presenting problem at intake, resolved at the results visit | ICD-10-CM FY2026 | R05.3 | Chronic cough | S |
| Second code on the same problem | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S |
| Problem recorded at the results visit | ICD-10-CM FY2026 | B96.3 | Hemophilus influenzae [H. influenzae] as the cause of diseases classified elsewhere | S |
| Problem added at the sick visit, resolved at the two-week review | ICD-10-CM FY2026 | J47.1 | Bronchiectasis with (acute) exacerbation | S |
| Finding at intake, resolved at the six-month review | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler (two puffs before hypertonic saline and as needed) |
| 706943 | sodium chloride 70 MG/ML Inhalation Solution (7% saline, 4 mL by nebulizer twice daily) |
| 308191 | amoxicillin 500 MG Oral Capsule (three times daily for 14 days at the exacerbation) |
| 198202 | rifampin 300 MG Oral Capsule (two capsules daily for four months, latent infection) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 1751-7, 1742-6 | Albumin, ALT | g/dL, U/L | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 2465-3, 2458-8, 2472-9 | IgG, IgA, IgM | mg/dL | laboratory |
| 19113-0 | Total IgE | [IU]/mL | laboratory |
| 26954-8 | Aspergillus fumigatus IgG | mg/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 20150-9, 19870-5, 19926-5 | FEV1, FVC, FEV1/FVC | L, % | imaging (lung function) |
| 98070-6 | Medical Research Council breathlessness scale grade (mMRC) | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Qualitative results (acid-fast smears, Xpert MTB/RIF Ultra, mycobacterial, bacterial and fungal cultures, HIV and hepatitis C antibody tests, the stool immunochemical test) appear only in note text.

## Procedures and encounters (SNOMED CT)

| Code | Display |
|---|---|
| 16335031000119103 | High resolution computed tomography of chest without contrast |
| 399208008 | Plain X-ray of chest |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (two doses) |
| 135 | Influenza, high-dose, trivalent, PF |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF |
| 115 | Tdap |

## Family history (HL7 v3 RoleCode)

MTH mother, SIS sister, FTH father.
