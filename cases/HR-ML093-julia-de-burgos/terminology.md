# Terminology — Julia de Burgos

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R49.0 | Dysphonia |
| F10.20 | Alcohol dependence, uncomplicated |
| K70.0 | Alcoholic fatty liver |
| J38.3 | Other diseases of vocal cords |
| D14.1 | Benign neoplasm of larynx |
| J04.0 | Acute laryngitis |

D14.1 is the code for a papilloma of the larynx, a benign tumor. ICD-10-CM has no separate code for recurrent respiratory papillomatosis among the codes that we checked. B97.7 (Papillomavirus as the cause of diseases classified elsewhere) could be added on a claim; the record gives the virus in the text. J38.3 is used only for the weeks before the tissue result. F10.20 is the usual code for a moderate alcohol use disorder. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1483744 | naltrexone hydrochloride 50 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 52 | Hep A, adult |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 31988001 | Flexible fiberoptic laryngoscopy with stroboscopy |
| 441491005 | Ultrasound elastography of liver |
| 167252002 | Urine pregnancy test |
| 1204345008 | Microlaryngoscopy and biopsy |
| 173019002 | Microtherapeutic endoscopic extirpation of lesion of larynx using laser |
| 35904009 | Human papillomavirus DNA detection |
| 311556008 | Voice therapy regime |
| 16334891000119106 | Low dose computed tomography of chest without contrast |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 447985005 | Excision of lesion of larynx using laser |
| 1148678002 | Screening for malignant neoplasm of cervix done |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99395, 90471, 90472 and 87811 appear only as plain text and were not looked up. Family relationships use HL7 v3 RoleCode MTH, FTH and NSIB, as in earlier records.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2324-2 | GGT | Gamma glutamyl transferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 74661-0 | PEth | Phosphatidylethanol [Mass/volume] in Blood | ng/mL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 77615-3 | Liver stiffness (transient elastography) | Liver stiffness by US.transient elastography | kPa |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

No LOINC code was found for the Voice Handicap Index-10, so its scores are in the text only. Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and scores in {score}.
