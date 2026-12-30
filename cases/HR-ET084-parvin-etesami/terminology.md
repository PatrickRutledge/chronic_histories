# Terminology — Parvin E'tesami

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R50.9 | Fever, unspecified |
| Z20.09 | Contact with and (suspected) exposure to other intestinal infectious diseases |
| D64.9 | Anemia, unspecified |
| N92.0 | Excessive and frequent menstruation with regular cycle |
| A01.00 | Typhoid fever, unspecified |
| Z16.24 | Resistance to multiple antibiotics |
| D50.0 | Iron deficiency anemia secondary to blood loss (chronic) |
| J02.0 | Streptococcal pharyngitis |
| Z71.84 | Encounter for health counseling related to travel |

Z20.09 is used for the exposure in Pakistan and for the watch on lasting carriage. Z22.0 (carrier of typhoid) is not used, because she never became a carrier. A01.00 is used because the illness had no complication. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 248656 | azithromycin 500 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 834102 | penicillin V potassium 500 MG Oral Tablet |
| 864675 | atovaquone 250 MG / proguanil hydrochloride 100 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 101 | typhoid, ViCPs |
| 52 | Hep A, adult |
| 10 | IPV |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 30088009 | Blood culture |
| 12845003 | Malaria smear |
| 117028002 | Stool culture |
| 171121004 | HIV screening |
| 167252002 | Urine pregnancy test |
| 268400002 | 12 lead ECG |
| 312880001 | Taking throat swab |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 412814003 | Tissue transglutaminase IgA measurement |
| 700152009 | Human papilloma virus screening |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

The results of cultures, smears, the rapid throat test, HIV, dengue and pregnancy tests are positive or negative, so they are recorded as procedures with the result in words. The dengue test is named in the text of the HIV entry and has no code of its own. CPT 87880, 99395, 90471 and 90472 appear only as plain text and were not looked up. The family relationship uses HL7 v3 RoleCode FTH (father).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
