# Terminology — Mori Ōgai

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, and the newer survey and procedure codes, were looked up on December 23, 2026 (tx.fhir.org or RxNav). The routine laboratory codes, and any other code already used in this dataset, were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| N18.32 | Chronic kidney disease, stage 3b |
| I12.9 | Hypertensive chronic kidney disease with stage 1 through stage 4 chronic kidney disease, or unspecified chronic kidney disease |
| R05.3 | Chronic cough |
| R63.4 | Abnormal weight loss |
| E83.41 | Hypermagnesemia |
| T47.4X5A | Adverse effect of other laxatives, initial encounter |
| F17.290 | Nicotine dependence, other tobacco product, uncomplicated |
| D64.9 | Anemia, unspecified |
| K59.00 | Constipation, unspecified |
| A15.0 | Tuberculosis of lung |
| H54.61 | Unqualified visual loss, right eye, normal vision left eye |
| H46.3 | Toxic optic neuropathy |
| T37.1X5A | Adverse effect of antimycobacterial drugs, initial encounter |

H54.61 records reduced vision of the right eye with a normal left eye. H46.3 is paired with T37.1X5A for the medicine that caused it. D64.9 is used because the anemia had no proven cause at intake and resolved with the infection; it is not coded as anemia of kidney disease. A15.0, H46.3 and the symptom codes are closed when treated or explained.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 253017 | magnesium hydroxide 80 MG/ML Oral Suspension |
| 205304 | telmisartan 40 MG Oral Tablet |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 197832 | isoniazid 300 MG Oral Tablet |
| 198202 | rifampin 300 MG Oral Capsule |
| 198181 | pyrazinamide 500 MG Oral Tablet |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet |
| 639566 | vitamin B6 50 MG Oral Tablet |
| 205305 | telmisartan 80 MG Oral Tablet |
| 1488569 | dapagliflozin 10 MG Oral Tablet |
| 359817 | nicotine 2 MG Oral Lozenge |
| 428539 | chlorthalidone 12.5 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 189 | HepB-CpG |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 187 | zoster recombinant |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 27171005 | Urinalysis |
| 268400002 | 12 lead ECG |
| 1334074007 | Ultrasonography of bilateral kidneys and bladder |
| 68793005 | Serologic test |
| 399208008 | Plain X-ray of chest |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 7510005 | Color vision examination |
| 170525009 | Notification of tuberculosis |
| 1376038006 | Video directly observed therapy for tuberculosis |
| 78831002 | Comprehensive eye examination |
| 40701008 | Echocardiography |
| 104184002 | Sputum culture for mycobacterium |
| 401274007 | Mycobacteria microscopy, culture and sensitivities |
| 58427002 | Antibiotic measurement |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

Molecular test results, color plates, serology and susceptibility results are qualitative or have no matching numeric code here, and are given in text.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2028-9 | Bicarbonate (total CO2) | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 33863-2 | Cystatin C | Cystatin C [Mass/volume] in Serum or Plasma | mg/L |
| 98980-6 | eGFR (creatinine and cystatin C) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine and Cystatin C-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 2777-1 | Phosphate | Phosphate [Mass/volume] in Serum or Plasma | mg/dL |
| 2731-8 | Intact PTH | Parathyrin.intact [Mass/volume] in Serum or Plasma | pg/mL |
| 62292-8 | 25-hydroxyvitamin D | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 79876-9 | Visual acuity, right eye, with glasses (ETDRS letters) | Visual acuity best corrected Right eye by ETDRS eye chart | {letters} |
| 79877-7 | Visual acuity, left eye, with glasses (ETDRS letters) | Visual acuity best corrected Left eye by ETDRS eye chart | {letters} |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 18154-5 | Interventricular septum thickness in diastole (echocardiogram) | Interventricular septum Thickness during diastole by US | mm |
