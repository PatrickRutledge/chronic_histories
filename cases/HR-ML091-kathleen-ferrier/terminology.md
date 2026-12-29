# Terminology — Kathleen Ferrier

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the neutrophil, calcium, urea nitrogen, vitamin D, cystatin C, albumin, alkaline phosphatase, pain, ESAS and PHQ-9 codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C50.911 | Malignant neoplasm of unspecified site of right female breast |
| M54.6 | Pain in thoracic spine |
| M79.652 | Pain in left thigh |
| E55.9 | Vitamin D deficiency, unspecified |
| C79.51 | Secondary malignant neoplasm of bone |
| G89.3 | Neoplasm related pain (acute) (chronic) |
| Z17.411 | Hormone receptor positive with human epidermal growth factor receptor 2 negative status |
| K52.1 | Toxic gastroenteritis and colitis |

C50.911 stays active because she is under treatment for the cancer; the quadrant is not specified. M54.6 and M79.652 stand for the two pains at intake and are closed when C79.51 and G89.3 are recorded. Z17.411 gives the receptor status of the biopsy. K52.1 is used for diarrhea caused by a medicine; the adverse-effect code T45.1X5A would go with it on a claim. No fracture code is used, because the bone did not break. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313195 | tamoxifen 20 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 310592 | goserelin 3.6 MG Drug Implant |
| 727762 | 5 ML fulvestrant 50 MG/ML Prefilled Syringe |
| 1946842 | abemaciclib 150 MG Oral Tablet |
| 1046398 | 1.7 ML denosumab 70 MG/ML Injection |
| 282465 | calcium carbonate 1250 MG Oral Tablet |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule |

The fulvestrant dose of 500 mg is two syringes of 250 mg. The calcium tablet of 1250 mg calcium carbonate holds 500 mg of calcium.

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
| 1290471002 | Plain X-ray of femur, anteroposterior and lateral views |
| 431985004 | MRI of spine with contrast |
| 443271005 | PET CT of whole body using fluorodeoxyglucose (18-F) |
| 432371004 | CT guided biopsy of bone |
| 31988001 | Flexible fiberoptic laryngoscopy with stroboscopy |
| 1193608002 | Prophylactic internal fixation of femur |
| 33195004 | External beam radiation therapy procedure |
| 103735009 | Palliative care |
| 433761009 | CT of thorax, abdomen and pelvis with contrast |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

33195004 is used for both courses of radiation; the site is in the text. 86013001 is the encounter code for the preventive visit and does not mean that she is healthy. CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode MTH and FTH.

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
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 62292-8 | 25-hydroxyvitamin D | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL |
| 72514-3 | Pain score (0 to 10), worst in the past day | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 751-8 | Absolute neutrophil count | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 3094-0 | Urea nitrogen (BUN) | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 33863-2 | Cystatin C | Cystatin C [Mass/volume] in Serum or Plasma | mg/L |
| 112493-2 | ESAS total (0 to 90) | Total score [Edmonton Symptom Assessment System] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The Mirels score, receptor percentages, orthostatic readings and results drawn between visits are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and survey scores in {score}.
