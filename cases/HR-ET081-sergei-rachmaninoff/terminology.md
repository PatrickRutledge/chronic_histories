# Terminology — Sergei Rachmaninoff

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C43.4 | Malignant melanoma of scalp and neck |
| I10 | Essential (primary) hypertension |
| M18.0 | Bilateral primary osteoarthritis of first carpometacarpal joints |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| C77.0 | Secondary and unspecified malignant neoplasm of lymph nodes of head, face and neck |
| M06.4 | Inflammatory polyarthropathy |

C43.4 and C77.0 stay active because treatment and close follow-up for melanoma go on after the surgery. M06.4 stands for the arthritis caused by pembrolizumab; on a claim it would be joined by T45.AX5A (adverse effect of immune checkpoint inhibitors). His past depression is history and is not coded. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 1657750 | 4 ML pembrolizumab 25 MG/ML Injection |
| 198145 | prednisone 10 MG Oral Tablet |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 312617 | prednisone 5 MG Oral Tablet |
| 105585 | methotrexate 2.5 MG Oral Tablet |
| 310410 | folic acid 1 MG Oral Tablet |
| 308135 | amlodipine 10 MG Oral Tablet |

RxNorm names pembrolizumab by the vial (4 mL of 25 mg/mL, 100 mg). One dose of 400 mg uses four vials.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 312968005 | Excision biopsy of skin lesion |
| 177302005 | Wide excision of skin lesion |
| 396487001 | Sentinel lymph node biopsy |
| 405825005 | Molecular genetic test |
| 443271005 | PET CT of whole body using fluorodeoxyglucose (18-F) |
| 816077007 | MRI of brain |
| 4041000087108 | Plain X-ray of bilateral hands |
| 228540009 | Hand therapy |
| 16446541000119100 | Ultrasonography of soft tissue of head and neck |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

HCPCS G0439 and CPT 99497 appear only as plain text in the wellness visit.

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
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4537-7 | Sedimentation rate (ESR) | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | mm/h |
| 2157-6 | Creatine kinase | Creatine kinase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Pathology, BRAF, scans, troponin, uric acid, antibodies and hepatitis tests are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and survey scores in {score}.
