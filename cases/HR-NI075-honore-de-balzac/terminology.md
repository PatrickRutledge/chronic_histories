# Terminology — Honoré de Balzac

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, most procedure codes and the NT-proBNP, magnesium and ankle-brachial index codes were looked up on December 27, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I50.9 | Heart failure, unspecified |
| I11.0 | Hypertensive heart disease with heart failure |
| E66.811 | Obesity, class 1 |
| Z72.89 | Other problems related to lifestyle |
| R73.03 | Prediabetes |
| E78.2 | Mixed hyperlipidemia |
| I50.32 | Chronic diastolic (congestive) heart failure |
| G47.33 | Obstructive sleep apnea (adult) (pediatric) |
| S81.812A | Laceration without foreign body, left lower leg, initial encounter |
| H52.4 | Presbyopia |

I50.9 stands for the heart failure at intake, before its type was known; I50.32 replaces it after the echocardiogram. Z72.89 records high caffeine intake with short sleep; no caffeine-related F code is used. S81.812A is used for the skin tear.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313988 | furosemide 40 MG Oral Tablet |
| 1545658 | empagliflozin 10 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 2562824 | finerenone 20 MG Oral Tablet |
| 2720069 | finerenone 40 MG Oral Tablet |
| 310429 | furosemide 20 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 2553501 | 0.5 ML semaglutide 0.5 MG/ML Auto-Injector |
| 2553601 | 0.5 ML semaglutide 1 MG/ML Auto-Injector |
| 197805 | ibuprofen 400 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2553802 | 0.5 ML semaglutide 2 MG/ML Auto-Injector |
| 2553901 | 0.75 ML semaglutide 2.27 MG/ML Auto-Injector |
| 2554102 | 0.75 ML semaglutide 3.2 MG/ML Auto-Injector |

Semaglutide is coded by its generic clinical drug for each pen strength (Wegovy pens). MED-006 and MED-013 are the same tablet in two periods.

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
| 433236007 | Transthoracic echocardiography |
| 60554003 | Polysomnography |
| 419545005 | CT angiography of coronary artery with contrast |
| 47545007 | Continuous positive airway pressure ventilation treatment |
| 441041000124100 | Nutrition counseling |
| 225358003 | Wound care |
| 78831002 | Comprehensive eye examination |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

The apnea index, CPAP readings, calcium score and aldosterone-to-renin ratio are given in text only. LOINC 77194-9 does not name a side; the label does.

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
| 59111-5 | Mitral E/e' ratio, average (echocardiogram) | Heart valve E velocity/Annulus E wave by US | {ratio} |
| 77194-9 | Ankle-brachial index, left (injured) leg | Ankle-brachial index | {ratio} |
