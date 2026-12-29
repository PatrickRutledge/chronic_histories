# Terminology — José Hernández

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, the troponin T, C-reactive protein, ejection fraction, NT-proBNP and questionnaire codes, and most procedure codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The remaining laboratory codes and the codes for advance care planning, serologic test and the stool test were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| J10.82 | Influenza due to other identified influenza virus with myocarditis |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension |
| E66.3 | Overweight |
| I10 | Essential (primary) hypertension |
| U07.1 | COVID-19 |

J10.82 names influenza from an identified seasonal virus together with myocarditis, so no separate myocarditis code is used. R03.0 stands for the raised readings until home measurement confirmed hypertension (I10).

## Medications (RxNorm)

| Code | Display |
|---|---|
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 197805 | ibuprofen 400 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 2587898 | {20 (nirmatrelvir 150 MG Oral Tablet) / 10 (ritonavir 100 MG Oral Tablet) } Pack |
| 308136 | amlodipine 2.5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

MED-001 and MED-010 are the same metoprolol tablet at the start and at the end of treatment, and MED-005 and MED-009 the same amlodipine tablet before and after the antiviral course. RxNorm codes nirmatrelvir with ritonavir as a pack; the structured dose of 300 mg is that of nirmatrelvir, and the ritonavir dose is in the text.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 772835009 | Detection of Influenza A virus using PCR - polymerase chain reaction technique |
| 33367005 | Angiography of coronary artery |
| 736793003 | MRI of heart with contrast |
| 399208008 | Plain X-ray of chest |
| 268400002 | 12 lead ECG |
| 122137005 | Measurement of Trypanosoma cruzi antibody |
| 433236007 | Transthoracic echocardiography |
| 164850009 | Ambulatory ECG |
| 80635001 | Cardiovascular stress test using treadmill |
| 713603004 | Advance care planning |
| 68793005 | Serologic test |
| 35140007 | Interferon gamma assay |
| 71711000112103 | Occult blood detected in feces by immunoassay |
| 871553007 | Detection of SARS-CoV-2 antigen |

The Trypanosoma cruzi antibody, tuberculosis, HIV and hepatitis tests give positive or negative answers, so they are recorded as procedures and in note text, not as numbers. The ejection fractions from the two MRI scans are in text only, because the scans were not done on visit dates.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 67151-1 | High-sensitivity troponin T | Troponin T.cardiac [Mass/volume] in Serum or Plasma by High sensitivity method | ng/L |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
