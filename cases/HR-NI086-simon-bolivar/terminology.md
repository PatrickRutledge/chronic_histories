# Terminology — Simón Bolívar

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure and most result codes were looked up on December 29, 2026 (tx.fhir.org or RxNav). The other laboratory and questionnaire codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| J47.9 | Bronchiectasis, uncomplicated |
| R04.2 | Hemoptysis |
| R63.4 | Abnormal weight loss |
| B96.5 | Pseudomonas (aeruginosa) (mallei) (pseudomallei) as the cause of diseases classified elsewhere |
| J47.1 | Bronchiectasis with (acute) exacerbation |

J47.9 is the lasting diagnosis; J47.1 is used only for the flare, which has its own dates. B96.5 names the germ and is never used alone on a claim. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 197512 | ciprofloxacin 750 MG Oral Tablet |
| 348719 | tobramycin 60 MG/ML Inhalation Solution |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet |

Tobramycin 60 mg/mL is the 300 mg/5 mL ampule. The two courses are two entries with the same code. The albuterol code is the generic clinical drug in RxNorm; its name carries the number of a marketed product.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 241541005 | High resolution CT of lungs |
| 122384004 | Mycobacterium tuberculosis DNA assay |
| 710311002 | HIV-1/HIV-2 antigen/antibody combination immunoassay |
| 104204008 | Microbiologic smear with interpretation, acid fast stain method |
| 35140007 | Interferon gamma assay |
| 104173009 | Microbial culture of sputum |
| 127783003 | Spirometry |
| 229294007 | Active cycle of breathing technique |
| 127779003 | Oscillating positive expiratory pressure (flutter) physiotherapy |
| 121914001 | Measurement of Histoplasma capsulatum antibody |
| 122063002 | Measurement of Paracoccidioides brasiliensis antibody |
| 168172001 | Sweat test |
| 104184002 | Sputum culture for mycobacterium |
| 399208008 | Plain X-ray of chest |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

The code for the rapid molecular test names a DNA assay and is the closest one found. The Histoplasma antigen test is in the text of the antibody entry. CPT 99396, 90471 and 71046 appear only as plain text. Family relationships use HL7 v3 RoleCode FTH and MTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 711-2 | Eosinophils | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 6301-6 | INR | INR in Platelet poor plasma by Coagulation assay | {INR} |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 20150-9 | FEV1 | FEV1 | L |
| 20152-5 | FEV1, percent of predicted | FEV1 measured/predicted | % |
| 19113-0 | Total IgE | IgE [Units/volume] in Serum or Plasma | [IU]/mL |
| 6025-1 | Aspergillus IgE | Aspergillus fumigatus IgE Ab [Units/volume] in Serum | k[IU]/L |
| 2465-3 | IgG | IgG [Mass/volume] in Serum or Plasma | mg/dL |
| 2458-8 | IgA | IgA [Mass/volume] in Serum or Plasma | mg/dL |
| 2472-9 | IgM | IgM [Mass/volume] in Serum or Plasma | mg/dL |
| 1825-9 | Alpha-1 antitrypsin | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | mg/dL |
| 8636-3 | QTc interval (electrocardiogram) | Q-T interval corrected | ms |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The expected FEV1 of 3.54 L is synthetic. FVC, the sweat test and the severity score are in text only. Units without a plain UCUM display follow the earlier records: total IgE in [IU]/mL, Aspergillus IgE in k[IU]/L, eGFR in mL/min/{1.73_m2}, INR in {INR}, inhaler puffs in {puff} and scores in {score}.
