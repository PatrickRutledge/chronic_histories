# Terminology — Arthur Rimbaud

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org `CodeSystem/$lookup`; RxNorm through RxNav (`rxcui.json` with search=0 and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting finding at intake, resolved at the consultation | ICD-10-CM FY2026 | R22.41 | Localized swelling, mass and lump, right lower limb | S; linked to the documented knee pain and swelling (D) |
| Functional problem at intake, active throughout; the active reason for the referral | ICD-10-CM FY2026 | R26.2 | Difficulty in walking, not elsewhere classified | S; linked to the documented pain that stopped him walking (D) |
| Diagnosis recorded at the consultation, active throughout | ICD-10-CM FY2026 | C49.21 | Malignant neoplasm of connective and soft tissue of right lower limb, including hip | S; not his historical diagnosis, which is unknown (R) |
| Problem added at the radiotherapy review, resolved at the three-week review | ICD-10-CM FY2026 | L58.0 | Acute radiodermatitis | S |
| Problem added at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | T81.31XA | Disruption of external operation (surgical) wound, not elsewhere classified, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (1000 mg every 8 hours as needed, from intake) |
| 198014 | naproxen 500 MG Oral Tablet (twice daily, intake to a week before surgery) |
| 311753 | mometasone furoate 1 MG/ML Topical Cream (0.1%, once daily during and after radiotherapy) |
| 854235 | 0.4 ML enoxaparin sodium 100 MG/ML Prefilled Syringe (40 mg daily for 28 days after surgery) |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet (as needed for ten days after discharge) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 6768-6 | Alkaline phosphatase | U/L | laboratory |
| 14804-9 | Lactate dehydrogenase (lactate to pyruvate reaction) | U/L | laboratory |
| 1751-7 | Albumin | g/dL | laboratory |
| 1988-5 | C reactive protein | mg/L | laboratory |
| 4537-7 | ESR (Westergren) | mm/h | laboratory |
| 72514-3 | Pain severity, 0 to 10 numeric rating (right thigh and knee pain) | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

LDH uses 14804-9 because 2532-0 is marked inactive on tx.fhir.org. The distress thermometer and the Musculoskeletal Tumor Society functional score have no LOINC code used here and appear only in note text. The HIV and hepatitis C antibody tests appear only in note text.

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures and encounters (SNOMED CT)

| Code | Display |
|---|---|
| 1290407002 | Plain X-ray of knee region |
| 718071002 | MRI of thigh with contrast (diagnosis and surveillance) |
| 1333917003 | Ultrasonography guided biopsy of soft tissue of right thigh |
| 169069000 | CT of chest (staging and surveillance) |
| 33195004 | External beam radiation therapy procedure |
| 787439005 | Wide excision |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 115 | Tdap |
| 189 | HepB-CpG |

## Family history (HL7 v3 RoleCode)

FTH father, MTH mother, NBRO natural brother, NSIS natural sister.
