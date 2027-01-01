# Terminology — Franz Schubert

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All codes, the vital-sign codes included, were looked up on December 31, 2026 (tx.fhir.org or RxNav), except the family code MTH, which was carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| A51.39 | Other secondary syphilis of skin |
| A51.32 | Syphilitic alopecia |
| R45.82 | Worries |
| R68.89 | Other general symptoms and signs |

R68.89 stands for the Jarisch-Herxheimer reaction. No allergy code is used, because the reaction is not an allergy. The mouth patches are described in the text of the first problem.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 106258 | hydrocortisone 10 MG/ML Topical Cream |
| 731570 | 4 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe |
| 198440 | acetaminophen 500 MG Oral Tablet |

Penicillin is written as 4 mL (2.4 million units), because units of penicillin have no plain UCUM display.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 84728005 | Neurological examination |
| 104334001 | Treponema pallidum antibody confirmatory test |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 398452009 | Chlamydia trachomatis nucleic acid assay |
| 398381009 | Neisseria gonorrhoeae nucleic acid detection |
| 713603004 | Advance care planning |

Positive and negative results are recorded as procedures. The VDRL from the other clinic and the titer of the diluted intake sample are given in text only.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 31147-2 | RPR titer | Reagin Ab [Titer] in Serum by RPR | {titer} |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |

RPR titers are numbers with unit {titer}, the text range "Nonreactive" and the flag A. The nine vital-sign codes are 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5.

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

## Family history (HL7 RoleCode)

| Code | Display |
|---|---|
| MTH | mother |
| NSIB | natural sibling |
