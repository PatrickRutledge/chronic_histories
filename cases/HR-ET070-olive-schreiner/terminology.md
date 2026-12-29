# Terminology — Olive Schreiner

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All diagnosis, medicine, vaccine and procedure codes were looked up on December 28, 2026 (tx.fhir.org or RxNav), as were the spirometry, Asthma Control Test, FeNO, peak flow, eosinophil, IgE, NT-proBNP, vitamin D and bone density codes. The other result codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| J45.50 | Severe persistent asthma, uncomplicated |
| R07.89 | Other chest pain |
| I25.10 | Atherosclerotic heart disease of native coronary artery without angina pectoris |
| E78.00 | Pure hypercholesterolemia, unspecified |
| J30.89 | Other allergic rhinitis |
| J45.51 | Severe persistent asthma with (acute) exacerbation |
| J82.83 | Eosinophilic asthma |
| M85.89 | Other specified disorders of bone density and structure, multiple sites |

Chest tightness, R07.89, stands in at intake for a cause not yet known and is resolved at the second visit, when the scan shows coronary plaque (I25.10). J45.50 describes how severe the asthma is and J82.83 its eosinophilic type, so both stay active. J45.51 is the code for the attack and is resolved at the four-month review; a claim for the sick visit would carry J45.51 and not J45.50. ICD-10-CM has no separate code for low bone mass in several places; M85.89 is used. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 896228 | 60 ACTUAT fluticasone propionate 0.5 MG/ACTUAT / salmeterol 0.05 MG/ACTUAT Dry Powder Inhaler |
| 2123111 | NDA020503 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 1797907 | fluticasone propionate 0.05 MG/ACTUAT Metered Dose Nasal Spray |
| 1667880 | 60 ACTUAT tiotropium 0.00125 MG/ACTUAT Inhalation Spray |
| 859751 | rosuvastatin calcium 20 MG Oral Tablet |
| 312615 | prednisone 20 MG Oral Tablet |
| 2170990 | 1 ML mepolizumab 100 MG/ML Auto-Injector |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |

The albuterol code names one manufacturer's product because RxNav returned no code without one. Inhaler and spray doses are written as {inhalation}, {puff} or {spray}. Vitamin D3 25 mcg is 1,000 IU.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 127783003 | Spirometry |
| 268400002 | 12 lead ECG |
| 399208008 | Plain X-ray of chest |
| 397691009 | Allergen specific IgE antibody measurement, quantitative |
| 122122006 | Measurement of Strongyloides species antibody |
| 419545005 | CT angiography of coronary artery with contrast |
| 312681000 | Bone density scan |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396, 99497, 90471 and 90472 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode MTH (mother) and NSIS (natural sister). The morphine intolerance uses SNOMED CT 373529000 (Morphine) and 422400008 (Vomiting).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 711-2 | Blood eosinophils | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 19113-0 | Total IgE | IgE [Units/volume] in Serum or Plasma | [IU]/mL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 20157-4 | FEV1 before bronchodilator | FEV1 --pre bronchodilation | L |
| 20152-5 | FEV1 percent predicted before bronchodilator | FEV1 measured/predicted | % |
| 19876-2 | FVC before bronchodilator | Forced vital capacity [Volume] Respiratory system by Spirometry --pre bronchodilation | L |
| 19926-5 | FEV1/FVC before bronchodilator | FEV1/FVC | {ratio} |
| 20155-8 | FEV1 after bronchodilator | FEV1 --post bronchodilation | L |
| 69970-2 | FEV1/FVC after bronchodilator | FEV1/FVC --post bronchodilation | {ratio} |
| 96269-6 | FeNO | Fractional concentration of exhaled nitric oxide | [ppb] |
| 82668-5 | Asthma Control Test | Total score [ACT] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 19935-6 | Peak expiratory flow | Maximum expiratory gas flow Respiratory system airway by Peak flow meter | L/min |
| 1989-3 | 25-hydroxyvitamin D | 25-hydroxyvitamin D3 [Mass/volume] in Serum or Plasma | ng/mL |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 38263-0 | Femoral neck T-score (DXA) | DXA Femur [T-score] Bone density | {T-score} |
| 38264-8 | Total hip T-score (DXA) | DXA Hip [T-score] Bone density | {T-score} |
| 38267-1 | Lumbar spine T-score (DXA, L1 to L4) | DXA Lumbar spine [T-score] Bone density | {T-score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. Lung function limits are the GLI Global race-neutral values for a woman of 58 and 155 cm, computed from the published spreadsheet. The FeNO limit of 25 ppb is a general one; GINA uses 20 ppb in people on high-dose inhaled steroid. The peak flow limit is 80 percent of her own best. eGFR (CKD-EPI 2021) is calculated from the record's own values. The coronary calcium score and home blood pressures are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, FEV1/FVC in {ratio}, scores in {score}, T-scores in {T-score}, FeNO in [ppb] and IgE in [IU]/mL.
