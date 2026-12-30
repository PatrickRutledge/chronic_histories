# Terminology — José Martí

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| N50.811 | Right testicular pain |
| N50.89 | Other specified disorders of the male genital organs |
| L90.5 | Scar conditions and fibrosis of skin |
| H04.123 | Dry eye syndrome of bilateral lacrimal glands |
| Z65.1 | Imprisonment and other incarceration |
| S30.22XS | Contusion of scrotum and testes, sequela |
| N20.1 | Calculus of ureter |

N50.89 is used for the lump until the cause was known. S30.22XS (late effect of a bruise of the scrotum and testicles) is used for the scar, because the injury is described as a blow; the record marks it as provisional. N50.811 is the closest code for pain of the testicle, cord and groin together. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet |
| 310431 | gabapentin 300 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 27171005 | Urinalysis |
| 40675008 | Serologic test for syphilis |
| 171121004 | HIV screening |
| 64411004 | Hepatitis C antibody measurement |
| 399208008 | Plain X-ray of chest |
| 171126009 | Tuberculosis screening |
| 1220587009 | Ultrasonography of scrotum |
| 167576009 | Urine culture - acid-fast bacilli |
| 16444991000119109 | CT of kidney-ureter-bladder without contrast |
| 58396001 | Calculus analysis, qualitative |
| 1345060009 | Ultrasonography of kidney, ureter and urinary bladder |
| 265778005 | Local anesthetic nerve block |
| 11900001 | Semen analysis |
| 1365656003 | Microsurgical denervation of spermatic cord |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

We found no SNOMED CT code for a block of the spermatic cord, so the general nerve-block code is used. The tuberculosis blood test also has a general code. CPT 99395, 90471 and 90472 appear only as plain text and were not looked up. The family relationship uses HL7 v3 RoleCode NSIS.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 1834-1 | AFP | Alpha-1-Fetoprotein [Mass/volume] in Serum or Plasma | ng/mL |
| 21198-7 | Beta-hCG | Choriogonadotropin.beta subunit [Units/volume] in Serum or Plasma | U/L |
| 14804-9 | LDH | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | U/L |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 72514-3 | Worst usual pain in the past week (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

For LDH the older general code 2532-0 is inactive, so 14804-9 is used. Positive and negative results are recorded as procedures. The TWIST and PC-PTSD-5 scores are in the text only. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age; its unit is mL/min/{1.73_m2}. Scores use {score}. The sources of the reference ranges are in `sources.md`.
