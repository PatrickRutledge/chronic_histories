# Terminology — Anita Malfatti

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Every code in the tables below, vital signs included, was looked up on December 28 or 29, 2026 (tx.fhir.org or RxNav), and the display is the one returned.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| Q74.0 | Other congenital malformations of upper limb(s), including shoulder girdle |
| R20.2 | Paresthesia of skin |
| M77.12 | Lateral epicondylitis, left elbow |
| G56.02 | Carpal tunnel syndrome, left upper limb |
| L03.012 | Cellulitis of left finger |

Q74.0 has no side; the text says right. R20.2 stands for the numb fingers at intake and is closed when G56.02 is recorded. M77.12 is titled "epicondylitis"; the notes call it a tendon problem. ICD-10-CM puts an infected nail fold (paronychia) under cellulitis of the finger, L03.01-. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |

Methylprednisolone acetate for the carpal tunnel injection is in the procedure text only, because the medicine list has no route for it.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Allergy, procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |
| 408870003 | Musculoskeletal care assessment |
| 1354766007 | Ultrasonography of peripheral nerve |
| 182641004 | Injection of carpal tunnel |
| 410155007 | Occupational therapy assessment |
| 241012007 | Drainage of paronychia |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. The family relationship uses HL7 v3 RoleCode FTH.

## Results and vital signs (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 72514-3 | Pain score (0 to 10), left elbow, worst in the past day | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 91612-2 | PROMIS upper extremity T-score | PROMIS upper extremity version 2.0 T-score | {score} |
| 83173-5 | Grip strength, left hand | Grip strength Hand - left Dynamometer | kg |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 8302-2 | Vital sign | Body height | cm |
| 29463-7 | Vital sign | Body weight | kg |
| 39156-5 | Vital sign | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Vital sign | Systolic blood pressure | mm[Hg] |
| 8462-4 | Vital sign | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Vital sign | Heart rate | /min |
| 9279-1 | Vital sign | Respiratory rate | /min |
| 8310-5 | Vital sign | Body temperature | Cel |
| 59408-5 | Vital sign | Oxygen saturation in Arterial blood by Pulse oximetry | % |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The CTS-6 score, the Boston Carpal Tunnel Questionnaire and two-point discrimination are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, TSH in m[IU]/L and scores in {score}.
