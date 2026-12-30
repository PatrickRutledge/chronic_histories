# Terminology — Joan of Arc

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All diagnosis, medicine, vaccine and procedure codes, and the PC-PTSD-5 code, were looked up on December 29, 2026 (tx.fhir.org or RxNav). The other laboratory and questionnaire codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| M25.612 | Stiffness of left shoulder, not elsewhere classified |
| M79.5 | Residual foreign body in soft tissue |
| Z28.39 | Other underimmunization status |
| S04.72XD | Injury of accessory nerve, left side, subsequent encounter |
| L02.416 | Cutaneous abscess of left lower limb |

S04.72XD marks a later visit for an old injury. The shoulder problem uses the stiffness code because ICD-10-CM has no single code for a weak and painful shoulder; the text carries the meaning. The causes of the wounds are in the text only. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197805 | ibuprofen 400 MG Oral Tablet |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 03 | MMR |
| 165 | HPV9 |
| 140 | Influenza, split virus, trivalent, PF |
| 113 | Td (adult), 5 Lf tetanus toxoid, preservative free, adsorbed |
| 189 | HepB-CpG |
| 13 | TIG |
| 203 | meningococcal conjugate quadrivalent, MenACWY-TT (MCV4) |
| 10 | IPV |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 167252002 | Urine pregnancy test |
| 783543007 | Plain X-ray of shoulder |
| 1290471002 | Plain X-ray of femur, anteroposterior and lateral views |
| 42803009 | Electromyography |
| 51110005 | Nerve conduction study |
| 1354766007 | Ultrasonography of peripheral nerve |
| 716818006 | Doppler ultrasonography of subclavian artery |
| 91251008 | Physical therapy procedure |
| 241514000 | Ultrasonography of soft tissue mass |
| 446403000 | Incision and drainage of abscess of skin |
| 23331009 | Removal of foreign body from skin with incision |
| 401294003 | Wound microscopy, culture and sensitivities |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99395 and 90471 appear only as plain text.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 72514-3 | Shoulder pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 102017-1 | PC-PTSD-5 | PC-PTSD-5 score [PC-PTSD-5] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. QuickDASH is given in text only, because no LOINC code for it was found. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and scores in {score}.
