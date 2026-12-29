# Terminology — Teresa Carreño

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the sedimentation rate, C-reactive protein, urine albumin, lipoprotein(a) and questionnaire codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| H49.22 | Sixth [abducent] nerve palsy, left eye |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| E78.00 | Pure hypercholesterolemia, unspecified |
| M25.50 | Pain in unspecified joint |
| I10 | Essential (primary) hypertension |
| J20.9 | Acute bronchitis, unspecified |

H49.22 names the nerve and the side, so H53.2 (diplopia) is not coded as well. R03.0 stands for the raised readings at intake; I10 replaces it at the second visit, after a week of home readings. F17.210 stays in use throughout; "in early remission" is in the text of the preventive visit. M25.50 is used because the aching joints are not explained by a specific disease. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 636671 | varenicline 0.5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 722134 | amlodipine 5 MG / valsartan 160 MG Oral Tablet |
| 859747 | rosuvastatin calcium 10 MG Oral Tablet |
| 722137 | amlodipine 5 MG / valsartan 320 MG Oral Tablet |

Varenicline and the amlodipine with valsartan tablet each appear twice, once for each strength.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 816077007 | MRI of brain |
| 702684006 | Magnetic resonance angiography of head with contrast |
| 252878007 | Hess screening |
| 243216006 | Orthoptic treatment Fresnel prisms - base out |
| 29303009 | Electrocardiographic procedure |
| 399208008 | Plain X-ray of chest |
| 127783003 | Spirometry |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

816077007 is the code for MRI of the brain; the orbits were scanned in the same session and are described in the text. CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode MTH and FTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 4537-7 | Sedimentation rate (ESR) | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | mm/h |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 43583-4 | Lipoprotein(a) | Lipoprotein a [Moles/volume] in Serum or Plasma | nmol/L |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. The LDL range (up to 99 mg/dL) is a general laboratory range. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The Hess chart, prism strengths, PREVENT risk, OST and ORAI scores, spirometry values and home blood pressure averages are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, survey scores in {score}, and TSH in m[IU]/L.
