# Terminology — Ismail Marzuki

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting finding, resolved at the results visit | ICD-10-CM FY2026 | R91.8 | Other nonspecific abnormal finding of lung field | S; linked to his documented long lung illness (D) |
| Resolved at the end of treatment | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | E11.9 | Type 2 diabetes mellitus without complications | S; not in his documented history |
| Diagnosis at the results visit, resolved (cured) at the end of treatment | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to his documented lung illness (D) and the retrospective reading of tuberculosis (R) |
| Same problem (small pleural effusion) | ICD-10-CM FY2026 | A15.6 | Tuberculous pleurisy | S |
| Sick visit, resolved at the eight-week visit | ICD-10-CM FY2026 | R11.2 | Nausea with vomiting, unspecified | S |
| Sick visit | ICD-10-CM FY2026 | E86.0 | Dehydration | S |
| Sick visit (adverse effect) | ICD-10-CM FY2026 | T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197832 | isoniazid 300 MG Oral Tablet (26 weeks) |
| 198201 | rifampin 150 MG Oral Capsule (three capsules, 450 mg daily, 26 weeks) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1000 mg daily, eight weeks) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (800 mg daily, eight weeks) |
| 639566 | vitamin B6 50 MG Oral Tablet (with isoniazid) |
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet (with the evening meal) |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet (up to five days, as needed) |
| 617312 | atorvastatin 10 MG Oral Tablet (from the end of treatment) |

The glucose meter and test strips are recorded in text only: they are devices without an RxNorm clinical drug code.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Intake and end of treatment |
| 171121004 | HIV screening | Intake |
| 171122006 | Hepatitis B screening | Intake (with hepatitis C antibody in the text) |
| 401274007 | Mycobacteria microscopy, culture and sensitivities | Sputum results at the results visit |
| 16830007 | Visual acuity testing | Before ethambutol and at eight weeks |
| 7510005 | Color vision examination | Before ethambutol and at eight weeks |
| 95681000146109 | Ultrasonography of right pleural cavity | Bedside ultrasound at the consultation |
| 401191002 | Diabetic foot examination | Results visit |
| 134395001 | Diabetic retinopathy screening | Eight-week visit |
| 713603004 | Advance care planning | Preventive visit |

## Encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Chronic-care visits after intake |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6, 1751-7 | ALT, AST, total bilirubin, alkaline phosphatase, albumin | U/L, mg/dL, g/dL | laboratory |
| 2160-0, 98979-8, 3094-0, 2951-2, 2823-3 | Creatinine, eGFR (CKD-EPI 2021), urea nitrogen, sodium, potassium | mg/dL, mL/min/{1.73_m2}, mmol/L | laboratory |
| 2345-7, 4548-4 | Glucose, hemoglobin A1c | mg/dL, % | laboratory |
| 1988-5, 3084-1 | CRP, uric acid | mg/L, mg/dL | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results (sputum smears, nucleic acid test, cultures, susceptibility, HIV and hepatitis serology, vision and color vision, retinal photographs, foot examination) are recorded as procedures or in note text, not as numeric observations. FIB-4 is calculated in text.
