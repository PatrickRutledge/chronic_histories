# Terminology — Babe Ruth

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav). The one HL7 family relationship code was copied from an earlier validated record.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R93.0 | Abnormal findings on diagnostic imaging of skull and head, not elsewhere classified |
| R13.10 | Dysphagia, unspecified |
| R49.0 | Dysphonia |
| G50.1 | Atypical facial pain |
| H65.92 | Unspecified nonsuppurative otitis media, left ear |
| F17.290 | Nicotine dependence, other tobacco product, uncomplicated |
| C11.2 | Malignant neoplasm of lateral wall of nasopharynx |
| C77.0 | Secondary and unspecified malignant neoplasm of lymph nodes of head, face and neck |
| J38.01 | Paralysis of vocal cords and larynx, unilateral |
| H91.03 | Ototoxic hearing loss, bilateral |
| K12.33 | Oral mucositis (ulcerative) due to radiation |

C11.2 (lateral wall) follows the synthetic endoscopy. C11.2 and C77.0 stay active during the first year of follow-up. The adverse-effect code for cisplatin (T45.1X5A) would go with H91.03 on a claim. R93.0 and R49.0 stand for the presenting findings and close when the diagnosis is made. F17.290 covers cigars; chewing tobacco has its own code (F17.220), and one entry is kept for both. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 307675 | acetaminophen 32 MG/ML Oral Solution |
| 283523 | gabapentin 50 MG/ML Oral Solution |
| 359818 | nicotine 4 MG Oral Lozenge |
| 392038 | sodium fluoride 0.011 MG/MG Toothpaste |
| 1719003 | gemcitabine 1000 MG Injection |
| 309311 | cisplatin 1 MG/ML Injectable Solution |
| 1049604 | oxycodone hydrochloride 1 MG/ML Oral Solution |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |

The gemcitabine and cisplatin codes name the product; the doses are per infusion and were calculated for a body surface area of 2.3 m². The label calls the lozenge nicotine polacrilex.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 50585009 | Tooth extraction, multiple |
| 1220543000 | Endoscopy and biopsy of nasopharynx |
| 702724004 | MRI of head and neck with contrast |
| 480621000119104 | PET CT of whole body |
| 252577008 | Pure tone audiometry |
| 241149003 | Videofluoroscopy swallow |
| 441799006 | Intensity modulated radiation therapy |
| 281656009 | Hearing aid provision |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

86013001 is the encounter code for the preventive visit and does not mean that he is healthy. CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. The family history uses HL7 v3 RoleCode FAMMEMB (family member).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 751-8 | Absolute neutrophil count | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 47982-4 | EBV DNA in plasma | Epstein Barr virus DNA [#/volume] (viral load) in Serum or Plasma by NAA with probe detection | {copies}/mL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Hearing tests, scans and the swallow test are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, EBV DNA in {copies}/mL and survey scores in {score}.
