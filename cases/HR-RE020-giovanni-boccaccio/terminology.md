# Terminology — Giovanni Boccaccio

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, the procedure codes and the liver, C-reactive protein and lactate result codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I50.9 | Heart failure, unspecified |
| I48.19 | Other persistent atrial fibrillation |
| I10 | Essential (primary) hypertension |
| L85.3 | Xerosis cutis |
| R94.5 | Abnormal results of liver function studies |
| I50.22 | Chronic systolic (congestive) heart failure |
| I42.8 | Other cardiomyopathies |
| K76.1 | Chronic passive congestion of liver |
| E66.3 | Overweight |
| L03.311 | Cellulitis of abdominal wall |

I50.9 stands for the heart failure at intake, before its type was known; I50.22 replaces it after the echocardiogram. R94.5 stands for the raised liver tests until their cause was known, and K76.1 replaces it. I42.8 is used for arrhythmia-induced cardiomyopathy, which has no code of its own. Hypertension is coded I10 because the heart failure is attributed to the rhythm.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1364445 | apixaban 5 MG Oral Tablet |
| 313988 | furosemide 40 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 1085636 | triamcinolone acetonide 0.001 MG/MG Topical Ointment |
| 204754 | petrolatum 1 MG/MG Topical Ointment |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 866412 | 24 HR metoprolol succinate 100 MG Extended Release Oral Tablet |
| 1545658 | empagliflozin 10 MG Oral Tablet |
| 1656340 | sacubitril 24 MG / valsartan 26 MG Oral Tablet |
| 1656349 | sacubitril 49 MG / valsartan 51 MG Oral Tablet |
| 313096 | spironolactone 25 MG Oral Tablet |
| 310429 | furosemide 20 MG Oral Tablet |
| 1656354 | sacubitril 97 MG / valsartan 103 MG Oral Tablet |
| 1665021 | ceftriaxone 1000 MG Injection |
| 309114 | cephalexin 500 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |

Metoprolol succinate, sacubitril-valsartan and furosemide appear once for each dose step. MED-004 and MED-018 are the same ointment in two periods. RxNorm writes the 0.1 percent ointment as 0.001 MG/MG.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 115 | Tdap |
| 187 | zoster recombinant |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 399208008 | Plain X-ray of chest |
| 1237125003 | Optical dermatoscopy of skin |
| 105377009 | Ultrasonography of liver |
| 433236007 | Transthoracic echocardiography |
| 419545005 | CT angiography of coronary artery with contrast |
| 180325003 | Direct current cardioversion |
| 1356786008 | MRI of heart with late gadolinium enhancement |
| 60554003 | Polysomnography |
| 707831001 | Percutaneous transluminal ablation of pulmonary vein to left atrium conducting system |
| 30088009 | Blood culture |
| 75385009 | CT of thorax with contrast |
| 35161000087102 | 14 day ambulatory electrocardiographic monitoring |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

The MRI ejection fraction, calcium score, apnea index, hepatitis tests and the tests between visits are given in text only.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2324-2 | GGT | Gamma glutamyl transferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 86924-8 | KCCQ-12 overall summary (0 to 100, higher is better) | Overall summary score [KCCQ-12] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 18154-5 | Interventricular septum thickness in diastole (echocardiogram) | Interventricular septum Thickness during diastole by US | mm |
| 79984-1 | Left atrial volume index (echocardiogram) | Left atrial End-systolic volume (by US.2D+Calculated by biplane method of disks)/Body surface area | mL/m2 |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2524-7 | Lactate | Lactate [Moles/volume] in Serum or Plasma | mmol/L |
