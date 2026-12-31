# Terminology — Maria Theresa

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on December 30, 2026 (tx.fhir.org for ICD-10-CM, LOINC, SNOMED CT and CVX; RxNav for RxNorm).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R06.09 | Other forms of dyspnea |
| I10 | Essential (primary) hypertension |
| E66.812 | Obesity, class 2 |
| J45.909 | Unspecified asthma, uncomplicated |
| H91.93 | Unspecified hearing loss, bilateral |
| R41.3 | Other amnesia |
| R60.0 | Localized edema |
| Z63.4 | Disappearance and death of family member |
| E78.5 | Hyperlipidemia, unspecified |
| H90.3 | Sensorineural hearing loss, bilateral |
| I50.32 | Chronic diastolic (congestive) heart failure |
| I11.0 | Hypertensive heart disease with heart failure |
| U07.1 | COVID-19 |

R06.09 stands for the breathlessness before its cause was known; I50.32 and I11.0 replace R06.09 and I10 after the catheter test. J45.909 records an untested label and is closed as provisional. Z63.4 is used for grief; no F code is used.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 979492 | losartan potassium 50 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 2123111 | NDA020503 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 1545658 | empagliflozin 10 MG Oral Tablet |
| 2562824 | finerenone 20 MG Oral Tablet |
| 2720069 | finerenone 40 MG Oral Tablet |
| 2601761 | 0.5 ML tirzepatide 5 MG/ML Auto-Injector |
| 2601743 | 0.5 ML tirzepatide 10 MG/ML Auto-Injector |
| 2601784 | 0.5 ML tirzepatide 15 MG/ML Auto-Injector |
| 2587898 | {20 (nirmatrelvir 150 MG Oral Tablet) / 10 (ritonavir 100 MG Oral Tablet) } Pack |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2601767 | 0.5 ML tirzepatide 20 MG/ML Auto-Injector |

Tirzepatide is coded by its generic clinical drug for each pen strength (0.5 mL pens). Atorvastatin, empagliflozin and finerenone 40 mg each have two entries, before and after the pause at the sick visit.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 187 | zoster recombinant |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 399208008 | Plain X-ray of chest |
| 127783003 | Spirometry |
| 252520007 | Methacholine challenge |
| 21727005 | Audiometric test |
| 433236007 | Transthoracic echocardiography |
| 419545005 | CT angiography of coronary artery with contrast |
| 40403005 | Catheterization of right heart |
| 43362002 | Fitting of hearing aid |
| 60554003 | Polysomnography |
| 768478000 | Supervision of exercise therapy by healthcare professional |
| 441041000124100 | Nutrition counseling |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 713603004 | Advance care planning |
| 24623002 | Screening mammography |

Wedge pressures, spirometry, the sleep index, the calcium score, the grief scale (PG-13-R) and the H2FPEF score are given in text only.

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
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 72172-0 | MoCA (of 30) | Total score [MoCA] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 59111-5 | Mitral E/e' ratio (echocardiogram) | Heart valve E velocity/Annulus E wave by US | {ratio} |
| 86924-8 | KCCQ-12 overall summary (0 to 100, higher is better) | Overall summary score [KCCQ-12] | {score} |
| 8302-2 | Body height | Body height | cm |
| 29463-7 | Body weight | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | Heart rate | /min |
| 9279-1 | Respiratory rate | Respiratory rate | /min |
| 8310-5 | Body temperature | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | Oxygen saturation in Arterial blood by Pulse oximetry | % |
