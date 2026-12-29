# Terminology — Jenny Lind

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure, laboratory and questionnaire codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The vital-sign, blood-count panel and family relationship codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R49.0 | Dysphonia |
| E61.1 | Iron deficiency |
| J38.2 | Nodules of vocal cords |
| J04.0 | Acute laryngitis |

R49.0 is a symptom code. It stays beside J38.2 because it was the reason for the consultation, muscle tension adds to it, and it is followed with its own measure. E61.1 is used because the hemoglobin is normal; D50 codes are for anemia. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures, encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 31988001 | Flexible fiberoptic laryngoscopy with stroboscopy |
| 49077009 | Flexible fiberoptic laryngoscopy |
| 439958008 | Sampling of cervix for Papanicolaou smear |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99395, 99497 and 90471 appear only as plain text in the preventive visit. The family relationship uses HL7 v3 RoleCode HSIS.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | Red cell size (MCV) | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record; the lower limit for ferritin is the diagnostic limit of 30 ng/mL. The SVHI-10 score and the time she can hold a note are given in text only. Units without a plain display follow the earlier records: survey scores in {score} and TSH in m[IU]/L.
