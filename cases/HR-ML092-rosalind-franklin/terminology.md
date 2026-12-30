# Terminology — Rosalind Franklin

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav). The one HL7 family relationship code was copied from an earlier validated record.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C56.3 | Malignant neoplasm of bilateral ovaries |
| Z71.83 | Encounter for nonprocreative genetic counseling |
| D64.81 | Anemia due to antineoplastic chemotherapy |
| E89.41 | Symptomatic postprocedural ovarian failure |
| D69.59 | Other secondary thrombocytopenia |

C56.3 stays active because she is still under treatment. The removed deposits in the omentum are described in text and not coded. Z71.83 stands for the missing genetic work-up and is closed when the results are explained. No Z15 code (genetic susceptibility to cancer) is used, because a variant of uncertain significance is not a susceptibility. The nosebleed is described within D69.59; the adverse-effect code for the medicine would go with it on a claim. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 2637452 | niraparib 200 MG Oral Tablet |
| 2637449 | niraparib 100 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2619677 | 250 MG estradiol 0.001 MG/MG Topical Gel |
| 2619679 | 500 MG estradiol 0.001 MG/MG Topical Gel |

RxNorm names the estradiol gel by packet weight and strength: 250 mg of gel holds 0.25 mg of estradiol, and 500 mg holds 0.5 mg.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 446526009 | Debulking of neoplasm of ovary |
| 79841006 | Genetic counseling |
| 405825005 | Molecular genetic test |
| 433761009 | CT of thorax, abdomen and pelvis with contrast |
| 312681000 | Bone density scan |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

405825005 is used for both the blood and the tumor test; the text says which. 86013001 is the encounter code for the preventive visit and does not mean that she is healthy. CPT 99395, 99497 and 90471 appear only as plain text in the preventive visit. The family history uses HL7 v3 RoleCode FAMMEMB (family member), because the sources do not name the relationship.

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
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 10334-1 | CA-125 | Cancer Ag 125 [Units/volume] in Serum or Plasma | U/mL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The gene and tumor results, the bone density Z-score, the blood film and counts drawn between visits are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and survey scores in {score}.
