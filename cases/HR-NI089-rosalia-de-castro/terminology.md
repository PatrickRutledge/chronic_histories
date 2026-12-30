# Terminology — Rosalía de Castro

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| D50.0 | Iron deficiency anemia secondary to blood loss (chronic) |
| N92.1 | Excessive and frequent menstruation with irregular cycle |
| C54.1 | Malignant neoplasm of endometrium |
| Z85.42 | Personal history of malignant neoplasm of other parts of uterus |
| E89.41 | Symptomatic postprocedural ovarian failure |
| J20.9 | Acute bronchitis, unspecified |

C54.1 is the code until the final tissue report. After complete removal, with no further treatment planned, follow-up is coded Z85.42. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2274408 | 10 ML ferric derisomaltose 100 MG/ML Injection |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2637141 | fezolinetant 45 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 43 | Hep B, adult |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 167252002 | Urine pregnancy test |
| 416107004 | Cervical cytology test |
| 386802000 | Endometrial biopsy |
| 426491001 | Transvaginal ultrasound examination of female genital tract |
| 252416005 | Histopathology test |
| 718520009 | Intravenous infusion of iron |
| 433138001 | MRI of pelvis with contrast |
| 414575003 | Laparoscopic total abdominal hysterectomy and bilateral salpingo-oophorectomy |
| 396487001 | Sentinel lymph node biopsy |
| 399208008 | Plain X-ray of chest |
| 241686001 | Dual energy X-ray absorptiometry |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

The word "abdominal" in the display of 414575003 is part of the SNOMED CT wording; the operation in this record was done by keyhole surgery. CPT 99396, 90471, 90472 and 71046 appear only as plain text and were not looked up. The mother's relationship uses HL7 v3 RoleCode MTH, as in earlier records.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 38267-1 | Lumbar spine T-score (DXA) | DXA Lumbar spine [T-score] Bone density | {T-score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

TSH prints in the UCUM form m[IU]/L, which means mU/L. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}, the bone density score {T-score}. The tissue results (grade, mismatch repair proteins, p53, estrogen receptor, stage) are in the text only. The sources of the reference ranges are in `sources.md`.
