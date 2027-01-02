# Terminology — E. Pauline Johnson

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| N63.11 | Unspecified lump in the right breast, upper outer quadrant |
| N64.4 | Mastodynia |
| L98.491 | Non-pressure chronic ulcer of skin of other sites limited to breakdown of skin |
| Z59.868 | Other specified financial insecurity |
| C50.411 | Malignant neoplasm of upper-outer quadrant of right female breast |
| C77.3 | Secondary and unspecified malignant neoplasm of axilla and upper limb lymph nodes |
| Z17.420 | Hormone receptor negative with human epidermal growth factor receptor 2 positive status |
| G89.3 | Neoplasm related pain (acute) (chronic) |
| R05.1 | Acute cough |

N63.11 and N64.4 stand for the findings at intake and are closed when C50.411 and G89.3 are recorded. L98.491 describes the broken skin and is kept because it was the finding that made the first visit urgent. Z17.420 gives the receptor status. R05.1 is closed when the cause is known; the virus is named in text. Z59.868 is used because Z59.86 is a category that needs a further character. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2267576 | fam-trastuzumab deruxtecan-nxki 100 MG Injection |
| 312078 | olanzapine 5 MG Oral Tablet |
| 312086 | ondansetron 8 MG Oral Tablet |

The dose of trastuzumab deruxtecan is given in milligrams, worked out from 5.4 mg/kg and made up from 100 mg vials.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 43204002 | Mammography of bilateral breasts |
| 12641000087107 | Ultrasonography of right breast and right axilla |
| 61651000087101 | Ultrasonography guided biopsy of right breast and right axilla |
| 443271005 | PET CT of whole body using fluorodeoxyglucose (18-F) |
| 433236007 | Transthoracic echocardiography |
| 241541005 | High resolution CT of lungs |
| 103735009 | Palliative care |
| 32485007 | Hospital admission |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

86013001 is the encounter code for the preventive visit and does not mean that she is healthy. CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode MTH and FTH.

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
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 72514-3 | Pain score (0 to 10), worst in the past day | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges follow the American Board of Internal Medicine table of adult ranges. Survey scores use the unit {score}. Receptor percentages, the ejection fraction and ruler measurements are given in text only.
