# Terminology — Castro Alves

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org `CodeSystem/$lookup`; RxNorm through RxNav (`rxcui.json` with search=0 and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Status after amputation, active throughout; the active reason for the referral | ICD-10-CM FY2026 | Z89.512 | Acquired absence of left leg below knee | S; linked to the documented shotgun wound and amputation (D) and the reading of the heel infection (R) |
| Presenting complaint at intake, resolved at the results visit | ICD-10-CM FY2026 | R05.3 | Chronic cough | S; linked to the documented hemoptysis (D) |
| Diagnosis recorded at the results visit, active throughout | ICD-10-CM FY2026 | A15.0 | Tuberculosis of lung | S; linked to the documented lung disease named tuberculosis (D) and the retrospective reading (R) |
| Active from intake | ICD-10-CM FY2026 | G54.6 | Phantom limb syndrome with pain | S |
| Active from intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to the documented smoking (D) |
| Added at the four-week review, resolved at the two-month review | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Added at the sick visit, resolved at the continuation-phase review | ICD-10-CM FY2026 | T87.89 | Other complications of amputation stump | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed from intake; no more than 2000 mg a day on tuberculosis treatment) |
| 198029 | 24 HR nicotine 0.583 MG/HR Transdermal System (14 mg/24 hr, intake to the two-month review) |
| 198031 | 24 HR nicotine 0.292 MG/HR Transdermal System (7 mg/24 hr, four weeks from the two-month review) |
| 197832 | isoniazid 300 MG Oral Tablet (300 mg daily from the results visit) |
| 198202 | rifampin 300 MG Oral Capsule (600 mg daily from the results visit) |
| 198181 | pyrazinamide 500 MG Oral Tablet (1500 mg daily for the eight-week intensive phase) |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet (1200 mg daily until susceptibility results at four weeks) |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet (25 mg daily with the isoniazid) |

The nicotine patches use the route "topical", as the other records with transdermal patches do: the generators' route list has no transdermal entry. Dose units are "{patch}".

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6 | ALT, AST, total bilirubin, alkaline phosphatase | U/L, mg/dL | laboratory |
| 1751-7 | Albumin | g/dL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 1988-5 | C reactive protein | mg/L | laboratory |
| 79878-5, 79879-3 | Visual acuity, right and left eye, ETDRS chart (before and during ethambutol) | {letters} | imaging |
| 72514-3 | Pain severity, 0 to 10 numeric rating (phantom limb pain) | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Qualitative results are procedures or note text, not observations: the sputum smears, nucleic acid amplification test, cultures and susceptibility (SNOMED 401274007), and the HIV, hepatitis B and hepatitis C tests. The Ishihara color-vision plates and the Amputee Mobility Predictor scores have no LOINC code used here and appear only in note text.

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). BMI uses the measured weight after amputation, which understates body fat; the notes give weight change rather than BMI targets.

## Procedures and encounters (SNOMED CT)

| Code | Display |
|---|---|
| 88312006 | Amputation of lower limb through tibia and fibula |
| 399208008 | Plain X-ray of chest (intake and two months) |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 401274007 | Mycobacteria microscopy, culture and sensitivities |
| 180373008 | Fitting of lower limb prosthesis |
| 229615004 | Prosthetic gait training |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 165 | HPV9 |

## Family history (HL7 v3 RoleCode)

MTH mother, FTH father, NBRO natural brother.
